import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import HeroArt from '@/components/HeroArt';
import PlatformTabs from '@/components/PlatformTabs';
import { ModelCard, PostCard, Section, CtaBand } from '@/components/ui';
import { models } from '@/data/models';
import { posts, useCases } from '@/data/content';

const worksWith = ['OpenAI SDK', 'LangChain', 'LlamaIndex', 'Vercel AI SDK', 'LiteLLM', 'Haystack', 'CrewAI', 'Pydantic AI', 'Next.js', 'Supabase'];
const research = posts.filter((p) => p.kind === 'research').slice(0, 4);
const news = posts.filter((p) => p.kind === 'blog');

export default function Home() {
  const row1 = models.slice(0, 10), row2 = models.slice(10, 20);
  return (
    <>
      {/* 1 · HERO */}
      <section className="relative overflow-hidden pt-[120px] md:pt-[150px]" style={{ background: 'linear-gradient(180deg,#eef5fd 0%,#fafafa 85%)' }}>
        <div className="wrap grid items-center gap-8 pb-10 lg:grid-cols-[1.25fr_1fr] lg:pb-16">
          <div className="fadeup">
            <Link href="/polymorphic-inference" className="inline-flex items-center gap-2 rounded-md bg-[#c8f6f9] px-3 py-2 text-[15px] font-medium">
              <span className="mono rounded bg-white/70 px-1.5 py-0.5 text-[10px]">New</span>Introducing Adaptive Inference <ArrowRight size={15} />
            </Link>
            <h1 className="mt-8 font-medium leading-[0.98]" style={{ fontSize: 'clamp(38px, 4.55vw, 88px)', letterSpacing: '-0.04em' }}>Build what’s next<br /><span className="text-black/45">on the open-model cloud</span></h1>
            <p className="mt-6 max-w-lg text-[19px] text-black/65">Full-stack AI platform for open-source models: inference, GPU compute and post-training in one place.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link href="/models" className="btn">Explore models</Link><Link href="/contact-sales" className="btn-soft">Contact sales</Link></div>
          </div>
          <HeroArt />
        </div>
        <div className="wrap pb-14">
          <div className="marquee-wrap flex items-center gap-8 overflow-hidden">
            <span className="mono shrink-0 text-black/50">Works with</span>
            <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
              <div className="marquee flex w-max gap-14">{[...worksWith, ...worksWith].map((w, i) => <span key={i} className="whitespace-nowrap text-[22px] font-medium tracking-[-0.03em] text-black/40">{w}</span>)}</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 · MODELS */}
      <Section className="overflow-hidden !pb-10">
        <h2 className="h-sec mx-auto max-w-4xl text-center">Run the most optimized open-source models</h2>
        <p className="mx-auto mt-5 max-w-xl text-center text-[18px] text-black/60">Explore top-performing models across text, image, video, code and voice.</p>
        <div className="mt-8 flex justify-center gap-3"><Link href="/models" className="btn">Browse models</Link><Link href="/playground" className="btn-soft">Try models</Link></div>
      </Section>
      <div className="marquee-wrap space-y-3 overflow-hidden pb-6 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
        <div className="marquee flex w-max gap-3">{[...row1, ...row1].map((m, i) => <ModelCard key={i} m={m} />)}</div>
        <div className="marquee-r flex w-max gap-3">{[...row2, ...row2].map((m, i) => <ModelCard key={i} m={m} w="w-[320px]" />)}</div>
      </div>

      {/* 3 · PLATFORM */}
      <Section>
        <h2 className="h-sec text-center">The ModelHarbor Platform</h2>
        <p className="mx-auto mb-10 mt-5 max-w-2xl text-center text-[18px] text-black/55">Powering every step of the AI development journey — from experimentation to massive scale.</p>
        <PlatformTabs />
      </Section>

      {/* 4 · RESEARCH */}
      <section className="relative overflow-hidden bg-[#010120] py-20 text-white md:py-28">
        <div className="wrap">
          <h2 className="h-sec">Grounded in cutting-edge research</h2>
          <p className="mt-4 max-w-xl text-[18px] text-white/60">Foundational systems research for production AI.</p>
          <div className="mt-12 grid gap-0 md:grid-cols-2 xl:grid-cols-4">
            {research.map((p, i) => (
              <div key={p.slug} className="relative px-0 py-3 md:px-3.5">
                <Link href={`/research-blog/${p.slug}`} className="group flex h-[420px] flex-col items-center justify-between rounded-md bg-[#17173a] p-6 text-center transition hover:bg-[#1e1e48]">
                  <span className="mono rounded bg-white/10 px-2 py-1 text-[11px]">{p.tag}</span>
                  <span className="text-[22px] font-medium leading-[1.2] tracking-[-0.02em]">{p.title}</span>
                  <span className="mono text-[10.5px] text-white/60">{p.authors}</span>
                </Link>
                {i < 3 && <span className="pointer-events-none absolute right-[-14px] top-1/2 z-10 hidden h-[6px] w-[28px] -translate-y-1/2 bg-[#bdbbff] xl:block" />}
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-8">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3"><span className="mono text-white/50">Topics</span>{['Kernels', 'Inference', 'Agents', 'Model Shaping', 'Architecture'].map((t) => <span key={t} className="text-[20px] font-medium tracking-[-0.02em] text-white/70">{t}</span>)}</div>
            <Link href="/research" className="btn-ghost-w">Explore research <ArrowRight size={14} /></Link>
          </div>
        </div>
      </section>

      {/* 5 · USE CASES */}
      <Section>
        <h2 className="h-sec max-w-4xl">AI natives build on ModelHarbor</h2>
        <p className="mt-4 max-w-xl text-[18px] text-black/60">The workloads teams are putting on open models today.</p>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {useCases.map((u, i) => (
            <Link key={u.slug} href="/customers" className="group flex min-h-[300px] flex-col justify-between rounded-lg border border-black/10 p-6 transition hover:-translate-y-1 hover:shadow-card" style={{ background: ['#ebfbfc', '#ede4fc', '#fde3f6', '#ffdccd', '#c1dff9', '#dfddfe'][i] }}>
              <span className="mono">{u.name}</span>
              <div><h3 className="text-[26px] leading-[1.1] tracking-[-0.025em]">{u.headline}</h3><div className="mt-5 flex flex-wrap gap-2">{u.metrics.map((m) => <span key={m} className="tag">{m}</span>)}</div></div>
            </Link>
          ))}
        </div>
      </Section>

      {/* 6 · WHAT'S NEW */}
      <Section className="!pt-0">
        <div className="flex items-end justify-between gap-4"><h2 className="h-sec">What’s new at ModelHarbor</h2><Link href="/blog" className="btn-soft shrink-0">All blog posts</Link></div>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <PostCard p={news[0]} big />
          <div className="divide-y divide-black/10 [&>*]:py-6 first:[&>*]:pt-0">{news.slice(1, 4).map((p) => <PostCard key={p.slug} p={p} />)}</div>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
