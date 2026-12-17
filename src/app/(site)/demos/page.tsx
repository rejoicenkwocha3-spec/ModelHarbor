import { PageHero, Section, CtaBand } from '@/components/ui';
import { demos } from '@/data/content';
export const metadata = { title: 'Demos' };
export default function Page() { return (<><PageHero eyebrow="Developers" title="Demo apps" lead="Open-source starting points for common AI product patterns." accent="blue" /><Section className="!pt-4"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{demos.map((d) => <div key={d.name} className="card p-7"><h3 className="text-[24px]">{d.name}</h3><p className="mt-2 text-black/60">{d.body}</p><div className="mt-5 flex gap-2">{d.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div></div>)}</div></Section><CtaBand /></>); }
