'use client';
import { useState } from 'react';
import Link from 'next/link';
import { models, modelTabs, fmt, type Category } from '@/data/models';
import { gpuHourly, storagePricing, tuningPricing, media } from '@/data/pricing';

const tabs = ['Serverless Inference', 'Batch Inference', 'Provisioned Throughput', 'Dedicated Inference', 'GPU Clusters', 'Sandbox', 'Managed Storage', 'Fine-Tuning'] as const;
const th = 'mono px-4 py-3 text-left text-black/50 font-medium';
const td = 'px-4 py-3.5 text-[15px]';

export default function PricingTabs() {
  const [tab, setTab] = useState<(typeof tabs)[number]>('Serverless Inference');
  const [cat, setCat] = useState<Category>('Chat');
  const list = models.filter((m) => m.category === cat || (cat === 'Chat' && m.category === 'Code'));
  const batch = tab === 'Batch Inference';
  return (
    <div>
      <div className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
        {tabs.map((t) => <button key={t} onClick={() => setTab(t)} className={`mono shrink-0 rounded px-4 py-3 transition ${tab === t ? 'bg-black text-white' : 'bg-black/[0.06] hover:bg-black/10'}`}>{t}</button>)}
      </div>
      <div className="mt-8">
        {(tab === 'Serverless Inference' || batch) && (
          <>
            <h3 className="text-[34px] tracking-[-0.03em]">{batch ? 'Batch Inference' : 'Serverless Inference'}</h3>
            <p className="mt-2 max-w-2xl text-black/60">{batch ? 'Batch jobs are billed at 50% of the serverless list price for every model below.' : 'Most teams start with serverless inference and move to dedicated endpoints at scale.'}</p>
            <div className="scrollbar-none mt-6 flex gap-2 overflow-x-auto">{modelTabs.filter((c) => c !== 'Code').map((c) => <button key={c} onClick={() => setCat(c)} className={`mono shrink-0 rounded px-3 py-2 ${cat === c ? 'bg-[#c8f6f9]' : 'bg-white border border-black/10 hover:bg-black/5'}`}>{c}</button>)}</div>
            <div className="card mt-4 overflow-x-auto">
              <table className="w-full min-w-[640px]">
                <thead className="border-b border-black/10"><tr><th className={th}>Model</th><th className={th}>Input / 1M</th><th className={th}>Cached / 1M</th><th className={th}>Output / 1M</th></tr></thead>
                <tbody className="divide-y divide-black/5">
                  {list.length === 0 && <tr><td className={td} colSpan={4}>No models in this category yet.</td></tr>}
                  {list.map((m) => {
                    const k = batch ? 0.5 : 1; const unit = m.category === 'Image' ? '/ image' : m.category === 'Audio' ? '/ 1M chars' : m.category === 'Video' ? 'per second' : '';
                    const perItem = m.category === 'Image';
                    return (
                      <tr key={m.slug} className="hover:bg-black/[0.02]">
                        <td className={`${td} font-medium`}><Link href={`/models/${m.slug}`} className="hover:underline">{m.name}</Link></td>
                        <td className={td}>{m.category === 'Video' ? 'Variable' : perItem ? '—' : fmt(m.input * k)}{m.category === 'Audio' ? ' ' + unit : ''}</td>
                        <td className={`${td} text-black/50`}>{m.cached ? fmt(m.cached * k) : '—'}</td>
                        <td className={td}>{m.category === 'Video' ? 'Per second' : perItem ? `${fmt(m.output * k)} ${unit}` : m.category === 'Audio' ? '—' : fmt(m.output * k)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[13px] text-black/50">Displayed prices refer to the lowest resolution/duration settings. Actual prices may vary. “Free” models are free on the serverless tier within fair-use limits.</p>
            {cat === 'Image' && <MiniTable rows={media.image} head={['Image model', 'Price']} />}
            {cat === 'Video' && <MiniTable rows={media.video} head={['Video model', 'Price']} />}
          </>
        )}
        {tab === 'Provisioned Throughput' && <Info title="Provisioned Throughput" body="Reserve token throughput for a model with committed pricing and availability targets set in your order form. Pricing depends on model, throughput and term." />}
        {tab === 'Dedicated Inference' && <><Info title="Dedicated Inference" body="Single-tenant endpoints billed per GPU-hour while running. Autoscaling bounds and scale-to-zero are available." /><GpuTable /></>}
        {tab === 'GPU Clusters' && <><Info title="GPU Clusters" body="Instant clusters by the hour, reserved clusters on multi-month terms, and preemptible capacity at a lower rate." /><GpuTable /></>}
        {tab === 'Sandbox' && <Info title="Sandbox" body="Per-second compute and memory billing for isolated development environments. Available to approved accounts — contact sales." />}
        {tab === 'Managed Storage' && <><Info title="Managed Storage" body="Object storage for datasets, checkpoints and weights, with free egress inside the platform." /><MiniTable rows={storagePricing as unknown as string[][]} head={['Item', 'Price']} /></>}
        {tab === 'Fine-Tuning' && (
          <>
            <Info title="Fine-Tuning" body="Managed SFT and DPO jobs. Price is per 1M training tokens processed (tokens in dataset × epochs)." />
            <div className="card mt-6 overflow-x-auto"><table className="w-full min-w-[480px]"><thead className="border-b border-black/10"><tr><th className={th}>Model size</th><th className={th}>SFT / 1M tokens</th><th className={th}>DPO / 1M tokens</th></tr></thead>
              <tbody className="divide-y divide-black/5">{tuningPricing.map((r) => <tr key={r.size}><td className={`${td} font-medium`}>{r.size}</td><td className={td}>{typeof r.sft === 'number' ? fmt(r.sft) : r.sft}</td><td className={td}>{typeof r.dpo === 'number' ? fmt(r.dpo) : r.dpo}</td></tr>)}</tbody></table></div>
          </>
        )}
      </div>
    </div>
  );
}
const Info = ({ title, body }: { title: string; body: string }) => <div><h3 className="text-[34px] tracking-[-0.03em]">{title}</h3><p className="mt-2 max-w-2xl text-black/60">{body}</p></div>;
function GpuTable() {
  return (
    <div className="card mt-6 overflow-x-auto"><table className="w-full min-w-[560px]"><thead className="border-b border-black/10"><tr><th className={th}>GPU</th><th className={th}>On-demand / GPU-hr</th><th className={th}>Reserved / GPU-hr</th><th className={th}>Preemptible / GPU-hr</th></tr></thead>
      <tbody className="divide-y divide-black/5">{gpuHourly.map((g) => <tr key={g.gpu}><td className={`${td} font-medium`}>{g.gpu}</td><td className={td}>${g.ondemand.toFixed(2)}</td><td className={td}>${g.reserved.toFixed(2)}</td><td className={td}>${g.preempt.toFixed(2)}</td></tr>)}</tbody></table>
      <p className="border-t border-black/10 p-4 text-[13px] text-black/50">Indicative list prices. <Link href="/contact-sales" className="underline">Contact sales</Link> for volume and term quotes.</p></div>
  );
}
function MiniTable({ rows, head }: { rows: string[][]; head: string[] }) {
  return <div className="card mt-6 overflow-x-auto"><table className="w-full"><thead className="border-b border-black/10"><tr>{head.map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead><tbody className="divide-y divide-black/5">{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={`${td} ${i === 0 ? 'font-medium' : ''}`}>{c}</td>)}</tr>)}</tbody></table></div>;
}
