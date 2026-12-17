import Link from 'next/link';
import { Check } from 'lucide-react';
import { PageHero, Section, Faq, CtaBand } from '@/components/ui';
import PricingTabs from '@/components/PricingTabs';
import { plans } from '@/data/site';
import { getUser } from '@/lib/supabase/server';

export const metadata = { title: 'Pricing', description: 'Simple plans plus pay-as-you-go pricing for every model and compute product.' };
export const dynamic = 'force-dynamic';

export default async function Pricing() {
  let user: { id: string; email?: string } | null = null;
  try { user = (await getUser()).user; } catch { /* auth not configured */ }
  const href = (p: (typeof plans)[number]) => user ? `${p.link}?client_reference_id=${user.id}&prefilled_email=${encodeURIComponent(user.email ?? '')}` : `/signup?plan=${p.id}`;
  return (
    <>
      <PageHero eyebrow="Pricing" title="Pricing" lead="Subscribe for monthly credits and higher limits, then pay per token for whatever you use beyond them." accent="purple">
        <div className="card flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:gap-6"><div><div className="font-medium">Need help choosing?</div><div className="text-[14px] text-black/55">Our team can help you find the best fit for your needs.</div></div><Link href="/contact-sales" className="btn">Contact us</Link></div>
      </PageHero>
      <Section className="!pt-4" id="plans">
        <div className="grid gap-4 md:grid-cols-3">
          {plans.map((p) => (
            <div key={p.id} className={`relative flex flex-col rounded-lg border p-7 ${'popular' in p && p.popular ? 'border-black bg-white shadow-card' : 'border-black/10 bg-white'}`}>
              {'popular' in p && p.popular && <span className="mono absolute -top-3 left-7 rounded bg-black px-2 py-1 text-[10px] text-white">Most popular</span>}
              <h3 className="text-[26px]">{p.name}</h3><p className="mt-1 text-[15px] text-black/55">{p.blurb}</p>
              <div className="mt-6 flex items-baseline gap-1"><span className="text-[56px] font-medium tracking-[-0.04em]">${p.price}</span><span className="text-black/50">/ month</span></div>
              <ul className="mt-6 flex-1 space-y-3">{p.features.map((f) => <li key={f} className="flex gap-3 text-[15px]"><Check size={18} className="mt-0.5 shrink-0 text-[#197ecf]" />{f}</li>)}</ul>
              <Link href={href(p)} className={`mt-8 ${'popular' in p && p.popular ? 'btn' : 'btn-soft'} w-full`}>Choose {p.name}</Link>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[13px] text-black/50">Checkout is handled by Stripe. Your plan is activated only after Stripe confirms payment to our server — not on redirect.</p>
      </Section>
      <Section className="!pt-4"><PricingTabs /></Section>
      <Section className="!pt-0"><h2 className="h-sec mb-8">Pricing questions</h2>
        <Faq items={[
          { q: 'How are tokens counted and billed?', a: 'Each request records prompt and completion tokens as reported by the model. Cost = tokens × the per-million price listed above, and appears in Usage within seconds.' },
          { q: 'What do plan credits cover?', a: 'Credits are applied to pay-as-you-go inference usage each calendar month. Unused credits do not roll over.' },
          { q: 'Do you offer discounts on dedicated capacity?', a: 'Reserved terms are priced lower than on-demand. Contact sales for a quote.' },
          { q: 'Can I cancel anytime?', a: 'Manage or cancel your subscription from the Stripe receipt email link, or contact support and we will help.' },
        ]} /></Section>
      <CtaBand />
    </>
  );
}
