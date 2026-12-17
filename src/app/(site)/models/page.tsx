import { PageHero, Section, CtaBand } from '@/components/ui';
import ModelsBrowser from '@/components/ModelsBrowser';
import { models } from '@/data/models';
export const metadata = { title: 'Model library', description: 'Browse open-source chat, vision, image, audio and video models.' };
export default function Page() {
  return (<><PageHero eyebrow="Model library" title="Explore top open-source models" lead={`${models.length} models across chat, vision, image, audio, video, embeddings and more — each callable from one API.`} accent="cyan" />
    <Section className="!pt-6"><ModelsBrowser /></Section><CtaBand /></>);
}
