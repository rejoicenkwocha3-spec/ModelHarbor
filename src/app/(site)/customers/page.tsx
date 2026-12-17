import Link from 'next/link';
import { PageHero, Section, CtaBand } from '@/components/ui';
import { useCases } from '@/data/content';
export const metadata = { title: 'Customers & use cases' };
export default function Page() {
  return (<><PageHero eyebrow="Customers" title="What teams build on open models" lead="Representative workloads and the products they combine. We publish named customer stories only with permission." accent="pink" />
    <Section className="!pt-4"><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{useCases.map((u, i) => (
      <Link key={u.slug} href={`/customers/${u.slug}`} className="flex min-h-[320px] flex-col justify-between rounded-lg border border-black/10 p-7 transition hover:-translate-y-1 hover:shadow-card" style={{ background: ['#ebfbfc', '#ede4fc', '#fde3f6', '#ffdccd', '#c1dff9', '#dfddfe'][i] }}>
        <span className="mono">{u.name}</span><div><h3 className="text-[28px] leading-[1.1]">{u.headline}</h3><p className="mt-3 text-black/65">{u.body}</p></div></Link>))}</div></Section><CtaBand /></>);
}
