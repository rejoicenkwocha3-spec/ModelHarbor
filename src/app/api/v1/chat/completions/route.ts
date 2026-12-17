import { createClient } from '@supabase/supabase-js';
import { chatSchema, runChat } from '@/lib/chat';
import { hashKey } from '@/lib/apikey';
import type { PlanId } from '@/data/site';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const token = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '').trim();
  if (!token.startsWith('mh_live_')) return Response.json({ error: { message: 'Missing or malformed API key. Send "Authorization: Bearer mh_live_…".', code: 'invalid_api_key' } }, { status: 401 });
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
  const hash = hashKey(token);
  const { data, error } = await sb.rpc('verify_api_key', { p_hash: hash });
  const k = Array.isArray(data) ? data[0] : null;
  if (error) return Response.json({ error: { message: 'Key verification failed. Has supabase/schema.sql been applied?', code: 'server_error' } }, { status: 500 });
  if (!k) return Response.json({ error: { message: 'Invalid or revoked API key.', code: 'invalid_api_key' } }, { status: 401 });
  const parsed = chatSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: { message: 'Invalid request: ' + parsed.error.issues[0]?.path.join('.') + ' ' + parsed.error.issues[0]?.message, code: 'invalid_request' } }, { status: 400 });
  return runChat(parsed.data, {
    plan: k.plan as PlanId, monthSpend: Number(k.month_spend), recentRequests: k.recent_requests,
    log: async (e) => { await sb.rpc('log_api_usage', { p_hash: hash, p_model: e.model, p_pt: e.pt, p_ct: e.ct, p_cost: e.cost, p_status: e.status, p_latency: e.latency }); },
  });
}
