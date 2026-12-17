import { getUser } from '@/lib/supabase/server';
import { newKey } from '@/lib/apikey';
import { planLimits, type PlanId } from '@/data/site';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const { sb, user } = await getUser(); if (!user) return Response.json({ error: 'Please log in.' }, { status: 401 });
  const { name } = await req.json().catch(() => ({}));
  const n = String(name ?? '').trim().slice(0, 60); if (!n) return Response.json({ error: 'Give the key a name.' }, { status: 400 });
  const [{ data: plan }, { count }] = await Promise.all([sb.rpc('my_plan'), sb.from('api_keys').select('id', { count: 'exact', head: true }).is('revoked_at', null)]);
  const max = planLimits[(plan as PlanId) || 'free'].keys;
  if ((count ?? 0) >= max) return Response.json({ error: `Your plan allows ${max} active key${max === 1 ? '' : 's'}. Revoke one or upgrade.` }, { status: 403 });
  const k = newKey();
  const { error } = await sb.from('api_keys').insert({ user_id: user.id, name: n, prefix: k.prefix, key_hash: k.hash });
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ key: k.key }); // shown once; only the hash is stored
}
export async function DELETE(req: Request) {
  const { sb, user } = await getUser(); if (!user) return Response.json({ error: 'Please log in.' }, { status: 401 });
  const { id } = await req.json().catch(() => ({}));
  const { error } = await sb.from('api_keys').update({ revoked_at: new Date().toISOString() }).eq('id', id).eq('user_id', user.id);
  return error ? Response.json({ error: error.message }, { status: 500 }) : Response.json({ ok: true });
}
