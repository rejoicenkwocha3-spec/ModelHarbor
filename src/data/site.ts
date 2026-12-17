export const brand = {
  name: 'ModelHarbor',
  tagline: 'The open-model cloud',
  email: 'hello@modelharbor.com',
  description: 'ModelHarbor is a full-stack platform to run, tune and scale open-source AI models — serverless inference, dedicated endpoints, GPU clusters and post-training.',
};

export const plans = [
  { id: 'starter', name: 'Starter', price: 47, blurb: 'For builders shipping a first production feature.', credits: 20, link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER ?? 'https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00', features: ['$20 of monthly inference credits', '60 requests / minute', '3 API keys', 'Serverless + Batch inference', 'Community support'] },
  { id: 'growth', name: 'Growth', price: 57, blurb: 'For teams scaling traffic across several models.', credits: 35, popular: true, link: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH ?? 'https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01', features: ['$35 of monthly inference credits', '300 requests / minute', '10 API keys', 'Fine-tuning jobs (SFT + DPO)', 'Priority email support'] },
  { id: 'scale', name: 'Scale', price: 97, blurb: 'For products that need headroom and dedicated help.', credits: 75, link: process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE ?? 'https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02', features: ['$75 of monthly inference credits', '1,000 requests / minute', 'Unlimited API keys', 'GPU cluster reservations', 'Dedicated support channel'] },
] as const;
export type PlanId = (typeof plans)[number]['id'] | 'free';
export const planByAmountCents: Record<number, PlanId> = { 4700: 'starter', 5700: 'growth', 9700: 'scale' };
export const planLimits: Record<PlanId, { credits: number; rpm: number; keys: number }> = {
  free: { credits: 1, rpm: 10, keys: 1 }, starter: { credits: 20, rpm: 60, keys: 3 }, growth: { credits: 35, rpm: 300, keys: 10 }, scale: { credits: 75, rpm: 1000, keys: 999 },
};

type L = { label: string; href: string; desc?: string; badge?: string };
export const nav: { label: string; href?: string; groups?: { title?: string; items: L[] }[] }[] = [
  { label: 'Inference', groups: [{ items: [
    { label: 'Serverless Inference', href: '/serverless-inference', desc: 'High-performance inference as APIs' },
    { label: 'Batch Inference', href: '/batch-inference', desc: 'Inference for batch workloads' },
    { label: 'Provisioned Throughput', href: '/provisioned-throughput', desc: 'Token-based capacity with SLAs' },
    { label: 'Dedicated Model Inference', href: '/dedicated-model-inference', desc: 'Inference on custom hardware' },
    { label: 'Dedicated Container Inference', href: '/dedicated-container-inference', desc: 'Inference for custom models' },
    { label: 'Harbor Link', href: '/link', desc: 'Run open models in your harness' },
    { label: 'Adaptive Inference', href: '/polymorphic-inference', desc: 'Inference that gets better over time', badge: 'New' },
  ] }] },
  { label: 'Compute', groups: [
    { title: 'Accelerated Compute', items: [{ label: 'GPU Clusters', href: '/gpu-clusters', desc: 'Reliable GPU clusters at scale' }] },
    { title: 'Developer Environments', items: [{ label: 'Sandbox', href: '/sandbox', desc: 'Build development environments for AI' }] },
    { title: 'Storage', items: [{ label: 'Managed Storage', href: '/managed-storage', desc: 'Store model weights & data securely' }] },
  ] },
  { label: 'Model Shaping', groups: [{ items: [
    { label: 'Post-Training', href: '/post-training', desc: 'Define your own RL and SFT loop' },
    { label: 'Fine-Tuning', href: '/fine-tuning', desc: 'Launch managed SFT and DPO jobs' },
  ] }] },
  { label: 'Research', groups: [{ items: [
    { label: 'Research', href: '/research', desc: 'Systems research for production AI' },
    { label: 'Research blog', href: '/research-blog', desc: 'All our research publications' },
  ] }] },
  { label: 'Developers', groups: [{ items: [
    { label: 'Documentation', href: '/docs', desc: 'Technical docs for ModelHarbor' },
    { label: 'Blog', href: '/blog', desc: 'Our latest news & blog posts' },
    { label: 'Demos', href: '/demos', desc: 'Our open-source demo apps' },
    { label: 'Cookbooks', href: '/cookbooks', desc: 'Practical implementation guides' },
    { label: 'Open-source AI', href: '/switch-to-open-models', desc: 'Build better with open models' },
    { label: 'Events', href: '/events', desc: 'Explore our events calendar' },
    { label: 'Model Library', href: '/models' },
    { label: 'Playground', href: '/playground' },
    { label: 'Open-source ROI calculator', href: '/open-model-roi-calculator' },
  ] }] },
  { label: 'Customers', href: '/customers' },
  { label: 'Pricing', href: '/pricing' },
];

export const footer: { title: string; links: [string, string][] }[] = [
  { title: 'Inference', links: [['Serverless Inference', '/serverless-inference'], ['Batch Inference', '/batch-inference'], ['Provisioned Throughput', '/provisioned-throughput'], ['Dedicated Model Inference', '/dedicated-model-inference'], ['Dedicated Container Inference', '/dedicated-container-inference'], ['Harbor Link', '/link'], ['Adaptive Inference', '/polymorphic-inference'], ['Model Library', '/models']] },
  { title: 'Compute', links: [['GPU Clusters', '/gpu-clusters'], ['Sandbox', '/sandbox'], ['Managed Storage', '/managed-storage'], ['Accelerated Compute', '/accelerated-compute'], ['GB300', '/gpu/nvidia-gb300-nvl72'], ['B200', '/gpu/nvidia-hgx-b200'], ['H200', '/gpu/nvidia-h200'], ['H100', '/gpu/nvidia-h100']] },
  { title: 'Model Shaping', links: [['Post-Training', '/post-training'], ['Fine-Tuning', '/fine-tuning'], ['Voice Agents', '/solutions/voice'], ['Startup Accelerator', '/startup-accelerator']] },
  { title: 'Developers', links: [['Documentation', '/docs'], ['Playground', '/playground'], ['Cookbooks', '/cookbooks'], ['Demos', '/demos'], ['Open-source ROI calculator', '/open-model-roi-calculator'], ['Open-source AI', '/switch-to-open-models'], ['Events', '/events']] },
  { title: 'Resources', links: [['Blog', '/blog'], ['Research', '/research'], ['Research blog', '/research-blog'], ['Customers', '/customers'], ['Pricing', '/pricing'], ['Support', '/support']] },
  { title: 'Company', links: [['About us', '/about-us'], ['Careers', '/careers'], ['Press', '/press'], ['Contact sales', '/contact-sales'], ['Privacy Policy', '/privacy'], ['Terms of service', '/terms-of-service'], ['Cookie Policy', '/cookie-policy']] },
  { title: 'Account', links: [['Console', '/dashboard'], ['Log in', '/login'], ['Create account', '/signup']] },
];
