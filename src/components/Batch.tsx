'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { models } from '@/data/models';
import { safeName } from '@/lib/jsonl';

const chat = models.filter((m) => m.category === 'Chat');
export default function Batch({ uid, hasRunning }: { uid: string; hasRunning: boolean }) {
  const r = useRouter(); const sb = useRef(createClient()); const [busy, setBusy] = useState(false); const [err, setErr] = useState('');
  useEffect(() => { if (!hasRunning) return; const t = setInterval(() => r.refresh(), 4000); return () => clearInterval(t); }, [hasRunning, r]);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(''); const fd = new FormData(e.currentTarget); const f = fd.get('file') as File; if (!f?.size) return setErr('Choose a JSONL file.');
    const lines = (await f.text()).split('\n').filter((l) => l.trim());
    if (lines.length > 500) return setErr('Max 500 requests per batch on this deployment.');
    for (const [i, l] of lines.entries()) { try { const j = JSON.parse(l); if (typeof j.custom_id !== 'string' || !Array.isArray(j.body?.messages)) throw 0; } catch { return setErr(`Line ${i + 1}: expected {"custom_id":"…","body":{"messages":[…]}}`); } }
    setBusy(true); const path = `${uid}/batch-inputs/${Date.now()}-${safeName(f.name)}`;
    const up = await sb.current.storage.from('datasets').upload(path, f); if (up.error) { setBusy(false); return setErr(up.error.message); }
    const { data, error } = await sb.current.from('batch_jobs').insert({ user_id: uid, model: String(fd.get('model')), input_path: path, total_requests: lines.length }).select('id').single();
    if (error || !data) { setBusy(false); return setErr(error?.message ?? 'Could not create batch.'); }
    const res = await fetch('/api/batch', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: data.id }) });
    if (!res.ok) setErr((await res.json().catch(() => ({}))).error ?? 'Could not start batch.'); setBusy(false); r.refresh();
  }
  return (
    <form onSubmit={submit} className="card space-y-4 p-5">
      <h2 className="mono text-black/50">New batch</h2>
      <div><label className="label" htmlFor="bm">Model (50% of list price)</label><select id="bm" name="model" className="input">{chat.map((m) => <option key={m.slug} value={m.slug}>{m.name}</option>)}</select></div>
      <div><label className="label" htmlFor="bf">Requests file (.jsonl)</label><input id="bf" name="file" type="file" accept=".jsonl,.json,.txt" className="input pt-2.5" /></div>
      <p className="text-[12.5px] text-black/50">One per line: <code>{`{"custom_id":"r1","body":{"messages":[{"role":"user","content":"…"}]}}`}</code></p>
      {err && <p role="alert" className="text-[14px] text-red-600">{err}</p>}
      <button className="btn" disabled={busy}>{busy ? 'Submitting…' : 'Create & start batch'}</button>
    </form>
  );
}
