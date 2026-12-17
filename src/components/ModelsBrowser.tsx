'use client';
import { useMemo, useState } from 'react';
import { models, modelTabs, type Category } from '@/data/models';
import { ModelCard } from './ui';

export default function ModelsBrowser({ initial = 'All', provider }: { initial?: 'All' | Category; provider?: string }) {
  const [cat, setCat] = useState<'All' | Category>(initial);
  const [q, setQ] = useState('');
  const list = useMemo(() => models.filter((m) => (!provider || m.provider === provider) && (cat === 'All' || m.category === cat) && (m.name + m.provider).toLowerCase().includes(q.toLowerCase())), [cat, q, provider]);
  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
          {(['All', ...modelTabs] as const).map((c) => <button key={c} onClick={() => setCat(c)} className={`mono shrink-0 rounded px-3.5 py-2.5 ${cat === c ? 'bg-black text-white' : 'bg-black/[0.06] hover:bg-black/10'}`}>{c}</button>)}
        </div>
        <input className="input md:max-w-xs" placeholder="Search models…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search models" />
      </div>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{list.map((m) => <ModelCard key={m.slug} m={m} w="w-full" />)}</div>
      {list.length === 0 && <p className="py-20 text-center text-black/50">No models match your filters.</p>}
    </div>
  );
}
