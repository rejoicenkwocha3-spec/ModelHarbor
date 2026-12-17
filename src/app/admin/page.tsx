import { notFound, redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { getUser } from '@/lib/supabase/server';
import { adminClient } from '@/lib/supabase/admin';
import { isAdmin } from '@/lib/utils';
import { StatusPill, when } from '@/components/dash';
import Logo from '@/components/Logo';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin', robots: { index: false } };

async function setStatus(fd: FormData) {
  'use server';
  const { user } = await getUser(); if (!isAdmin(user?.email)) return;
  const sb = adminClient(); if (!sb) return;
  const table = String(fd.get('table')); if (!['cluster_requests', 'fine_tune_jobs'].includes(table)) return;
  await sb.from(table).update({ status: String(fd.get('status')) }).eq('id', String(fd.get('id')));
  revalidatePath('/admin');
}
async function grant(fd: FormData) {
  'use server';
  const { user } = await getUser(); if (!isAdmin(user?.email)) return;
  const sb = adminClient(); if (!sb) return;
  const email = String(fd.get('email')).trim().toLowerCase(), plan = String(fd.get('plan'));
  if (!['starter', 'growth', 'scale'].includes(plan)) return;
  const { data: p } = await sb.from('profiles').select('id').eq('email', email).maybeSingle(); if (!p) return;
  await sb.from('subscriptions').insert({ user_id: p.id, plan, status: 'active', stripe_session_id: `manual_${Date.now()}` });
  revalidatePath('/admin');
}

export default async function Admin() {
  const { user } = await getUser(); if (!user) redirect('/login'); if (!isAdmin(user.email)) notFound();
  const sb = adminClient();
  if (!sb) return <div className="p-10">Set <code>SUPABASE_SERVICE_ROLE_KEY</code> to use the admin area.</div>;
  const [{ data: msgs }, { data: clusters }, { data: jobs }, { data: subs }] = await Promise.all([
    sb.from('contact_messages').select('*').order('created_at', { ascending: false }).limit(50), sb.from('cluster_requests').select('*').order('created_at', { ascending: false }).limit(50),
    sb.from('fine_tune_jobs').select('*').order('created_at', { ascending: false }).limit(50), sb.from('subscriptions').select('*').order('created_at', { ascending: false }).limit(20)]);
  const Sel = ({ table, id, cur, opts }: { table: string; id: string; cur: string; opts: string[] }) => (
    <form action={setStatus} className="flex items-center gap-2"><input type="hidden" name="table" value={table} /><input type="hidden" name="id" value={id} /><select name="status" defaultValue={cur} className="input !h-8 !w-auto !py-0 text-[13px]">{opts.map((o) => <option key={o}>{o}</option>)}</select><button className="btn-soft !h-8">Set</button></form>);
  return (
    <div className="min-h-screen bg-[#f6f6f8]"><div className="mx-auto max-w-6xl space-y-8 px-5 py-8"><div className="flex items-center justify-between"><Logo size={28} /><a href="/dashboard" className="mono">← Console</a></div>
      <h1 className="text-[34px]">Admin</h1>
      <section className="card p-5"><h2 className="mono mb-3 text-black/50">Grant plan manually (trusted admin process)</h2><form action={grant} className="flex flex-wrap gap-2"><input name="email" type="email" placeholder="user@email" required className="input max-w-xs" /><select name="plan" className="input !w-auto"><option>starter</option><option>growth</option><option>scale</option></select><button className="btn">Grant</button></form></section>
      <section className="card p-5"><h2 className="mono mb-3 text-black/50">Contact messages ({msgs?.length ?? 0})</h2><div className="divide-y divide-black/5">{msgs?.map((m) => <div key={m.id} className="py-3 text-[14.5px]"><b>{m.name}</b> · {m.email} · {m.company} · <span className="tag">{m.topic}</span> <span className="text-black/40">{when(m.created_at)}</span><p className="mt-1 whitespace-pre-wrap text-black/70">{m.message}</p></div>)}</div></section>
      <section className="card p-5"><h2 className="mono mb-3 text-black/50">Cluster requests</h2>{clusters?.map((c) => <div key={c.id} className="flex flex-wrap items-center justify-between gap-2 border-t border-black/5 py-3 text-[14.5px]"><span>{c.gpu_count} × {c.gpu} · {c.duration_days}d · <StatusPill s={c.status} /></span><Sel table="cluster_requests" id={c.id} cur={c.status} opts={['pending', 'approved', 'completed', 'canceled']} /></div>)}</section>
      <section className="card p-5"><h2 className="mono mb-3 text-black/50">Fine-tune jobs</h2>{jobs?.map((c) => <div key={c.id} className="flex flex-wrap items-center justify-between gap-2 border-t border-black/5 py-3 text-[14.5px]"><span>{c.name} · {c.base_model} · {c.method} · <StatusPill s={c.status} /></span><Sel table="fine_tune_jobs" id={c.id} cur={c.status} opts={['queued', 'running', 'completed', 'failed']} /></div>)}</section>
      <section className="card p-5"><h2 className="mono mb-3 text-black/50">Recent subscriptions</h2>{subs?.map((s) => <div key={s.id} className="border-t border-black/5 py-2 text-[14.5px]">{s.plan} · {s.status} · {when(s.created_at)} · <span className="font-mono text-[12px] text-black/40">{s.stripe_session_id}</span></div>)}</section></div></div>
  );
}
