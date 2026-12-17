'use client';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { models } from '@/data/models';
import { safeName, validateTuning } from '@/lib/jsonl';

const bases = models.filter((m) => m.category === 'Chat' && m.input < 1);
export default function FineTune({ uid }: { uid: string }) {
  const r = useRouter(); const sb = useRef(createClient()); const [busy, setBusy] = useState(false); const [err, setErr] = useState(''); const [ok, setOk] = useState('');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(''); setOk(''); const fd = new FormData(e.currentTarget); const f = fd.get('file') as File; const method = fd.get('method') as 'sft' | 'dpo';
    if (!f?.size) return setErr('Choose a JSONL dataset.');
    const chk = validateTuning(await f.text(), method); if (!chk.ok) return setErr(chk.error);
    setBusy(true);
    const path = `${uid}/finetune/${Date.now()}-${safeName(f.name)}`;
    const up = await sb.current.storage.from('datasets').upload(path, f); if (up.error) { setBusy(false); return setErr(up.error.message); }
    const { error } = await sb.current.from('fine_tune_jobs').insert({ user_id: uid, name: String(fd.get('name')), base_model: String(fd.get('base')), method, dataset_path: path, epochs: Number(fd.get('epochs')), learning_rate: Number(fd.get('lr')), note: `${chk.lines} examples validated` });
    setBusy(false); if (error) return setErr(error.message); setOk('Job submitted and queued.'); (e.target as HTMLFormElement).reset(); r.refresh();
  }
  return (
    <form onSubmit={submit} className="card space-y-4 p-5">
      <h2 className="mono text-black/50">New job</h2>
      <div><label className="label" htmlFor="n">Job name</label><input id="n" name="name" required maxLength={80} className="input" /></div>
      <div className="grid gap-4 sm:grid-cols-2"><div><label className="label" htmlFor="b">Base model</label><select id="b" name="base" className="input">{bases.map((m) => <option key={m.slug} value={m.slug}>{m.name}</option>)}</select></div>
        <div><label className="label" htmlFor="m">Method</label><select id="m" name="method" className="input"><option value="sft">SFT (supervised)</option><option value="dpo">DPO (preference)</option></select></div>
        <div><label className="label" htmlFor="e">Epochs</label><input id="e" name="epochs" type="number" min={1} max={20} defaultValue={3} className="input" /></div>
        <div><label className="label" htmlFor="l">Learning rate</label><input id="l" name="lr" type="number" step="any" min={0.0000001} max={0.01} defaultValue={0.00002} className="input" /></div></div>
      <div><label className="label" htmlFor="f">Dataset (.jsonl)</label><input id="f" name="file" type="file" accept=".jsonl,.json,.txt" className="input pt-2.5" /></div>
      <p className="text-[12.5px] text-black/50">SFT line: <code>{`{"messages":[{"role":"user","content":"…"},{"role":"assistant","content":"…"}]}`}</code>. DPO adds <code>chosen</code> and <code>rejected</code>.</p>
      {err && <p role="alert" className="text-[14px] text-red-600">{err}</p>}{ok && <p className="text-[14px] text-green-700">{ok}</p>}
      <button className="btn" disabled={busy}>{busy ? 'Uploading…' : 'Submit job'}</button>
    </form>
  );
}
