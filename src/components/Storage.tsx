'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { safeName } from '@/lib/jsonl';
import { Download, Trash2, Upload } from 'lucide-react';

interface Obj { name: string; metadata: { size: number } | null; created_at: string }
const MAX = 50 * 1024 * 1024;
export default function Storage({ uid }: { uid: string }) {
  const sb = useRef(createClient()); const [files, setFiles] = useState<Obj[]>([]); const [busy, setBusy] = useState(false); const [err, setErr] = useState('');
  const load = useCallback(async () => { const { data, error } = await sb.current.storage.from('datasets').list(uid, { limit: 200, sortBy: { column: 'created_at', order: 'desc' } }); if (error) setErr(error.message); else setFiles((data as unknown as Obj[]).filter((f) => f.metadata)); }, [uid]);
  useEffect(() => { load(); }, [load]);
  async function up(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]; if (!f) return; e.target.value = ''; setErr('');
    if (f.size > MAX) return setErr('File is larger than 50 MB.');
    setBusy(true); const { error } = await sb.current.storage.from('datasets').upload(`${uid}/${safeName(f.name)}`, f, { upsert: true }); setBusy(false);
    if (error) setErr(error.message); else load();
  }
  async function dl(n: string) { const { data } = await sb.current.storage.from('datasets').createSignedUrl(`${uid}/${n}`, 60); if (data) window.open(data.signedUrl, '_blank'); }
  async function rm(n: string) { if (!confirm(`Delete ${n}?`)) return; await sb.current.storage.from('datasets').remove([`${uid}/${n}`]); load(); }
  return (
    <div className="space-y-4">
      <label className="card flex cursor-pointer flex-col items-center gap-2 border-dashed p-10 text-center transition hover:bg-black/[0.02]"><Upload /><span className="font-medium">{busy ? 'Uploading…' : 'Click to upload a file'}</span><span className="text-[13px] text-black/50">JSONL, CSV, weights or any artifact · up to 50 MB</span><input type="file" className="hidden" onChange={up} disabled={busy} /></label>
      {err && <p role="alert" className="text-[14px] text-red-600">{err}</p>}
      <div className="card overflow-x-auto"><table className="w-full min-w-[480px] text-[14.5px]"><thead className="mono border-b border-black/10 text-left text-black/45"><tr><th className="p-4">File</th><th>Size</th><th>Uploaded</th><th /></tr></thead>
        <tbody className="divide-y divide-black/5">{files.length === 0 && <tr><td colSpan={4} className="p-8 text-center text-black/45">No files yet.</td></tr>}
          {files.map((f) => <tr key={f.name}><td className="p-4 font-medium">{f.name}</td><td>{((f.metadata?.size ?? 0) / 1024).toFixed(1)} KB</td><td>{new Date(f.created_at).toLocaleString()}</td><td className="pr-4 text-right"><button onClick={() => dl(f.name)} aria-label={`Download ${f.name}`} className="p-2 hover:bg-black/5"><Download size={15} /></button><button onClick={() => rm(f.name)} aria-label={`Delete ${f.name}`} className="p-2 text-red-600 hover:bg-red-50"><Trash2 size={15} /></button></td></tr>)}</tbody></table></div>
    </div>
  );
}
