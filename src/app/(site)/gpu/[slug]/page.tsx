import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero, Section, Faq, CtaBand } from '@/components/ui';
import { gpus } from '@/data/products';
import { gpuHourly } from '@/data/pricing';
export const dynamicParams = false;
export const generateStaticParams = () => gpus.map((g) => ({ slug: g.slug }));
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = gpus.find((x) => x.slug === slug); if (!g) notFound();
  const price = gpuHourly.find((x) => x.gpu.includes(g.short));
  return (
    <>
      <PageHero eyebrow={`GPU · ${g.gen}`} title={g.name} lead={`Best for: ${g.use}.`} accent="purple"><Link href="/dashboard/clusters" className="btn">Request capacity</Link><Link href="/gpu-clusters" className="btn-soft">All GPU clusters</Link></PageHero>
      <Section className="!pt-4">
        <div className="grid gap-4 md:grid-cols-3">
          {[['Architecture', g.gen], ['Memory', g.memory], ['Typical workloads', g.use]].map(([k, v]) => <div key={k} className="card p-6"><div className="mono text-black/45">{k}</div><div className="mt-2 text-[22px] font-medium tracking-[-0.02em]">{v}</div></div>)}
        </div>
        {price && <div className="card mt-4 grid divide-y divide-black/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">{[['On-demand', price.ondemand], ['Reserved', price.reserved], ['Preemptible', price.preempt]].map(([k, v]) => <div key={String(k)} className="p-6"><div className="mono text-black/45">{k} / GPU-hr</div><div className="mt-2 text-[32px] font-medium tracking-[-0.03em]">${(v as number).toFixed(2)}</div></div>)}</div>}
        <p className="mt-3 text-[13px] text-black/50">Indicative list prices; availability varies by region. Contact sales for a quote.</p>
      </Section>
      <Section className="!pt-0"><Faq items={[{ q: 'How do I reserve this GPU?', a: 'Submit a request from the console with GPU count and duration. The team reviews capacity and replies with a quote.' }, { q: 'Is the kernel collection included?', a: 'Yes. Clusters ship with our tuned kernels and communication libraries.' }]} /></Section>
      <CtaBand />
    </>
  );
}
