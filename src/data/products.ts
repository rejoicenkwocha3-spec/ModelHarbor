export interface Product {
  slug: string; title: string; eyebrow: string; lead: string; accent: 'cyan' | 'purple' | 'pink' | 'peach' | 'blue';
  cta?: { label: string; href: string };
  stats?: { k: string; v: string }[];
  features: { title: string; body: string }[];
  steps?: { title: string; body: string }[];
  code?: { lang: string; title: string; body: string };
  specs?: [string, string][];
  faq: { q: string; a: string }[];
  related: string[];
}

const chat = (model = 'glm-5-3') => `from openai import OpenAI

client = OpenAI(
    base_url="https://YOUR-DOMAIN/api/v1",
    api_key="mh_live_...",
)

resp = client.chat.completions.create(
    model="${model}",
    messages=[{"role": "user", "content": "Summarize our Q3 incident reports."}],
)
print(resp.choices[0].message.content)`;

export const products: Product[] = [
  { slug: 'serverless-inference', title: 'Serverless Inference', eyebrow: 'Inference', accent: 'cyan',
    lead: 'The fastest way to run open-source models on demand. No infrastructure to manage, no long-term commitments, and an OpenAI-compatible API your code already understands.',
    cta: { label: 'Browse models', href: '/models' },
    stats: [{ k: 'API', v: 'OpenAI-compatible' }, { k: 'Billing', v: 'Per token, pay as you go' }, { k: 'Models', v: '30+ open models' }],
    features: [
      { title: 'Drop-in compatible', body: 'Point any OpenAI SDK, LangChain or Vercel AI SDK client at ModelHarbor by changing a base URL and key. Streaming, tool calling and JSON mode are supported.' },
      { title: 'Pay only for tokens', body: 'Prompt and completion tokens are metered per request and shown in your usage dashboard, with cached-input pricing on supported models.' },
      { title: 'A catalog that keeps moving', body: 'New open-weight releases land in the library quickly so you can compare them against your current model in the Playground the same day.' },
      { title: 'Scales with your traffic', body: 'Start on shared capacity, then graduate to provisioned throughput or dedicated endpoints when your workload is steady and latency-critical.' },
    ],
    steps: [{ title: 'Create an API key', body: 'Generate a key in the console. Keys are shown once and stored as one-way hashes.' }, { title: 'Pick a model', body: 'Compare price and capability in the model library, or test in the Playground.' }, { title: 'Call the API', body: 'Send requests to /api/v1/chat/completions and watch usage update in real time.' }],
    code: { lang: 'python', title: 'Run inference', body: chat() },
    faq: [{ q: 'Is the API compatible with the OpenAI SDK?', a: 'Yes. The chat completions endpoint follows the OpenAI request and response shape, including streaming server-sent events.' }, { q: 'How am I billed?', a: 'Each request records prompt and completion tokens. Cost is computed from the per-million-token prices on the pricing page and deducted from your plan credits.' }, { q: 'What happens when I hit my credit limit?', a: 'Requests return a 402 error with a clear message until credits renew or you upgrade.' }],
    related: ['batch-inference', 'provisioned-throughput', 'dedicated-model-inference'] },
  { slug: 'batch-inference', title: 'Batch Inference', eyebrow: 'Inference', accent: 'cyan',
    lead: 'Cost-effectively process large workloads asynchronously. Upload a JSONL file of requests, let the job run in the background, and download results when it finishes.',
    cta: { label: 'See batch pricing', href: '/pricing' },
    stats: [{ k: 'Input', v: 'JSONL files' }, { k: 'Mode', v: 'Asynchronous' }, { k: 'Price', v: 'Discounted per-token rate' }],
    features: [
      { title: 'Built for volume', body: 'Classification, enrichment, evaluation and synthetic data generation do not need answers in milliseconds. Batch trades latency for price.' },
      { title: 'Any serverless model', body: 'Run the same models you use interactively, with the same request format, against a file of inputs.' },
      { title: 'Track every job', body: 'Each batch has a status, request counts and an error report so failures are easy to find and retry.' },
      { title: 'Files in, files out', body: 'Inputs and outputs live in managed storage tied to your account and protected by row-level security.' },
    ],
    steps: [{ title: 'Prepare a JSONL file', body: 'One request per line, each with a custom_id and a body.' }, { title: 'Create the batch', body: 'Submit from the console. The job is queued and tracked.' }, { title: 'Collect results', body: 'Download an output file keyed by custom_id.' }],
    code: { lang: 'json', title: 'requests.jsonl', body: `{"custom_id":"r1","body":{"model":"qwen3-8-flash","messages":[{"role":"user","content":"Label: 'Great battery life'"}]}}
{"custom_id":"r2","body":{"model":"qwen3-8-flash","messages":[{"role":"user","content":"Label: 'Screen cracked in a week'"}]}}` },
    faq: [{ q: 'How long do batches take?', a: 'Batches are processed in the background as capacity allows. Use serverless inference when you need an immediate answer.' }, { q: 'Is there a file size limit?', a: 'Uploads are limited by your plan and by Storage limits configured for the project.' }],
    related: ['serverless-inference', 'managed-storage', 'fine-tuning'] },
  { slug: 'provisioned-throughput', title: 'Provisioned Throughput', eyebrow: 'Inference', accent: 'blue',
    lead: 'Committed inference capacity with token-based pricing and reserved throughput. Predictable latency for production workloads, with no GPUs for you to operate.',
    cta: { label: 'Contact sales', href: '/contact-sales' },
    stats: [{ k: 'Capacity', v: 'Reserved tokens / second' }, { k: 'API', v: 'Same as serverless' }, { k: 'Terms', v: 'Committed' }],
    features: [
      { title: 'Reserved capacity', body: 'Reserve a throughput level for a model so your traffic is not competing with other tenants at peak.' },
      { title: 'Same API surface', body: 'Switch between serverless and provisioned by changing the model route, not your integration.' },
      { title: 'Service-level targets', body: 'Availability targets are written into your order form so reliability expectations are explicit.' },
      { title: 'Right-sized pricing', body: 'Token-based pricing keeps costs tied to usage while capacity stays guaranteed.' },
    ],
    faq: [{ q: 'When should I choose provisioned throughput?', a: 'When traffic is steady enough to commit and tail latency matters more than the lowest possible unit price.' }, { q: 'Can I mix it with serverless?', a: 'Yes. Many teams run baseline traffic on provisioned capacity and burst to serverless.' }],
    related: ['serverless-inference', 'dedicated-model-inference', 'contact-sales'] },
  { slug: 'dedicated-model-inference', title: 'Dedicated Model Inference', eyebrow: 'Inference', accent: 'purple',
    lead: 'Deploy models on dedicated infrastructure. Purpose-built for teams who need speed, control and predictable economics at scale.',
    cta: { label: 'Talk to an engineer', href: '/contact-sales' },
    stats: [{ k: 'Hardware', v: 'H100 · H200 · B200' }, { k: 'Isolation', v: 'Single tenant' }, { k: 'Billing', v: 'Per GPU-hour' }],
    features: [
      { title: 'Your own endpoint', body: 'A private endpoint with its own autoscaling bounds, keys and observability.' },
      { title: 'Custom and fine-tuned models', body: 'Serve open models, your fine-tunes or merged adapters on hardware you choose.' },
      { title: 'Performance tuning', body: 'Batching, quantization and speculative decoding are configured with you for your traffic shape.' },
      { title: 'Cost control', body: 'Per-hour pricing with scale-to-zero options for spiky workloads.' },
    ],
    faq: [{ q: 'Which GPUs are available?', a: 'H100, H200, B200 and newer generations. See the GPU pages for specifications.' }, { q: 'Can I bring my own weights?', a: 'Yes. Upload weights to Managed Storage and request a deployment.' }],
    related: ['dedicated-container-inference', 'gpu-clusters', 'fine-tuning'] },
  { slug: 'dedicated-container-inference', title: 'Dedicated Container Inference', eyebrow: 'Inference', accent: 'pink',
    lead: 'GPU infrastructure purpose-built for generative media and custom models. Bring a container, expose a port, and let ModelHarbor handle scheduling and scaling.',
    cta: { label: 'Contact sales', href: '/contact-sales' },
    features: [
      { title: 'Bring your own container', body: 'Package video, audio, image or bespoke models with any runtime and serve them behind a managed endpoint.' },
      { title: 'Queue-aware autoscaling', body: 'Scale replicas on queue depth, not just CPU, so long-running generations are not dropped.' },
      { title: 'Observability built in', body: 'Per-replica logs, request traces and GPU utilisation in one place.' },
      { title: 'Private networking', body: 'Keep traffic off the public internet with private endpoints for sensitive workloads.' },
    ],
    faq: [{ q: 'What does a container need?', a: 'An HTTP server on a configurable port with a health route. Example templates are in the cookbooks.' }],
    related: ['dedicated-model-inference', 'sandbox', 'managed-storage'] },
  { slug: 'link', title: 'Harbor Link', eyebrow: 'Inference', accent: 'purple',
    lead: 'Run frontier-quality open models inside the coding agents and tools you already use. One endpoint, one key, your existing workflow.',
    cta: { label: 'Browse models', href: '/models' },
    features: [
      { title: 'Works with your harness', body: 'Any tool that lets you set a base URL and key can use ModelHarbor models: IDE agents, CLI assistants and chat front-ends.' },
      { title: 'Switch models in seconds', body: 'Try a new open model on real tasks without changing tooling.' },
      { title: 'Transparent usage', body: 'See tokens and spend per key so each tool or teammate is accountable.' },
    ],
    code: { lang: 'bash', title: 'Configure a tool', body: `export OPENAI_BASE_URL="https://YOUR-DOMAIN/api/v1"\nexport OPENAI_API_KEY="mh_live_..."\n# then launch your tool as usual` },
    faq: [{ q: 'Is it only for coding tools?', a: 'No. Anything that speaks the OpenAI chat completions protocol can use it.' }],
    related: ['serverless-inference', 'models', 'switch-to-open-models'] },
  { slug: 'polymorphic-inference', title: 'Adaptive Inference', eyebrow: 'New · Inference', accent: 'cyan',
    lead: 'Inference that adapts to your models, traffic and hardware instead of staying frozen at deploy time. Routing and serving configurations are tuned continuously from observed workloads.',
    cta: { label: 'Read the announcement', href: '/blog/adaptive-inference' },
    features: [
      { title: 'Traffic-aware', body: 'Serving parameters respond to prompt lengths, concurrency and cache hit rates rather than a one-size-fits-all default.' },
      { title: 'Hardware-aware', body: 'Placement decisions consider the accelerator generation available for each model.' },
      { title: 'Measured, not assumed', body: 'Every change is evaluated against quality and latency guardrails before it ships to your traffic.' },
    ],
    faq: [{ q: 'Do I need to change my code?', a: 'No. Adaptive serving works behind the same API.' }],
    related: ['serverless-inference', 'research', 'provisioned-throughput'] },
  { slug: 'gpu-clusters', title: 'GPU Clusters', eyebrow: 'Compute', accent: 'purple',
    lead: 'Reliable GPU clusters at scale. From self-serve instant clusters to thousands of GPUs, with fast interconnect and storage tuned for training and inference.',
    cta: { label: 'Request a cluster', href: '/dashboard/clusters' },
    stats: [{ k: 'Generations', v: 'H100 → GB300' }, { k: 'Fabric', v: 'InfiniBand / RoCE' }, { k: 'Terms', v: 'Hourly to reserved' }],
    features: [
      { title: 'Instant clusters', body: 'Spin up multi-node clusters for experiments and short training runs.' },
      { title: 'Reserved capacity', body: 'Commit for months to lock in price and availability for large runs.' },
      { title: 'Preemptible option', body: 'Run fault-tolerant jobs on spare capacity at a lower rate.' },
      { title: 'Kernel-tuned', body: 'Clusters ship with our optimized kernel collection preinstalled.' },
    ],
    steps: [{ title: 'Describe your run', body: 'Pick GPU type, count and duration in the console.' }, { title: 'We confirm capacity', body: 'Requests are reviewed and you get a quote.' }, { title: 'Launch', body: 'Receive SSH and scheduler access.' }],
    faq: [{ q: 'Can I request a cluster from the console?', a: 'Yes. Requests are stored against your account and reviewed by the team.' }],
    related: ['accelerated-compute', 'managed-storage', 'post-training'] },
  { slug: 'sandbox', title: 'Sandbox', eyebrow: 'Compute', accent: 'cyan',
    lead: 'Fast, secure code sandboxes at scale for setting up full development environments for AI apps and agents.',
    cta: { label: 'Contact sales', href: '/contact-sales' },
    features: [
      { title: 'Snapshot and resume', body: 'Hibernate a sandbox and resume exactly where it left off.' },
      { title: 'Isolated by default', body: 'Each sandbox runs in its own microVM with scoped network access.' },
      { title: 'Programmable', body: 'Create, run commands in and tear down environments from an SDK.' },
    ],
    code: { lang: 'ts', title: 'Run code in a sandbox', body: `const sandbox = await harbor.sandboxes.create({ template: "node" })\nawait sandbox.run("npm install && npm run build")\nconst url = sandbox.previewUrl(3000)\nawait sandbox.hibernate()` },
    faq: [{ q: 'Is Sandbox generally available?', a: 'Sandbox is available to approved accounts. Contact sales for access.' }],
    related: ['dedicated-container-inference', 'gpu-clusters', 'managed-storage'] },
  { slug: 'managed-storage', title: 'Managed Storage', eyebrow: 'Compute', accent: 'blue',
    lead: 'High-performance managed storage for AI-native workloads. Object storage for datasets and weights, with zero egress fees inside the platform.',
    cta: { label: 'Open Storage', href: '/dashboard/storage' },
    features: [
      { title: 'Datasets and weights', body: 'Keep training data, adapters and model checkpoints in one governed place.' },
      { title: 'Private by default', body: 'Every object is scoped to its owner with row-level security policies.' },
      { title: 'Close to compute', body: 'Training, batch and fine-tuning jobs read directly from your storage.' },
    ],
    faq: [{ q: 'What can I upload?', a: 'JSONL datasets, model files and other artifacts up to the size limit set for your plan.' }],
    related: ['fine-tuning', 'batch-inference', 'gpu-clusters'] },
  { slug: 'accelerated-compute', title: 'Accelerated Compute', eyebrow: 'Compute', accent: 'purple',
    lead: 'Scale from self-serve instant clusters to thousands of GPUs, all optimized for better performance with the ModelHarbor Kernel Collection.',
    cta: { label: 'See GPU clusters', href: '/gpu-clusters' },
    features: [
      { title: 'Latest NVIDIA hardware', body: 'Blackwell and Hopper generation systems with rack-scale options.' },
      { title: 'Optimized software stack', body: 'Tuned kernels and communication libraries ship in the image.' },
      { title: 'Operated for you', body: 'Burn-in testing, monitoring and replacement are handled by our team.' },
    ],
    faq: [{ q: 'How do I choose a GPU?', a: 'Use the GPU pages to compare memory, bandwidth and typical workloads.' }],
    related: ['gpu-clusters', 'post-training', 'dedicated-model-inference'] },
  { slug: 'post-training', title: 'Post-Training', eyebrow: 'Model Shaping', accent: 'pink',
    lead: 'Turn open models like Qwen, GLM and Kimi into custom models you own, with RL or SFT. You write the training loop; ModelHarbor runs the hard infrastructure.',
    cta: { label: 'Contact sales', href: '/contact-sales' },
    features: [
      { title: 'Bring your loop', body: 'Define rewards, rollouts and optimizers in Python and run them on managed GPUs.' },
      { title: 'RL and SFT', body: 'Combine supervised warm-starts with reinforcement learning on your own tasks.' },
      { title: 'Own the result', body: 'Export weights and deploy anywhere, including dedicated endpoints.' },
    ],
    code: { lang: 'python', title: 'Training loop sketch', body: `for step in range(steps):\n    batch = sampler.sample(policy, prompts)\n    rewards = [reward_fn(x) for x in batch]\n    policy.update(batch, rewards)\n    if step % 100 == 0:\n        harbor.checkpoint(policy, tag=f"step-{step}")` },
    faq: [{ q: 'How is this different from fine-tuning?', a: 'Fine-tuning is a managed, configuration-driven job. Post-training gives you a programmable loop.' }],
    related: ['fine-tuning', 'gpu-clusters', 'managed-storage'] },
  { slug: 'fine-tuning', title: 'Fine-Tuning', eyebrow: 'Model Shaping', accent: 'peach',
    lead: 'Launch managed SFT and DPO jobs on top open-source models. Upload a dataset, choose a base model and hyperparameters, and track the run from the console.',
    cta: { label: 'Start a job', href: '/dashboard/fine-tuning' },
    features: [
      { title: 'Managed SFT and DPO', body: 'Supervised and preference-based tuning with validated datasets.' },
      { title: 'Dataset checks', body: 'Format errors are caught before you spend any compute.' },
      { title: 'Track every run', body: 'Status, hyperparameters and outputs are recorded against your account.' },
      { title: 'Deploy the result', body: 'Serve tuned models on dedicated endpoints.' },
    ],
    steps: [{ title: 'Upload data', body: 'JSONL in chat format.' }, { title: 'Configure', body: 'Base model, method, epochs, learning rate.' }, { title: 'Track', body: 'Follow status in the console.' }],
    faq: [{ q: 'Which base models are supported?', a: 'The console lists the models currently enabled for tuning.' }],
    related: ['post-training', 'managed-storage', 'dedicated-model-inference'] },
  { slug: 'solutions/voice', title: 'Voice Agents', eyebrow: 'Solutions', accent: 'pink',
    lead: 'Build real-time voice agents on open models: speech recognition, reasoning and speech synthesis behind a single account.',
    cta: { label: 'Try the playground', href: '/playground' },
    features: [
      { title: 'Low-latency loop', body: 'Stream audio in, stream audio out, and keep turn-taking natural.' },
      { title: 'Open speech models', body: 'Pick text-to-speech and transcription models by price and quality.' },
      { title: 'Tool calling', body: 'Let agents book, look up and update records mid-conversation.' },
    ],
    faq: [{ q: 'Can I use my own voice model?', a: 'Yes, via dedicated container inference.' }],
    related: ['serverless-inference', 'dedicated-container-inference', 'models'] },
  { slug: 'startup-accelerator', title: 'Startup Accelerator', eyebrow: 'Programs', accent: 'cyan',
    lead: 'Credits, engineering support and introductions for early-stage teams building on open models.',
    cta: { label: 'Apply via Contact', href: '/contact-sales' },
    features: [
      { title: 'Platform credits', body: 'Offset your first months of inference and fine-tuning.' },
      { title: 'Architecture reviews', body: 'Work with our engineers on model choice, latency and cost.' },
      { title: 'Community', body: 'Join founders building AI-native products.' },
    ],
    faq: [{ q: 'Who is eligible?', a: 'Seed-stage and earlier companies building AI products. Tell us about yours in the contact form.' }],
    related: ['pricing', 'support', 'models'] },
  { slug: 'switch-to-open-models', title: 'Open-source AI', eyebrow: 'Developers', accent: 'blue',
    lead: 'Build better with open models. Control your costs, avoid lock-in and tune models to your data.',
    cta: { label: 'Estimate your savings', href: '/open-model-roi-calculator' },
    features: [
      { title: 'Control', body: 'Pin versions, fine-tune on your data and move between hosts freely.' },
      { title: 'Cost', body: 'Open models often deliver comparable quality at a fraction of per-token cost.' },
      { title: 'Portability', body: 'OpenAI-compatible APIs mean switching is a configuration change.' },
    ],
    faq: [{ q: 'How hard is migrating?', a: 'For most apps, changing the base URL, key and model name.' }],
    related: ['open-model-roi-calculator', 'serverless-inference', 'link'] },
];
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const gpus = [
  { slug: 'nvidia-gb300-nvl72', name: 'NVIDIA GB300 NVL72', short: 'GB300', memory: '20 TB+ rack-scale HBM3e', use: 'Frontier training and very large reasoning-model serving', gen: 'Blackwell Ultra' },
  { slug: 'nvidia-gb200-nvl72', name: 'NVIDIA GB200 NVL72', short: 'GB200', memory: '13.5 TB rack-scale HBM3e', use: 'Large-scale training and high-throughput inference', gen: 'Blackwell' },
  { slug: 'nvidia-hgx-b300', name: 'NVIDIA HGX B300', short: 'B300', memory: '2.3 TB HBM3e per 8-GPU node', use: 'Training and serving with large memory footprints', gen: 'Blackwell Ultra' },
  { slug: 'nvidia-hgx-b200', name: 'NVIDIA HGX B200', short: 'B200', memory: '1.4 TB HBM3e per 8-GPU node', use: 'General-purpose training, fine-tuning and inference', gen: 'Blackwell' },
  { slug: 'nvidia-h200', name: 'NVIDIA H200', short: 'H200', memory: '141 GB HBM3e per GPU', use: 'Memory-bound inference and mid-size training', gen: 'Hopper' },
  { slug: 'nvidia-h100', name: 'NVIDIA H100', short: 'H100', memory: '80 GB HBM3 per GPU', use: 'Cost-efficient training, fine-tuning and inference', gen: 'Hopper' },
];
