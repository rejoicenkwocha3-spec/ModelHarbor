import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { type Model } from '@/data/models';
import type { Post } from '@/data/content';

export function ModelIcon({ name, size = 44 }: { name: string; size?: number }) {
  const hues = [265, 190, 330, 20, 215, 150];
  const h = hues[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % hues.length];
  const initials = name.replace(/[^A-Za-z0-9 ]/g, '').split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  return <span className="flex shrink-0 items-center justify-center rounded-md border border-black/10 font-mono text-[12px] font-medium" style={{ width: size, height: size, background: `hsl(${h} 80% 94%)`, color: `hsl(${h} 55% 32%)` }}>{initials}</span>;
}
export function ModelCard({ m, w = 'w-[300px]' }: { m: Model; w?: string }) {
  return (
    <Link href={`/models/${m.slug}`} className={`${w} group block shrink-0 rounded-lg border border-black/10 bg-white/80 p-4 transition hover:border-black/30 hover:bg-white`}>
      <div className="flex items-start justify-between"><ModelIcon name={m.name} />{m.isNew && <span className="mono rounded border border-black/10 bg-white px-1.5 py-0.5 text-[9.5px]">New</span>}</div>
      <div className="mono mt-5 text-black/45">{m.category}</div>
      <div className="mt-1 truncate text-[19px] font-medium tracking-[-0.02em]">{m.name}</div>
    </Link>
  );
}
export function PostCard({ p, big }: { p: Post; big?: boolean }) {
  const href = p.kind === 'blog' ? `/blog/${p.slug}` : `/research-blog/${p.slug}`;
  return (
    <Link href={href} className={`group block ${big ? '' : 'flex flex-col gap-3 sm:flex-row sm:gap-6'}`}>
      <div className={`overflow-hidden rounded-lg ${big ? 'aspect-[16/9]' : 'aspect-[16/10] sm:w-[240px] sm:shrink-0'}`} style={{ background: gradientFor(p.slug) }}>
        <div className="flex h-full items-end p-4"><span className="max-w-[80%] text-[15px] font-medium leading-tight tracking-[-0.02em] text-black/80">{p.tag}</span></div>
      </div>
      <div>
        <span className="tag">{p.tag}</span>
        <h3 className={`mt-3 font-medium tracking-[-0.025em] group-hover:underline ${big ? 'text-[28px]' : 'text-[22px] leading-[1.15]'}`}>{p.title}</h3>
        <p className="mt-2 line-clamp-2 text-[15px] text-black/60">{p.excerpt}</p>
      </div>
    </Link>
  );
}
const grads = ['linear-gradient(135deg,#c8f6f9,#9bcdf5 55%,#f7b0df)', 'linear-gradient(135deg,#ede4fc,#bdbbff 60%,#8ea1ff)', 'linear-gradient(135deg,#ffdccd,#febea3 55%,#f7b0df)', 'linear-gradient(135deg,#ebfbfc,#70e9f0 60%,#9bcdf5)'];
export const gradientFor = (s: string) => grads[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % grads.length];

export function Section({ children, className = '', id }: { children: React.ReactNode; className?: string; id?: string }) {
  return <section id={id} className={`py-16 md:py-24 ${className}`}><div className="wrap">{children}</div></section>;
}
export function Eyebrow({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return <div className={`mono mb-4 ${light ? 'text-white/60' : 'text-black/50'}`}>{children}</div>;
}
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-black/10 border-y border-black/10">
      {items.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[19px] font-medium tracking-[-0.02em]">{f.q}<span className="mono text-[18px] transition group-open:rotate-45">+</span></summary>
          <p className="mt-3 max-w-3xl text-[16px] leading-relaxed text-black/65">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
export function CtaBand({ title = 'Start building on ModelHarbor', body = 'Compare models, estimate your costs, or talk to our team about capacity.' }: { title?: string; body?: string }) {
  return (
    <section className="relative overflow-hidden bg-[#010120] py-20 text-white md:py-28">
      <div className="pointer-events-none absolute -right-24 -top-24 size-[520px] rounded-full opacity-40 blur-3xl" style={{ background: 'radial-gradient(#caaef5,transparent 70%)' }} />
      <div className="pointer-events-none absolute -bottom-40 left-10 size-[520px] rounded-full opacity-25 blur-3xl" style={{ background: 'radial-gradient(#70e9f0,transparent 70%)' }} />
      <div className="wrap relative text-center">
        <h2 className="h-sec mx-auto max-w-3xl">{title}</h2>
        <p className="mx-auto mt-5 max-w-xl text-[18px] text-white/65">{body}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3"><Link href="/pricing" className="btn-white">View pricing <ArrowRight size={14} /></Link><Link href="/contact-sales" className="btn-ghost-w">Contact sales</Link></div>
      </div>
    </section>
  );
}
export function CodeCard({ title, body, lang }: { title: string; body: string; lang: string }) {
  const lines = body.split('\n');
  return (
    <div className="overflow-hidden rounded-lg bg-[#161616] text-white shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3"><span className="mono text-white/80">↑ {title}</span><span className="mono rounded bg-white/10 px-2 py-0.5 text-[10px] text-white/70">{lang}</span></div>
      <pre className="overflow-x-auto p-4 font-mono text-[12.5px] leading-[1.7] text-[#e6e6e6]"><code>{lines.map((l, i) => <div key={i}><span className="mr-4 inline-block w-5 select-none text-right text-white/25">{String(i + 1).padStart(2, '0')}</span>{l}</div>)}</code></pre>
    </div>
  );
}
export function PageHero({ eyebrow, title, lead, children, accent = 'cyan' }: { eyebrow?: string; title: string; lead?: string; children?: React.ReactNode; accent?: 'cyan' | 'purple' | 'pink' | 'peach' | 'blue' }) {
  const bg = { cyan: '#ebfbfc', purple: '#ede4fc', pink: '#fde3f6', peach: '#ffdccd', blue: '#c1dff9' }[accent];
  return (
    <section className="relative overflow-hidden pt-[130px] md:pt-[170px]" style={{ background: `linear-gradient(180deg, ${bg} 0%, #fafafa 100%)` }}>
      <div aria-hidden className="pointer-events-none absolute right-[4%] top-[120px] hidden h-[340px] w-[420px] lg:block">
        <div className="absolute right-0 top-0 h-[250px] w-[250px] rotate-12 rounded-[28px] opacity-80" style={{ background: 'linear-gradient(135deg,#c8f6f9,#9bcdf5)' }} />
        <div className="absolute right-24 top-24 h-[220px] w-[220px] -rotate-6 rounded-[28px] opacity-80" style={{ background: 'linear-gradient(135deg,#ede4fc,#bdbbff)' }} />
        <div className="absolute right-6 top-40 h-[150px] w-[150px] rotate-[24deg] rounded-[24px] opacity-90" style={{ background: 'linear-gradient(135deg,#ffdccd,#f7b0df)' }} />
      </div>
      <div className="wrap relative pb-14 md:pb-20">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="h-display max-w-4xl">{title}</h1>
        {lead && <p className="mt-6 max-w-2xl text-[19px] leading-relaxed text-black/65">{lead}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}
