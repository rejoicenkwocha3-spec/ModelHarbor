import { Suspense } from 'react';
import { PageHero, Section } from '@/components/ui';
import ContactForm from '@/components/ContactForm';
import { brand } from '@/data/site';
export const metadata = { title: 'Contact sales' };
export default function Page() {
  return (<><PageHero eyebrow="Contact" title="Contact sales" lead="Tell us about your workload and we’ll recommend the right models, capacity and pricing." accent="purple" />
    <Section className="!pt-4"><div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]"><Suspense fallback={null}><ContactForm /></Suspense>
      <div className="space-y-4"><div className="card p-6"><div className="mono text-black/45">Email</div><div className="mt-1 text-[20px]">{brand.email}</div></div><div className="card p-6"><div className="mono text-black/45">What happens next</div><ol className="mt-3 list-decimal space-y-2 pl-5 text-black/70"><li>We review your message.</li><li>An engineer replies with next steps.</li><li>We scope capacity and pricing together.</li></ol></div></div></div></Section></>);
}
