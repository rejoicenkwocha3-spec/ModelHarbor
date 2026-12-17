'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { gpuHourly } from '@/data/pricing';

export default function ClusterForm({ uid }: { uid: string }) {
  const r = useRouter(); const [gpu, setGpu] = useState(gpuHourly[0].gpu); const [n, setN] = useState(8); const [days, setDays] = useState(7); const [pre, setPre] = useState(false);
  const [busy, setBusy] = useState(false); const [err, setErr] = useState('');
  const g = gpuHourly.find((x) => x.gpu === gpu)!; const rate = pre ? g.preempt : days >= 30 ? g.reserved : g.ondemand; const est = rate * n * days * 24;
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr('');
    const { error } = await createClient().from('cluster_requests').insert({ user_id: uid, gpu, gpu_count: n, duration_days: days, preemptible: pre, notes: String(new FormData(e.currentTarget).get('notes') ?? '').slice(0, 1000) });
    setBusy(false); if (error) return setErr(error.message); (e.target as HTMLFormElement).reset(); r.refresh();
  }
  return (
    <form onSubmit={submit} className="card space-y-4 p-5"><h2 className="mono text-black/50">Request capacity</h2>
      <div><label className="label" htmlFor="g">GPU</label><select id="g" className="input" value={gpu} onChange={(e) => setGpu(e.target.value)}>{gpuHourly.map((x) => <option key={x.gpu}>{x.gpu}</option>)}</select></div>
      <div className="grid grid-cols-2 gap-4"><div><label className="label" htmlFor="c">GPU count</label><input id="c" type="number" min={1} max={10000} value={n} onChange={(e) => setN(Math.max(1, Math.min(10000, +e.target.value || 1)))} className="input" /></div><div><label className="label" htmlFor="d">Days</label><input id="d" type="number" min={1} max={1095} value={days} onChange={(e) => setDays(Math.max(1, Math.min(1095, +e.target.value || 1)))} className="input" /></div></div>
      <label className="flex items-center gap-2 text-[14.5px]"><input type="checkbox" checked={pre} onChange={(e) => setPre(e.target.checked)} className="size-4 accent-black" />Preemptible (lower price, may be interrupted)</label>
      <div><label className="label" htmlFor="no">Notes</label><textarea id="no" name="notes" className="input h-20 py-2" placeholder="Workload, region, interconnect needs…" /></div>
      <div className="rounded-md bg-[#ede4fc]/60 p-4 text-[14px]"><div className="mono text-black/50">Indicative estimate</div><div className="text-[28px] font-medium tracking-[-0.02em]">${est.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div><div className="text-black/50">{n} × {gpu.replace('NVIDIA ', '')} × {days}d @ ${rate.toFixed(2)}/GPU-hr</div></div>
      {err && <p role="alert" className="text-[14px] text-red-600">{err}</p>}<button className="btn" disabled={busy}>{busy ? 'Submitting…' : 'Submit request'}</button></form>
  );
}
