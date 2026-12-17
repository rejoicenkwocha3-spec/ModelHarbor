import { PageHero, Section, CtaBand, PostCard } from '@/components/ui';
import { posts } from '@/data/content';
export const metadata = { title: 'Research blog' };
export default function Page() {
  const l = posts.filter((p) => p.kind === 'research');
  return (<><PageHero eyebrow="Research" title="Research blog" lead="Notes on kernels, inference, agents, model shaping and architecture." accent="purple" /><Section className="!pt-4"><div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">{l.map((p) => <PostCard key={p.slug} p={p} big />)}</div></Section><CtaBand /></>);
}
