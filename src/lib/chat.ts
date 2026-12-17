import { z } from 'zod';
import { getModel } from '@/data/models';
import { planLimits, type PlanId } from '@/data/site';
import { callUpstream, estimateTokens, getUpstream } from './ai';
import { costUsd } from './billing';

export const chatSchema = z.object({
  model: z.string().min(1).max(120),
  messages: z.array(z.object({ role: z.enum(['system', 'user', 'assistant', 'tool']), content: z.string().max(60000) })).min(1).max(100),
  stream: z.boolean().optional(),
  temperature: z.number().min(0).max(2).optional(),
  max_tokens: z.number().int().min(1).max(8192).optional(),
  top_p: z.number().min(0).max(1).optional(),
});
export type ChatBody = z.infer<typeof chatSchema>;

export interface Ctx {
  plan: PlanId; monthSpend: number; recentRequests: number;
  log: (e: { model: string; pt: number; ct: number; cost: number; status: number; latency: number }) => Promise<void>;
}
const err = (status: number, message: string, code: string) => Response.json({ error: { message, type: code, code } }, { status });

export async function runChat(body: ChatBody, ctx: Ctx): Promise<Response> {
  const model = getModel(body.model);
  if (!model || !['Chat', 'Vision', 'Code'].includes(model.category)) return err(400, `Unknown or unsupported chat model "${body.model}". See GET /api/v1/models.`, 'invalid_model');
  const lim = planLimits[ctx.plan] ?? planLimits.free;
  if (ctx.recentRequests >= lim.rpm) return err(429, `Rate limit of ${lim.rpm} requests/minute for the ${ctx.plan} plan reached.`, 'rate_limit');
  if (ctx.monthSpend >= lim.credits) return err(402, `Monthly credits ($${lim.credits}) are used up. Upgrade your plan in Billing.`, 'credits_exhausted');
  const up = getUpstream();
  if (!up) return err(503, 'No upstream AI provider is configured on this deployment (set GEMINI_API_KEY or UPSTREAM_BASE_URL/UPSTREAM_API_KEY).', 'upstream_not_configured');

  const t0 = Date.now();
  const payload: Record<string, unknown> = { messages: body.messages, stream: !!body.stream, temperature: body.temperature, max_tokens: body.max_tokens, top_p: body.top_p };
  if (body.stream) payload.stream_options = { include_usage: true };
  let upstream: Awaited<ReturnType<typeof callUpstream>>;
  try { upstream = await callUpstream(up, payload, body.model); } catch { await ctx.log({ model: body.model, pt: 0, ct: 0, cost: 0, status: 502, latency: Date.now() - t0 }); return err(502, 'Upstream provider unreachable.', 'upstream_error'); }
  const { res, servedModel } = upstream;
  const promptText = body.messages.map((m) => m.content).join('\n');
  const headers = { 'x-served-by': `${up.name}:${servedModel}`, 'x-requested-model': body.model };

  if (!res.ok) {
    const text = await res.text(); await ctx.log({ model: body.model, pt: 0, ct: 0, cost: 0, status: res.status, latency: Date.now() - t0 });
    return Response.json({ error: { message: `Upstream error (${res.status}): ${text.slice(0, 300)}`, type: 'upstream_error' } }, { status: res.status === 429 ? 429 : 502, headers });
  }

  if (!body.stream) {
    const j = await res.json();
    const pt = j.usage?.prompt_tokens ?? estimateTokens(promptText), ct = j.usage?.completion_tokens ?? estimateTokens(j.choices?.[0]?.message?.content ?? '');
    const cost = costUsd(model.slug, pt, ct);
    await ctx.log({ model: model.slug, pt, ct, cost, status: 200, latency: Date.now() - t0 });
    return Response.json({ ...j, model: model.slug, served_model: servedModel, usage: { prompt_tokens: pt, completion_tokens: ct, total_tokens: pt + ct, cost_usd: cost } }, { headers });
  }

  // Streaming: pass through SSE, capture usage (or estimate) at the end, then meter.
  let usage: { prompt_tokens?: number; completion_tokens?: number } | null = null, out = '', buf = '';
  const dec = new TextDecoder();
  const ts = new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, c) {
      c.enqueue(chunk); buf += dec.decode(chunk, { stream: true });
      let i; while ((i = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
        if (!line.startsWith('data:') || line.includes('[DONE]')) continue;
        try { const j = JSON.parse(line.slice(5)); if (j.usage) usage = j.usage; out += j.choices?.[0]?.delta?.content ?? ''; } catch { /* partial */ }
      }
    },
    async flush() {
      const pt = usage?.prompt_tokens ?? estimateTokens(promptText), ct = usage?.completion_tokens ?? estimateTokens(out);
      await ctx.log({ model: model.slug, pt, ct, cost: costUsd(model.slug, pt, ct), status: 200, latency: Date.now() - t0 });
    },
  });
  return new Response(res.body!.pipeThrough(ts), { headers: { ...headers, 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform' } });
}
