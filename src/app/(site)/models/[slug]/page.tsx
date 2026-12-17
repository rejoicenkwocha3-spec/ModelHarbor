import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero, Section, CodeCard, ModelIcon, CtaBand, ModelCard } from '@/components/ui';
import { models, getModel, fmt, providers } from '@/data/models';

export const dynamicParams = false;
export const generateStaticParams = () => models.map((m) => ({ slug: m.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const m = getModel((await params).slug); return m ? { title: m.name, description: m.blurb } : {}; }

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const m = getModel((await params).slug); if (!m) notFound();
  const prov = providers.find((p) => p.name === m.provider);
  const priced = m.category !== 'Video';
  const similar = models.filter((x) => x.category === m.category && x.slug !== m.slug).slice(0, 4);
  return (
    <>
      <PageHero eyebrow={`Model · ${m.category}`} title={m.name} lead={m.blurb} accent="purple">
        <Link href={`/dashboard/playground?model=${m.slug}`} className="btn">Try in playground</Link><Link href="/pricing" className="btn-soft">Pricing</Link>
      </PageHero>
      <Section className="!pt-4">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            <div className="card flex items-center gap-4 p-5"><ModelIcon name={m.name} size={56} /><div><div className="mono text-black/45">Provider</div>{prov ? <Link href={`/models-providers/${prov.slug}`} className="text-[20px] font-medium hover:underline">{m.provider}</Link> : <span className="text-[20px] font-medium">{m.provider}</span>}</div></div>
            <div className="card divide-y divide-black/10">
              {[['Category', m.category], ['Model ID', m.slug], ...(priced && m.category !== 'Image' ? [['Input / 1M tokens', fmt(m.input)], ['Output / 1M tokens', fmt(m.output)], ['Cached input / 1M', m.cached ? fmt(m.cached) : '—'], ['Batch price', '50% of list']] : m.category === 'Image' ? [['Price', `${fmt(m.output)} per image`]] : [['Price', 'Per second of output video']])].map(([k, v]) => <div key={k} className="flex justify-between gap-4 p-4"><span className="text-black/55">{k}</span><span className="font-medium">{v}</span></div>)}
            </div>
            <div className="card p-5"><div className="mono mb-3 text-black/45">Features</div><div className="flex flex-wrap gap-2">{m.features.map((f) => <span key={f} className="tag">{f}</span>)}</div></div>
          </div>
          <div className="rounded-lg p-4 md:p-8" style={{ background: 'linear-gradient(135deg,#9fd0dc,#c8f6f9 50%,#f7b0df)' }}>
            <CodeCard title="Run inference" lang="python" body={`from openai import OpenAI\n\nclient = OpenAI(base_url="https://YOUR-DOMAIN/api/v1", api_key="mh_live_...")\n\nresp = client.chat.completions.create(\n    model="${m.slug}",\n    messages=[{"role": "user", "content": "Hello!"}],\n)\nprint(resp.choices[0].message.content)`} />
          </div>
        </div>
      </Section>
      {similar.length > 0 && <Section className="!pt-0"><h2 className="h-sec mb-8 !text-[32px]">Similar models</h2><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{similar.map((s) => <ModelCard key={s.slug} m={s} w="w-full" />)}</div></Section>}
      <CtaBand />
    </>
  );
}
