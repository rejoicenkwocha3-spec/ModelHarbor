'use client';
import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Send, Square, Plus, Trash2 } from 'lucide-react';
import { models, getModel } from '@/data/models';
import { createClient } from '@/lib/supabase/client';

type M = { role: 'user' | 'assistant'; content: string };
type Chat = { id: string; title: string; model: string; messages: M[] };
const chatModels = models.filter((m) => ['Chat', 'Vision', 'Code'].includes(m.category));

export default function Playground() {
  const sp = useSearchParams();
  const [model, setModel] = useState(chatModels.find((m) => m.slug === sp.get('model'))?.slug ?? chatModels[0].slug);
  const [system, setSystem] = useState('You are a helpful assistant.');
  const [temp, setTemp] = useState(0.7); const [maxTok, setMaxTok] = useState(1024);
  const [msgs, setMsgs] = useState<M[]>([]); const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false); const [error, setError] = useState(''); const [info, setInfo] = useState('');
  const [history, setHistory] = useState<Chat[]>([]); const [chatId, setChatId] = useState<string | null>(null);
  const abort = useRef<AbortController | null>(null); const end = useRef<HTMLDivElement>(null);
  const sb = useRef(createClient());

  useEffect(() => { sb.current.from('chats').select('id,title,model,messages').order('updated_at', { ascending: false }).limit(30).then(({ data }) => setHistory((data as Chat[]) ?? [])); }, []);
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs]);

  async function persist(next: M[], id: string | null) {
    const title = next[0]?.content.slice(0, 48) || 'New chat';
    if (id) await sb.current.from('chats').update({ messages: next, model, updated_at: new Date().toISOString() }).eq('id', id);
    else { const { data: u } = await sb.current.auth.getUser(); const { data } = await sb.current.from('chats').insert({ user_id: u.user!.id, title, model, messages: next }).select('id,title,model,messages').single(); if (data) { setChatId(data.id); setHistory((h) => [data as Chat, ...h]); return data.id as string; } }
    return id;
  }
  async function send() {
    const text = input.trim(); if (!text || busy) return;
    setError(''); setInfo(''); setInput('');
    const next: M[] = [...msgs, { role: 'user', content: text }]; setMsgs([...next, { role: 'assistant', content: '' }]); setBusy(true);
    const ac = new AbortController(); abort.current = ac; let acc = '';
    try {
      const res = await fetch('/api/chat', { method: 'POST', signal: ac.signal, headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model, stream: true, temperature: temp, max_tokens: maxTok, messages: [...(system ? [{ role: 'system', content: system }] : []), ...next] }) });
      if (!res.ok) { const j = await res.json().catch(() => ({})); throw new Error(j?.error?.message || `Request failed (${res.status})`); }
      const served = res.headers.get('x-served-by'); const reader = res.body!.getReader(); const dec = new TextDecoder(); let buf = ''; let usage: { prompt_tokens?: number; completion_tokens?: number } | null = null;
      for (;;) {
        const { done, value } = await reader.read(); if (done) break; buf += dec.decode(value, { stream: true });
        let i; while ((i = buf.indexOf('\n')) >= 0) {
          const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
          if (!line.startsWith('data:') || line.includes('[DONE]')) continue;
          try { const j = JSON.parse(line.slice(5)); if (j.usage) usage = j.usage; const d = j.choices?.[0]?.delta?.content; if (d) { acc += d; setMsgs([...next, { role: 'assistant', content: acc }]); } } catch { /* partial json */ }
        }
      }
      const m = getModel(model)!; const pt = usage?.prompt_tokens ?? 0, ct = usage?.completion_tokens ?? 0;
      setInfo(`${pt + ct ? `${pt} in · ${ct} out · $${((pt * m.input + ct * m.output) / 1e6).toFixed(5)} · ` : ''}served by ${served ?? 'upstream'}`);
      const final = [...next, { role: 'assistant' as const, content: acc }]; setMsgs(final); await persist(final, chatId);
    } catch (e) {
      if ((e as Error).name !== 'AbortError') { setError((e as Error).message); setMsgs(next); } else if (acc) { const f = [...next, { role: 'assistant' as const, content: acc }]; setMsgs(f); await persist(f, chatId); }
    } finally { setBusy(false); abort.current = null; }
  }
  async function del(id: string) { await sb.current.from('chats').delete().eq('id', id); setHistory((h) => h.filter((c) => c.id !== id)); if (id === chatId) { setChatId(null); setMsgs([]); } }

  return (
    <div className="grid gap-4 lg:grid-cols-[230px_1fr_280px]">
      <aside className="card order-3 p-3 lg:order-1 lg:max-h-[72vh] lg:overflow-y-auto">
        <button onClick={() => { setChatId(null); setMsgs([]); setError(''); setInfo(''); }} className="btn-soft mb-2 w-full"><Plus size={14} />New chat</button>
        {history.length === 0 && <p className="p-2 text-[13px] text-black/45">Saved chats appear here.</p>}
        {history.map((c) => <div key={c.id} className={`group flex items-center rounded ${c.id === chatId ? 'bg-black/5' : 'hover:bg-black/[0.03]'}`}><button onClick={() => { setChatId(c.id); setMsgs(c.messages); setModel(c.model); }} className="min-w-0 flex-1 truncate px-2 py-2 text-left text-[13.5px]">{c.title}</button><button onClick={() => del(c.id)} aria-label="Delete chat" className="p-2 text-black/30 hover:text-red-600"><Trash2 size={13} /></button></div>)}
      </aside>
      <section className="card order-1 flex min-h-[60vh] flex-col lg:order-2 lg:h-[72vh]">
        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          {msgs.length === 0 && <div className="flex h-full flex-col items-center justify-center text-center text-black/45"><div className="text-[26px] text-black/70" style={{ letterSpacing: '-0.03em' }}>Ask {getModel(model)?.name}</div><p className="mt-1 text-[14px]">Responses stream live and are metered to your account.</p></div>}
          {msgs.map((m, i) => <div key={i} className={m.role === 'user' ? 'flex justify-end' : ''}><div className={`max-w-[85%] whitespace-pre-wrap rounded-lg px-4 py-3 text-[15px] leading-relaxed ${m.role === 'user' ? 'bg-black text-white' : 'bg-[#f1f1f5]'}`}>{m.content || (busy && i === msgs.length - 1 ? '…' : '')}</div></div>)}
          <div ref={end} />
        </div>
        {(error || info) && <div className={`border-t border-black/10 px-5 py-2 text-[13px] ${error ? 'text-red-600' : 'text-black/50'}`} role={error ? 'alert' : undefined}>{error || info}</div>}
        <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex gap-2 border-t border-black/10 p-3">
          <textarea value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }} rows={1} placeholder="Send a message…" className="input h-11 min-h-11 resize-none py-2.5" aria-label="Message" />
          {busy ? <button type="button" onClick={() => abort.current?.abort()} className="btn" aria-label="Stop"><Square size={14} /></button> : <button className="btn" aria-label="Send"><Send size={14} /></button>}
        </form>
      </section>
      <aside className="card order-2 space-y-4 p-4 lg:order-3">
        <div><label className="label">Model</label><select className="input" value={model} onChange={(e) => setModel(e.target.value)}>{chatModels.map((m) => <option key={m.slug} value={m.slug}>{m.name}</option>)}</select></div>
        <div><label className="label">System prompt</label><textarea className="input h-24 py-2" value={system} onChange={(e) => setSystem(e.target.value)} /></div>
        <div><label className="label">Temperature · {temp}</label><input type="range" min={0} max={2} step={0.1} value={temp} onChange={(e) => setTemp(+e.target.value)} className="w-full accent-black" /></div>
        <div><label className="label">Max tokens</label><input type="number" min={1} max={8192} className="input" value={maxTok} onChange={(e) => setMaxTok(Math.min(8192, Math.max(1, +e.target.value || 1)))} /></div>
        <p className="text-[12px] text-black/45">Price: ${getModel(model)?.input}/1M in · ${getModel(model)?.output}/1M out</p>
      </aside>
    </div>
  );
}
