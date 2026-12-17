import Link from 'next/link';
import { PageHero, Section } from '@/components/ui';
import { jobs } from '@/data/content';
export const metadata = { title: 'Careers' };
export default function Page() { return (<><PageHero eyebrow="Company" title="Build the open-model cloud with us" lead="We are a small, remote-first team working on inference, GPU infrastructure and developer experience." accent="peach" /><Section className="!pt-4"><div className="divide-y divide-black/10 border-y border-black/10">{jobs.map((j) => <Link key={j.title} href={`/contact-sales?topic=Careers&role=${encodeURIComponent(j.title)}`} className="flex flex-wrap items-center justify-between gap-3 py-6 transition hover:bg-black/[0.02]"><span className="text-[22px] font-medium">{j.title}</span><span className="flex gap-2"><span className="tag">{j.team}</span><span className="tag">{j.loc}</span></span></Link>)}</div></Section></>); }
