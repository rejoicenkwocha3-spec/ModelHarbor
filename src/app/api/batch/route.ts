import { getUser } from '@/lib/supabase/server';
import { callUpstream, getUpstream, estimateTokens } from '@/lib/ai';
import { costUsd } from '@/lib/billing';
import { getModel } from '@/data/models';
import { planLimits, type PlanId } from '@/data/site';
import type { SupabaseClient } from '@supabase/supabase-js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 300;
const MAX_REQUESTS = 500, CONCURRENCY = 4;

type Line = { custom_id: string; body: { model?: string; messages: { role: string; content: string }[]; max_tokens?: number; temperature?: number } };

/** Starts a queued batch job. Processing continues in the background of the Node process; progress is written to batch_jobs. */
export async function POST(req: Request) {
  const { sb, user } = await getUser();
  if (!user) return Response.json({ error: 'Please log in.' }, { status: 401 });
  const { id } = await req.json().catch(() => ({}));
  const { data: job } = await sb.from('batch_jobs').select('*').eq('id', id).maybeSingle();
  if (!job) return Response.json({ error: 'Batch not found.' }, { status: 404 });
  if (job.status !== 'queued') return Response.json({ error: `Batch is already ${job.status}.` }, { status: 409 });
  const up = getUpstream();
  if (!up) return Response.json({ error: 'No upstream AI provider configured on this deployment.' }, { status: 503 });
  const model = getModel(job.model);
  if (!model) return Response.json({ error: 'Unknown model.' }, { status: 400 });

  const file = await sb.storage.from('datasets').download(job.input_path);
  if (file.error || !file.data) return Response.json({ error: 'Could not read the input file.' }, { status: 400 });
  const lines: Line[] = [];
  const text = await file.data.text();
  for (const [i, raw] of text.split('\n').filter((l) => l.trim()).entries()) {
    try {
      const j = JSON.parse(raw);
      if (typeof j.custom_id !== 'string' || !Array.isArray(j.body?.messages)) throw new Error();
      lines.push(j);
    } catch { return Response.json({ error: `Line ${i + 1} is not valid: expected {"custom_id": "...", "body": {"messages": [...]}}` }, { status: 400 }); }
  }
  if (!lines.length) return Response.json({ error: 'The file has no requests.' }, { status: 400 });
  if (lines.length > MAX_REQUESTS) return Response.json({ error: `Max ${MAX_REQUESTS} requests per batch on this deployment.` }, { status: 400 });

  await sb.from('batch_jobs').update({ status: 'running', total_requests: lines.length }).eq('id', job.id);
  const { data: plan } = await sb.rpc('my_plan'); const { data: spend } = await sb.rpc('my_month_spend');
  void processBatch(sb, user.id, job.id, lines, model.slug, (plan as PlanId) || 'free', Number(spend ?? 0), up);
  return Response.json({ started: true, total: lines.length }, { status: 202 });
}

async function processBatch(sb: SupabaseClient, uid: string, jobId: string, lines: Line[], modelSlug: string, plan: PlanId, spend0: number, up: NonNullable<ReturnType<typeof getUpstream>>) {
  const out: string[] = []; let done = 0, failed = 0, spend = spend0, cursor = 0;
  const limit = planLimits[plan].credits;
  const worker = async () => {
    while (cursor < lines.length) {
      const l = lines[cursor++];
      if (spend >= limit) { failed++; out.push(JSON.stringify({ custom_id: l.custom_id, error: 'credits_exhausted' })); continue; }
      const t0 = Date.now();
      try {
        const { res } = await callUpstream(up, { messages: l.body.messages, max_tokens: l.body.max_tokens, temperature: l.body.temperature }, modelSlug);
        const j = await res.json();
        if (!res.ok) throw new Error(j?.error?.message ?? `HTTP ${res.status}`);
        const pt = j.usage?.prompt_tokens ?? estimateTokens(l.body.messages.map((m) => m.content).join('\n')), ct = j.usage?.completion_tokens ?? estimateTokens(j.choices?.[0]?.message?.content ?? '');
        const cost = costUsd(modelSlug, pt, ct) * 0.5; spend += cost; done++;
        out.push(JSON.stringify({ custom_id: l.custom_id, response: { content: j.choices?.[0]?.message?.content ?? '', usage: { prompt_tokens: pt, completion_tokens: ct, cost_usd: cost } } }));
        await sb.from('usage_events').insert({ user_id: uid, source: 'batch', endpoint: 'batch', model: modelSlug, prompt_tokens: pt, completion_tokens: ct, cost_usd: cost, status: 200, latency_ms: Date.now() - t0 });
      } catch (e) { failed++; out.push(JSON.stringify({ custom_id: l.custom_id, error: e instanceof Error ? e.message : 'failed' })); }
      if ((done + failed) % 10 === 0) await sb.from('batch_jobs').update({ completed_requests: done, failed_requests: failed }).eq('id', jobId);
    }
  };
  try {
    await Promise.all(Array.from({ length: CONCURRENCY }, worker));
    const path = `${uid}/batch-outputs/${jobId}.jsonl`;
    await sb.storage.from('datasets').upload(path, new Blob([out.join('\n')], { type: 'application/jsonl' }), { upsert: true });
    await sb.from('batch_jobs').update({ status: failed === lines.length ? 'failed' : 'completed', completed_requests: done, failed_requests: failed, output_path: path }).eq('id', jobId);
    await sb.from('notifications').insert({ user_id: uid, title: 'Batch finished', body: `${done} of ${lines.length} requests succeeded.` });
  } catch (e) {
    await sb.from('batch_jobs').update({ status: 'failed', error: e instanceof Error ? e.message : 'error' }).eq('id', jobId);
  }
}
