import { Check } from 'lucide-react';
import { PageTitle, Panel, Stat, StatusPill, money, when } from '@/components/dash';
import { getUser } from '@/lib/supabase/server';
import { plans, planLimits, type PlanId } from '@/data/site';
export const metadata = { title: 'Billing' };
export default async function Page({ searchParams }: { searchParams: Promise<{ plan?: string; paid?: string }> }) {
  const q = await searchParams; const { sb, user } = await getUser();
  const [{ data: plan }, { data: spend }, { data: subs }] = await Promise.all([sb.rpc('my_plan'), sb.rpc('my_month_spend'), sb.from('subscriptions').select('*').order('created_at', { ascending: false })]);
  const cur = ((plan as PlanId) || 'free'), lim = planLimits[cur];
  const link = (p: (typeof plans)[number]) => `${p.link}?client_reference_id=${user!.id}&prefilled_email=${encodeURIComponent(user!.email ?? '')}`;
  return (<><PageTitle title="Billing" sub="Plans activate only after Stripe confirms payment to our server." />
    {q.paid && <div className="mb-4 rounded-lg border border-blue-200 bg-blue-50 p-4 text-[14.5px] text-blue-900">Thanks! We’re waiting for Stripe’s confirmation — your plan switches on automatically, usually within a minute. Refresh to check.</div>}
    <div className="grid gap-4 md:grid-cols-3"><Stat k="Current plan" v={cur[0].toUpperCase() + cur.slice(1)} /><Stat k="Credits used" v={money(Number(spend ?? 0))} sub={`of $${lim.credits} this month`} /><Stat k="Rate limit" v={`${lim.rpm}/min`} /></div>
    <div className="mt-6 grid gap-4 md:grid-cols-3">{plans.map((p) => (
      <div key={p.id} className={`card p-6 ${q.plan === p.id ? 'ring-2 ring-[#bdbbff]' : ''}`}><div className="flex items-center justify-between"><h3 className="text-[24px]">{p.name}</h3>{cur === p.id && <span className="mono rounded bg-green-100 px-2 py-1 text-[10px] text-green-800">Current</span>}</div>
        <div className="mt-3 text-[40px] font-medium tracking-[-0.03em]">${p.price}<span className="text-[15px] font-normal text-black/50"> / mo</span></div>
        <ul className="mt-4 space-y-2">{p.features.map((f) => <li key={f} className="flex gap-2 text-[14px]"><Check size={16} className="mt-0.5 shrink-0 text-[#197ecf]" />{f}</li>)}</ul>
        {cur === p.id ? <button disabled className="btn-soft mt-6 w-full">Active</button> : <a href={link(p)} className="btn mt-6 w-full">Upgrade to {p.name}</a>}</div>))}</div>
    <Panel title="Subscription history" className="mt-6">{!subs?.length ? <p className="text-black/50">No payments yet.</p> : <table className="w-full text-[14.5px]"><tbody className="divide-y divide-black/5">{subs.map((s) => <tr key={s.id}><td className="py-3 font-medium capitalize">{s.plan}</td><td>{money((s.amount_cents ?? 0) / 100)}</td><td>{when(s.created_at)}</td><td className="text-right"><StatusPill s={s.status} /></td></tr>)}</tbody></table>}</Panel></>);
}
