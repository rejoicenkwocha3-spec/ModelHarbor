import Link from 'next/link';
import { PageTitle, Panel, Stat, Empty, money, when } from '@/components/dash';
import { getUser } from '@/lib/supabase/server';
import { planLimits, type PlanId } from '@/data/site';
import { monthStart } from '@/lib/billing';

export default async function Page() {
  const { sb, user } = await getUser();
  const [{ data: plan }, { data: ev }, { count: keys }] = await Promise.all([
    sb.rpc('my_plan'),
    sb.from('usage_events').select('model,prompt_tokens,completion_tokens,cost_usd,source,created_at,status').gte('created_at', monthStart()).order('created_at', { ascending: false }).limit(1000),
    sb.from('api_keys').select('id', { count: 'exact', head: true }).is('revoked_at', null),
  ]);
  const p = ((plan as PlanId) || 'free'), lim = planLimits[p];
  const events = ev ?? [];
  const spend = events.reduce((a, e) => a + Number(e.cost_usd), 0), tokens = events.reduce((a, e) => a + e.prompt_tokens + e.completion_tokens, 0);
  const pct = Math.min(100, (spend / lim.credits) * 100);
  return (
    <>
      <PageTitle title="Dashboard" sub={`Signed in as ${user?.email}`}><Link href="/dashboard/playground" className="btn">Open playground</Link></PageTitle>
      <div className="grid gap-4 md:grid-cols-4">
        <Stat k="Plan" v={p[0].toUpperCase() + p.slice(1)} sub={p === 'free' ? 'Upgrade for more credits' : 'Active'} />
        <Stat k="Spend this month" v={money(spend)} sub={`of $${lim.credits} credits`} />
        <Stat k="Requests" v={events.length.toLocaleString()} sub="this month" />
        <Stat k="Tokens" v={tokens.toLocaleString()} sub={`${keys ?? 0} active API key${keys === 1 ? '' : 's'}`} />
      </div>
      <Panel title="Credit usage" className="mt-4"><div className="h-3 overflow-hidden rounded-full bg-black/10"><div className="h-full rounded-full bg-gradient-to-r from-[#70e9f0] to-[#bdbbff]" style={{ width: `${pct}%` }} /></div><div className="mt-3 flex justify-between text-[13px] text-black/55"><span>{money(spend)} used</span><span>{lim.rpm} req/min limit</span></div></Panel>
      <div className="mt-4 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <Panel title="Recent requests">
          {events.length === 0 ? <Empty>No requests yet. Try the <Link href="/dashboard/playground" className="underline">playground</Link>.</Empty> : (
            <div className="overflow-x-auto"><table className="w-full min-w-[480px] text-[14px]"><thead className="mono text-left text-black/45"><tr><th className="pb-2">Time</th><th>Model</th><th>Source</th><th className="text-right">Tokens</th><th className="text-right">Cost</th></tr></thead>
              <tbody className="divide-y divide-black/5">{events.slice(0, 8).map((e, i) => <tr key={i}><td className="py-2.5 text-black/60">{when(e.created_at)}</td><td className="font-medium">{e.model}</td><td>{e.source}</td><td className="text-right">{(e.prompt_tokens + e.completion_tokens).toLocaleString()}</td><td className="text-right">{money(Number(e.cost_usd))}</td></tr>)}</tbody></table></div>)}
        </Panel>
        <Panel title="Get going">
          <ol className="space-y-4">{[['Create an API key', '/dashboard/api-keys'], ['Try a model in the playground', '/dashboard/playground'], ['Run a batch job', '/dashboard/batch'], ['Upgrade your plan', '/dashboard/billing']].map(([t, h], i) => <li key={h}><Link href={h} className="flex items-center gap-3 hover:underline"><span className="mono flex size-7 items-center justify-center rounded-full bg-black text-white">{i + 1}</span><span className="text-[16px]">{t}</span></Link></li>)}</ol>
        </Panel>
      </div>
    </>
  );
}
