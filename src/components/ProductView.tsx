import Link from 'next/link';
import { Check } from 'lucide-react';
import { PageHero, Section, CodeCard, Faq, CtaBand } from './ui';
import { products, type Product } from '@/data/products';

const relatedMap: Record<string, { label: string; href: string }> = {
  models: { label: 'Model library', href: '/models' }, pricing: { label: 'Pricing', href: '/pricing' }, support: { label: 'Support', href: '/support' }, research: { label: 'Research', href: '/research' }, 'contact-sales': { label: 'Contact sales', href: '/contact-sales' },
};
export default function ProductView({ p }: { p: Product }) {
  const related = p.related.map((s) => products.find((x) => x.slug === s) ? { label: products.find((x) => x.slug === s)!.title, href: '/' + s } : relatedMap[s]).filter(Boolean);
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} lead={p.lead} accent={p.accent}>
        {p.cta && <Link href={p.cta.href} className="btn">{p.cta.label}</Link>}<Link href="/pricing" className="btn-soft">View pricing</Link>
      </PageHero>
      {p.stats && <div className="wrap pb-6 pt-2"><div className="grid gap-px overflow-hidden rounded-lg border border-black/10 bg-black/10 sm:grid-cols-3">{p.stats.map((s) => <div key={s.k} className="bg-white p-6"><div className="mono text-black/45">{s.k}</div><div className="mt-2 text-[22px] font-medium tracking-[-0.02em]">{s.v}</div></div>)}</div></div>}
      <Section>
        <h2 className="h-sec max-w-3xl">What you get</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {p.features.map((f, i) => (
            <div key={f.title} className="card p-7 transition hover:shadow-card">
              <span className="mono flex size-9 items-center justify-center rounded-md bg-[#c8f6f9]">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-5 text-[24px] tracking-[-0.02em]">{f.title}</h3><p className="mt-2 text-[16px] leading-relaxed text-black/62">{f.body}</p>
            </div>
          ))}
        </div>
      </Section>
      {(p.steps || p.code) && (
        <Section className="!pt-0">
          <div className={`grid items-center gap-10 ${p.code && p.steps ? 'lg:grid-cols-2' : ''}`}>
            {p.steps && <div><h2 className="h-sec">How it works</h2><ol className="mt-8 space-y-6">{p.steps.map((s, i) => <li key={s.title} className="flex gap-5"><span className="mono flex size-9 shrink-0 items-center justify-center rounded-full bg-black text-white">{i + 1}</span><div><h3 className="text-[21px]">{s.title}</h3><p className="mt-1 text-black/60">{s.body}</p></div></li>)}</ol></div>}
            {p.code && <div className="rounded-lg p-4 md:p-8" style={{ background: 'linear-gradient(135deg,#9fd0dc,#c8f6f9 50%,#f7b0df)' }}><CodeCard title={p.code.title} body={p.code.body} lang={p.code.lang} /></div>}
          </div>
        </Section>
      )}
      {p.specs && <Section className="!pt-0"><div className="card divide-y divide-black/10">{p.specs.map(([k, v]) => <div key={k} className="flex justify-between gap-6 p-4"><span className="text-black/55">{k}</span><span className="font-medium">{v}</span></div>)}</div></Section>}
      <Section className="!pt-0">
        <h2 className="h-sec mb-8">Frequently asked questions</h2><Faq items={p.faq} />
      </Section>
      <Section className="!pt-0">
        <div className="mono mb-4 text-black/50">Related</div>
        <div className="grid gap-3 sm:grid-cols-3">{related.map((r) => <Link key={r.href} href={r.href} className="card flex items-center justify-between p-5 text-[18px] font-medium transition hover:border-black/40">{r.label}<Check size={0} /><span>→</span></Link>)}</div>
      </Section>
      <CtaBand />
    </>
  );
}
