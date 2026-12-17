import { PageHero, Section, CtaBand } from '@/components/ui';
import { events } from '@/data/content';
export const metadata = { title: 'Events' };
export default function Page() { return (<><PageHero eyebrow="Developers" title="Events calendar" accent="pink" /><Section className="!pt-4"><div className="divide-y divide-black/10 border-y border-black/10">{events.map((e) => <div key={e.title} className="grid gap-2 py-7 md:grid-cols-[200px_1fr_200px]"><div className="mono">{new Date(e.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</div><div><h3 className="text-[24px]">{e.title}</h3><p className="mt-1 text-black/60">{e.blurb}</p></div><div className="mono text-black/50 md:text-right">{e.place}</div></div>)}</div></Section><CtaBand /></>); }
