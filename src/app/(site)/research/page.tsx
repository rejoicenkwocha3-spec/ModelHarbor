import Link from 'next/link';
import { PageHero, Section, CtaBand, PostCard, Faq } from '@/components/ui';
import { posts } from '@/data/content';
export const metadata = { title: 'Research', description: 'Systems research for production AI.' };
const areas = [['Kernels', 'GPU kernels tuned to real request shapes and new hardware generations.'], ['Inference', 'Scheduling, caching, quantization and decoding for lower cost and latency.'], ['Agents', 'Evaluation and serving of tool-using, multi-step workloads.'], ['Model Shaping', 'Practical recipes for SFT, preference optimization and RL.'], ['Architecture', 'Hybrid and efficient architectures for long context.']];
export default function Page() {
  const l = posts.filter((p) => p.kind === 'research');
  return (<>
    <PageHero eyebrow="Research" title="Systems research for production AI" lead="Our research team works on the layers between models and hardware, then ships what works into the platform." accent="purple"><Link href="/research-blog" className="btn">Research blog</Link></PageHero>
    <Section className="!pt-4"><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{areas.map(([t, d]) => <div key={t} className="card p-6"><div className="text-[22px] font-medium">{t}</div><p className="mt-2 text-[14.5px] text-black/60">{d}</p></div>)}</div></Section>
    <Section className="!pt-0"><h2 className="h-sec mb-10">Featured publications</h2><div className="grid gap-10 md:grid-cols-2">{l.slice(0, 4).map((p) => <PostCard key={p.slug} p={p} big />)}</div></Section>
    <Section className="!pt-0"><Faq items={[{ q: 'Do you publish code?', a: 'We open-source reference implementations where we can and describe approaches in detail otherwise.' }, { q: 'Can I collaborate with the team?', a: 'Reach out via the contact form with a short proposal.' }]} /></Section>
    <CtaBand /></>);
}
