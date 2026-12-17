import { PageHero, Section, CtaBand } from '@/components/ui';
import { cookbooks } from '@/data/content';
export const metadata = { title: 'Cookbooks' };
export default function Page() { return (<><PageHero eyebrow="Developers" title="Cookbooks" lead="Practical implementation guides." accent="cyan" /><Section className="!pt-4"><div className="grid gap-4 md:grid-cols-2">{cookbooks.map((c) => <div key={c.name} className="card flex items-start justify-between gap-4 p-6"><div><h3 className="text-[22px]">{c.name}</h3><p className="mt-1 text-black/60">{c.body}</p></div><span className="tag shrink-0">{c.level}</span></div>)}</div></Section><CtaBand /></>); }
