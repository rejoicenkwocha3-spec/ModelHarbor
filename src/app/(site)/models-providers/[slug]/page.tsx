import { notFound } from 'next/navigation';
import { PageHero, Section, CtaBand } from '@/components/ui';
import ModelsBrowser from '@/components/ModelsBrowser';
import { providers } from '@/data/models';
export const dynamicParams = false;
export const generateStaticParams = () => providers.map((p) => ({ slug: p.slug }));
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = providers.find((x) => x.slug === slug); if (!p) notFound();
  return (<><PageHero eyebrow="Provider" title={`${p.name} models`} lead={`Every ${p.name} model available on ModelHarbor.`} accent="pink" /><Section className="!pt-6"><ModelsBrowser provider={p.name} /></Section><CtaBand /></>);
}
