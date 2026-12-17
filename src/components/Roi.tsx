'use client';
import { useState } from 'react';
import { models, fmt } from '@/data/models';
const chat = models.filter((m) => m.category === 'Chat');
export default function Roi() {
  const [reqs, setReqs] = useState(100000), [pt, setPt] = useState(800), [ct, setCt] = useState(300);
  const [slug, setSlug] = useState('glm-5-3'), [curIn, setCurIn] = useState(2.5), [curOut, setCurOut] = useState(10);
  const m = chat.find((x) => x.slug === slug)!;
  const inM = (reqs * pt) / 1e6, outM = (reqs * ct) / 1e6;
  const mh = inM * m.input + outM * m.output, cur = inM * curIn + outM * curOut, save = cur - mh;
  const N = ({ l, v, s, step = 1 }: { l: string; v: number; s: (n: number) => void; step?: number }) => <div><label className="label">{l}</label><input className="input" type="number" min={0} step={step} value={v} onChange={(e) => s(Math.max(0, Number(e.target.value) || 0))} /></div>;
  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <div className="card grid gap-5 p-6 sm:grid-cols-2">
        <N l="Requests / month" v={reqs} s={setReqs} step={1000} /><div><label className="label">ModelHarbor model</label><select className="input" value={slug} onChange={(e) => setSlug(e.target.value)}>{chat.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select></div>
        <N l="Avg prompt tokens" v={pt} s={setPt} /><N l="Avg completion tokens" v={ct} s={setCt} />
        <N l="Current input $ / 1M" v={curIn} s={setCurIn} step={0.1} /><N l="Current output $ / 1M" v={curOut} s={setCurOut} step={0.1} />
      </div>
      <div className="rounded-lg bg-[#010120] p-7 text-white">
        <div className="mono text-white/50">Estimated monthly cost</div>
        <div className="mt-4 flex justify-between"><span className="text-white/70">Current provider</span><span className="text-[26px]">${cur.toFixed(2)}</span></div>
        <div className="mt-2 flex justify-between"><span className="text-white/70">ModelHarbor · {m.name}</span><span className="text-[26px]">${mh.toFixed(2)}</span></div>
        <div className="mt-6 border-t border-white/15 pt-6"><div className="mono text-white/50">{save >= 0 ? 'Estimated savings' : 'Estimated extra cost'}</div><div className={`mt-1 text-[48px] font-medium tracking-[-0.03em] ${save >= 0 ? 'text-[#70e9f0]' : 'text-[#ff9569]'}`}>${Math.abs(save).toFixed(2)}</div>
          <div className="text-white/50">{cur > 0 ? `${(Math.abs(save) / cur * 100).toFixed(0)}% ${save >= 0 ? 'lower' : 'higher'}` : ''} · list price {fmt(m.input)} in / {fmt(m.output)} out per 1M</div></div>
      </div>
    </div>
  );
}
