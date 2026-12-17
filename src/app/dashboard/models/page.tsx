import Link from 'next/link';
import { PageTitle, Panel } from '@/components/dash';
import { models, fmt } from '@/data/models';
export const metadata = { title: 'Models' };
export default function Page() {
  return (<><PageTitle title="Models" sub="Every model callable from your API keys." /><Panel><div className="overflow-x-auto"><table className="w-full min-w-[640px] text-[14.5px]"><thead className="mono text-left text-black/45"><tr><th className="pb-3">Model</th><th>Category</th><th>Provider</th><th className="text-right">Input / 1M</th><th className="text-right">Output / 1M</th><th /></tr></thead>
    <tbody className="divide-y divide-black/5">{models.map((m) => <tr key={m.slug}><td className="py-3 font-medium"><Link className="hover:underline" href={`/models/${m.slug}`}>{m.name}</Link><div className="font-mono text-[11px] font-normal text-black/40">{m.slug}</div></td><td>{m.category}</td><td>{m.provider}</td><td className="text-right">{m.category === 'Image' || m.category === 'Video' ? '—' : fmt(m.input)}</td><td className="text-right">{m.category === 'Video' ? 'Per second' : fmt(m.output)}</td><td className="text-right">{['Chat', 'Vision', 'Code'].includes(m.category) && <Link href={`/dashboard/playground?model=${m.slug}`} className="btn-soft !h-8">Try</Link>}</td></tr>)}</tbody></table></div></Panel></>);
}
