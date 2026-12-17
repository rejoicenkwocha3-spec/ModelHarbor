import { PageTitle, Panel, Stat, Empty, money } from '@/components/dash';
import { getUser } from '@/lib/supabase/server';
import { monthStart } from '@/lib/billing';
import { planLimits, type PlanId } from '@/data/site';
export const metadata = { title: 'Usage' };
export default async function Page() {
  const { sb } = await getUser();
  const since = new Date(Date.now() - 30 * 864e5).toISOString();
  const [{ data: ev }, { data: plan }, { data: spend }] = await Promise.all([sb.from('usage_events').select('model,prompt_tokens,completion_tokens,cost_usd,source,created_at,status').gte('created_at', since).order('created_at').limit(5000), sb.rpc('my_plan'), sb.rpc('my_month_spend')]);
  const e = ev ?? [];
  const days = Array.from({ length: 30 }, (_, i) => new Date(Date.now() - (29 - i) * 864e5).toISOString().slice(0, 10));
  const byDay = Object.fromEntries(days.map((d) => [d, 0])); e.forEach((x) => { const d = x.created_at.slice(0, 10); if (d in byDay) byDay[d] += Number(x.cost_usd); });
  const max = Math.max(...Object.values(byDay), 0.0001);
  const byModel = new Map<string, { n: number; tok: number; cost: number }>(); e.forEach((x) => { const m = byModel.get(x.model) ?? { n: 0, tok: 0, cost: 0 }; m.n++; m.tok += x.prompt_tokens + x.completion_tokens; m.cost += Number(x.cost_usd); byModel.set(x.model, m); });
  const total = e.reduce((a, x) => a + Number(x.cost_usd), 0), tokens = e.reduce((a, x) => a + x.prompt_tokens + x.completion_tokens, 0);
  const lim = planLimits[(plan as PlanId) || 'free'].credits;
  return (<><PageTitle title="Usage" sub="Last 30 days. Costs are computed from per-token list prices." />
    <div className="grid gap-4 md:grid-cols-4"><Stat k="Spend (30d)" v={money(total)} /><Stat k="Requests (30d)" v={e.length.toLocaleString()} /><Stat k="Tokens (30d)" v={tokens.toLocaleString()} /><Stat k="Credits left" v={money(Math.max(0, lim - Number(spend ?? 0)))} sub={`of $${lim} this month`} /></div>
    <Panel title="Daily spend" className="mt-4">{e.length === 0 ? <Empty>No usage yet.</Empty> : <div role="img" aria-label="Daily spend bar chart" className="flex h-44 items-end gap-1">{days.map((d) => <div key={d} className="group relative flex-1"><div className="w-full rounded-t bg-gradient-to-t from-[#8ea1ff] to-[#caaef5]" style={{ height: `${Math.max(2, (byDay[d] / max) * 100)}%` }} /><span className="pointer-events-none absolute -top-8 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded bg-black px-2 py-1 text-[11px] text-white group-hover:block">{d.slice(5)} · {money(byDay[d])}</span></div>)}</div>}</Panel>
    <Panel title="By model" className="mt-4">{byModel.size === 0 ? <Empty>No usage yet.</Empty> : <div className="overflow-x-auto"><table className="w-full min-w-[480px] text-[14.5px]"><thead className="mono text-left text-black/45"><tr><th className="pb-2">Model</th><th className="text-right">Requests</th><th className="text-right">Tokens</th><th className="text-right">Cost</th></tr></thead><tbody className="divide-y divide-black/5">{[...byModel].sort((a, b) => b[1].cost - a[1].cost).map(([m, v]) => <tr key={m}><td className="py-2.5 font-medium">{m}</td><td className="text-right">{v.n}</td><td className="text-right">{v.tok.toLocaleString()}</td><td className="text-right">{money(v.cost)}</td></tr>)}</tbody></table></div>}</Panel></>);
}
