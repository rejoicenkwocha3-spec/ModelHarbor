'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Copy, Check } from 'lucide-react';

export interface KeyRow { id: string; name: string; prefix: string; created_at: string; last_used_at: string | null; revoked_at: string | null }
export default function ApiKeys({ rows, max }: { rows: KeyRow[]; max: number }) {
  const r = useRouter(); const [name, setName] = useState(''); const [fresh, setFresh] = useState(''); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false); const [copied, setCopied] = useState(false);
  const active = rows.filter((k) => !k.revoked_at).length;
  async function create(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr('');
    const res = await fetch('/api/keys', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name }) }); const j = await res.json();
    setBusy(false); if (!res.ok) return setErr(j.error); setFresh(j.key); setName(''); r.refresh();
  }
  async function revoke(id: string) { if (!confirm('Revoke this key? Apps using it will stop working.')) return; await fetch('/api/keys', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) }); r.refresh(); }
  return (
    <div className="space-y-4">
      <form onSubmit={create} className="card flex flex-col gap-3 p-5 sm:flex-row sm:items-end">
        <div className="flex-1"><label className="label" htmlFor="kn">New key name</label><input id="kn" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. production-backend" required maxLength={60} /></div>
        <button className="btn" disabled={busy || active >= max}>{busy ? 'Creating…' : 'Create key'}</button>
      </form>
      {err && <p role="alert" className="text-[14px] text-red-600">{err}</p>}
      {fresh && <div className="rounded-lg border border-green-300 bg-green-50 p-5"><div className="font-medium text-green-900">Copy your key now — it won’t be shown again.</div><div className="mt-3 flex items-center gap-2"><code className="flex-1 overflow-x-auto rounded bg-white px-3 py-2.5 font-mono text-[13px]">{fresh}</code><button className="btn" onClick={() => { navigator.clipboard.writeText(fresh); setCopied(true); }}>{copied ? <Check size={14} /> : <Copy size={14} />}</button></div></div>}
      <div className="card overflow-x-auto"><table className="w-full min-w-[560px] text-[14.5px]"><thead className="mono border-b border-black/10 text-left text-black/45"><tr><th className="p-4">Name</th><th>Key</th><th>Created</th><th>Last used</th><th /></tr></thead>
        <tbody className="divide-y divide-black/5">{rows.length === 0 && <tr><td colSpan={5} className="p-8 text-center text-black/45">No keys yet.</td></tr>}
          {rows.map((k) => <tr key={k.id} className={k.revoked_at ? 'opacity-45' : ''}><td className="p-4 font-medium">{k.name}</td><td className="font-mono text-[12.5px]">{k.prefix}…</td><td>{new Date(k.created_at).toLocaleDateString()}</td><td>{k.last_used_at ? new Date(k.last_used_at).toLocaleString() : 'Never'}</td><td className="pr-4 text-right">{k.revoked_at ? <span className="mono text-[10px]">Revoked</span> : <button onClick={() => revoke(k.id)} className="mono text-red-600 hover:underline">Revoke</button>}</td></tr>)}</tbody></table></div>
      <p className="text-[13px] text-black/50">{active} of {max > 100 ? 'unlimited' : max} keys in use on your plan.</p>
    </div>
  );
}
