import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero, Section, CtaBand } from '@/components/ui';
import { useCases } from '@/data/content';
export const dynamicParams = false;
export const generateStaticParams = () => useCases.map((u) => ({ slug: u.slug }));
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const u = useCases.find((x) => x.slug === slug); if (!u) notFound();
  return (<><PageHero eyebrow={`Use case · ${u.name}`} title={u.headline} lead={u.body} accent="peach"><Link href="/models" className="btn">Browse models</Link><Link href="/contact-sales" className="btn-soft">Talk to us</Link></PageHero>
    <Section className="!pt-4"><h2 className="h-sec mb-8">Building blocks</h2><div className="grid gap-4 sm:grid-cols-3">{u.metrics.map((m) => <div key={m} className="card p-7 text-[24px] font-medium tracking-[-0.02em]">{m}</div>)}</div></Section><CtaBand /></>);
}
