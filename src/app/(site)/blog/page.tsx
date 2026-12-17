import { PageHero, Section, CtaBand, PostCard } from '@/components/ui';
import { posts } from '@/data/content';
export const metadata = { title: 'Blog' };
export default function Page() {
  const l = posts.filter((p) => p.kind === 'blog');
  return (<><PageHero eyebrow="Blog" title="Our latest news & blog posts" accent="cyan" /><Section className="!pt-4"><div className="grid gap-12 md:grid-cols-2">{l.map((p) => <PostCard key={p.slug} p={p} big />)}</div></Section><CtaBand /></>);
}
