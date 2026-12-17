import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Section, CtaBand, PostCard, gradientFor } from '@/components/ui';
import { posts, getPost } from '@/data/content';
export const dynamicParams = false;
const kind: 'blog' | 'research' = 'research';
export const generateStaticParams = () => posts.filter((p) => p.kind === kind).map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const p = getPost((await params).slug); return p ? { title: p.title, description: p.excerpt } : {}; }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug); if (!p || p.kind !== kind) notFound();
  const more = posts.filter((x) => x.kind === kind && x.slug !== p.slug).slice(0, 2);
  return (
    <>
      <article className="pt-[130px] md:pt-[160px]">
        <div className="wrap max-w-4xl">
          <Link href={kind === 'blog' ? '/blog' : '/research-blog'} className="mono text-black/50 hover:text-black">← {kind === 'blog' ? 'Blog' : 'Research blog'}</Link>
          <div className="mt-6"><span className="tag">{p.tag}</span></div>
          <h1 className="mt-4 text-[38px] leading-[1.05] md:text-[60px]" style={{ letterSpacing: '-0.035em' }}>{p.title}</h1>
          <div className="mono mt-6 text-black/50">{p.authors} · {new Date(p.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
          <div className="mt-10 aspect-[2/1] rounded-lg" style={{ background: gradientFor(p.slug) }} />
          <div className="prose-mh mx-auto mt-12 max-w-2xl">
            <p className="!text-[21px] !leading-snug !text-black">{p.excerpt}</p>
            {p.body.map((t, i) => <p key={i}>{t}</p>)}
            {p.points && <><h2>Key takeaways</h2><ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul></>}
          </div>
        </div>
      </article>
      <Section><h2 className="mb-8 text-[32px]">Keep reading</h2><div className="grid gap-10 md:grid-cols-2">{more.map((m) => <PostCard key={m.slug} p={m} big />)}</div></Section>
      <CtaBand />
    </>
  );
}
