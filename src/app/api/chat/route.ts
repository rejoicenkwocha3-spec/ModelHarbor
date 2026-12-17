import { getUser } from '@/lib/supabase/server';
import { chatSchema, runChat } from '@/lib/chat';
import type { PlanId } from '@/data/site';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** Playground endpoint — authenticated by the Supabase session cookie. */
export async function POST(req: Request) {
  const { sb, user } = await getUser();
  if (!user) return Response.json({ error: { message: 'Please log in.', code: 'unauthorized' } }, { status: 401 });
  const parsed = chatSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: { message: 'Invalid request: ' + parsed.error.issues[0]?.message, code: 'invalid_request' } }, { status: 400 });
  const [{ data: plan }, { data: spend }, { count }] = await Promise.all([
    sb.rpc('my_plan'), sb.rpc('my_month_spend'),
    sb.from('usage_events').select('id', { count: 'exact', head: true }).gte('created_at', new Date(Date.now() - 60000).toISOString()),
  ]);
  return runChat(parsed.data, {
    plan: (plan as PlanId) || 'free', monthSpend: Number(spend ?? 0), recentRequests: count ?? 0,
    log: async (e) => { await sb.from('usage_events').insert({ user_id: user.id, source: 'playground', model: e.model, prompt_tokens: e.pt, completion_tokens: e.ct, cost_usd: e.cost, status: e.status, latency_ms: e.latency }); },
  });
}
