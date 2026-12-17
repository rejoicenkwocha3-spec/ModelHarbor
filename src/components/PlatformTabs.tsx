'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Cloud, Layers, Gauge, Server, Package, Cpu, Terminal, Database, GraduationCap } from 'lucide-react';

const tabs = [
  { id: 'Inference', items: [
    { icon: Cloud, t: 'Serverless Inference', d: 'The fastest way to run open-source models on demand. Powered by cutting-edge inference research. No infrastructure to manage, no long-term commitments.', href: '/serverless-inference' },
    { icon: Layers, t: 'Batch Inference', d: 'Cost-effectively process massive workloads asynchronously. Run any serverless model over a file of requests and collect the results when the job finishes.', href: '/batch-inference' },
    { icon: Gauge, t: 'Provisioned Throughput', d: 'Committed inference capacity with token-based pricing, reserved throughput and availability targets. Drop-in API compatibility for production workloads.', href: '/provisioned-throughput' },
    { icon: Server, t: 'Dedicated Model Inference', d: 'Deploy models on dedicated infrastructure. Purpose-built for teams who need speed, control and the best economics at scale.', href: '/dedicated-model-inference' },
    { icon: Package, t: 'Dedicated Container Inference', d: 'GPU infrastructure purpose-built for generative media workloads. Deploy video, audio and image models in your own container.', href: '/dedicated-container-inference' },
  ], code: { title: 'Run inference', lang: 'Python', body: `from openai import OpenAI\n\nclient = OpenAI(base_url="https://YOUR-DOMAIN/api/v1",\n                api_key="mh_live_...")\n\nresponse = client.chat.completions.create(\n    model="glm-5-3",\n    messages=[\n        {\n            "role": "user",\n            "content": "What are some fun things to do in New York?"\n        }\n    ]\n)\nprint(response.choices[0].message.content)` } },
  { id: 'Compute', items: [
    { icon: Cpu, t: 'Accelerated Compute', d: 'Scale from self-serve instant clusters to thousands of GPUs, all optimized for better performance with the ModelHarbor Kernel Collection.', href: '/accelerated-compute' },
    { icon: Terminal, t: 'Sandbox', d: 'Use fast, secure code sandboxes at scale to set up full-scale development environments for AI apps and agents.', href: '/sandbox' },
    { icon: Database, t: 'Managed Storage', d: 'High-performance managed storage for AI-native workloads. Object storage optimized for datasets and weights, with zero egress fees inside the platform.', href: '/managed-storage' },
  ], code: { title: 'Run code in a sandbox', lang: 'TypeScript', body: `const sandbox = await harbor.sandboxes.create({\n  template: "node",\n})\nawait sandbox.run("npm install && npm run build")\nconst previewUrl = sandbox.previewUrl(3000)\nawait sandbox.hibernate()\n// Snapshot saved — resume anytime` } },
  { id: 'Model shaping', items: [
    { icon: GraduationCap, t: 'Post-Training', d: 'Turn open models like Qwen, GLM and Kimi into custom models you own, with RL or SFT. You write the training loop; ModelHarbor runs the hard infrastructure.', href: '/post-training' },
    { icon: Layers, t: 'Fine-Tuning', d: 'Launch managed SFT and DPO jobs from the console with dataset validation and run tracking.', href: '/fine-tuning' },
  ], code: { title: 'Training loop', lang: 'Python', body: `for step in range(steps):\n    rollouts = policy.sample(prompts)\n    rewards = [reward_fn(r) for r in rollouts]\n    policy.update(rollouts, rewards)\n    if step % 100 == 0:\n        harbor.checkpoint(policy)` } },
];

export default function PlatformTabs() {
  const [tab, setTab] = useState(0);
  const [item, setItem] = useState(0);
  const t = tabs[tab];
  return (
    <div>
      <div className="grid grid-cols-3 gap-2 md:gap-4">
        {tabs.map((x, i) => (
          <button key={x.id} onClick={() => { setTab(i); setItem(0); }} className={`h-[72px] rounded-md border text-[17px] font-medium tracking-[-0.02em] transition md:h-[100px] md:text-[30px] ${tab === i ? 'border-[#c8f6f9] bg-[#c8f6f9]' : 'border-black/5 bg-white hover:bg-black/[0.03]'}`}>{x.id}</button>
        ))}
      </div>
      <div className="mt-3 grid gap-6 rounded-lg border border-black/5 bg-gradient-to-b from-white to-[#f4f9ff] p-4 md:mt-4 md:grid-cols-[1fr_1.15fr] md:p-6">
        <div className="py-2 md:py-6 md:pl-4">
          {t.items.map((it, i) => (
            <div key={it.t} className={`border-b border-black/10 last:border-0 ${i === item ? 'pb-6' : ''}`}>
              <button onClick={() => setItem(i)} className="flex w-full items-center gap-4 py-5 text-left">
                <span className={`flex size-14 items-center justify-center rounded-md ${i === item ? 'bg-[#c8f6f9]' : 'bg-black/[0.06]'}`}><it.icon size={24} strokeWidth={1.6} /></span>
                <span className="text-[24px] font-medium tracking-[-0.02em] md:text-[30px]">{it.t}</span>
              </button>
              {i === item && <div className="fadeup"><p className="max-w-lg text-[18px] leading-relaxed text-black/65">{it.d}</p><Link href={it.href} className="btn mt-5">Learn more</Link></div>}
            </div>
          ))}
        </div>
        <div className="relative overflow-hidden rounded-lg" style={{ background: 'linear-gradient(135deg,#9fd0dc 0%,#c8f6f9 45%,#f7b0df 100%)' }}>
          <div className="absolute -right-10 -top-10 size-72 rotate-45 bg-[#4aa3be]/50" /><div className="absolute right-10 top-0 h-40 w-24 -skew-x-12 bg-[#f7b0df]/80" />
          <div className="relative flex h-full min-h-[360px] items-center p-5 md:p-10">
            <div className="w-full overflow-hidden rounded-lg bg-[#161616] text-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3"><span className="mono text-white/80">↑ {t.code.title}</span><span className="mono rounded bg-white/10 px-2 py-0.5 text-[10px]">{t.code.lang}</span></div>
              <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-[1.7] text-[#e6e6e6]"><code>{t.code.body.split('\n').map((l, i) => <div key={i}><span className="mr-4 inline-block w-5 select-none text-right text-white/25">{String(i + 1).padStart(2, '0')}</span>{l}</div>)}</code></pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
