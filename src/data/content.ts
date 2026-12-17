export interface Post { slug: string; title: string; tag: string; excerpt: string; date: string; authors: string; kind: 'blog' | 'research'; body: string[]; points?: string[] }

export const posts: Post[] = [
  { slug: 'adaptive-inference', kind: 'blog', tag: 'Announcement', title: 'From static to adaptive inference: a new era for production open-model serving', date: '2026-12-10', authors: 'ModelHarbor Team',
    excerpt: 'Models, traffic and chips are constantly changing. Adaptive inference adapts serving to each of them.',
    body: ['Most inference stacks are configured once and left alone. Batch sizes, parallelism and caching are chosen at deploy time against a benchmark that rarely resembles real traffic. Weeks later the model changes, the prompt mix shifts and a new accelerator generation appears, and the original configuration quietly stops being the right one.', 'Adaptive inference treats serving configuration as something that is observed and revised. We measure prompt lengths, concurrency and cache behaviour per model route, and evaluate candidate configurations against explicit quality and latency guardrails before any of them see production traffic.', 'The result is a serving layer that keeps up with your workload without asking you to retune it. Nothing changes in your integration: the API, the keys and the usage dashboard stay exactly as they were.'],
    points: ['Serving settings follow observed traffic, not a one-time benchmark', 'Every change is checked against guardrails first', 'No API changes required'] },
  { slug: 'preemptible-compute', kind: 'blog', tag: 'GPU Clusters', title: 'Introducing preemptible compute: the same GPUs at a lower price', date: '2026-12-03', authors: 'ModelHarbor Team',
    excerpt: 'GPU clusters now support preemptible capacity for fault-tolerant training and evaluation jobs.',
    body: ['Not every job needs guaranteed capacity. Hyperparameter sweeps, evaluation runs and checkpoint-friendly training can tolerate interruption, and they are often the biggest consumers of GPU hours.', 'Preemptible clusters use spare capacity at a reduced rate. If the capacity is reclaimed, your job receives a signal ahead of time so it can write a checkpoint and exit cleanly.', 'We recommend pairing preemptible capacity with frequent checkpoints written to Managed Storage so restarts cost minutes, not hours.'],
    points: ['Lower hourly rate', 'Advance signal before reclaim', 'Best for checkpointed workloads'] },
  { slug: 'harbor-link-launch', kind: 'blog', tag: 'Inference', title: 'Harbor Link: frontier-quality open models in the harness you already use', date: '2026-11-24', authors: 'ModelHarbor Team',
    excerpt: 'Use open models from your IDE agent or CLI assistant by changing a base URL and key.',
    body: ['Engineers have strong preferences about their tools. Asking a team to abandon a coding agent in order to try a different model is a non-starter.', 'Harbor Link exposes the model library behind a single OpenAI-compatible endpoint, so any tool that lets you set a base URL can use it. You keep the workflow and change the model.', 'Usage is metered per API key, so you can see which tool or teammate is generating spend.'],
    points: ['One endpoint, many models', 'Per-key metering', 'No tooling changes'] },
  { slug: 'choosing-an-open-model', kind: 'blog', tag: 'Guides', title: 'How to choose an open model for your workload', date: '2026-11-12', authors: 'ModelHarbor Team',
    excerpt: 'A practical framework: define the task, set a budget, and compare on your own data.',
    body: ['Leaderboards are a poor proxy for your product. Start with the task: classification, extraction, drafting, agentic tool use and long-context retrieval each stress models differently.', 'Next, set constraints. A latency budget and a cost per thousand requests narrow the field faster than any benchmark. Then run a small, representative evaluation set against two or three candidates in the Playground.', 'Finally, plan for change. Pin the model version in config, log outputs, and re-run your evaluation set when new releases arrive.'],
    points: ['Define the task first', 'Constrain by latency and cost', 'Evaluate on your own data'] },
  { slug: 'moving-from-closed-apis', kind: 'blog', tag: 'Guides', title: 'Moving from a closed API to open models in an afternoon', date: '2026-10-29', authors: 'ModelHarbor Team',
    excerpt: 'A step-by-step migration checklist for teams using OpenAI-style APIs.',
    body: ['Because the chat completions protocol is a de facto standard, most migrations are mechanical: swap the base URL, the key and the model string.', 'The risky parts are behavioural. Prompts tuned for one model can underperform on another, tool-calling formats differ at the edges, and token counts change the economics. Build a regression set of real prompts before you flip traffic.', 'Roll out gradually: shadow traffic first, then a small percentage, then everything. Keep the old provider configured as a fallback for one release cycle.'],
    points: ['Swap base URL, key, model', 'Build a prompt regression set', 'Shadow, then ramp'] },
  { slug: 'fine-tuning-datasets', kind: 'blog', tag: 'Model Shaping', title: 'Preparing a fine-tuning dataset that actually helps', date: '2026-10-15', authors: 'ModelHarbor Team',
    excerpt: 'Quality beats quantity. Here is how to curate, format and validate training examples.',
    body: ['A few hundred excellent examples usually beat thousands of noisy ones. Review samples by hand, remove contradictions and make the desired style consistent.', 'Use the chat format: a list of messages with roles. Include the system prompt you will use in production so the model learns it in context.', 'Hold out ten percent for evaluation and compare against the base model before deploying.'],
    points: ['Curate by hand', 'Match the production prompt', 'Always hold out an eval set'] },

  { slug: 'kernel-autotuning', kind: 'research', tag: 'Kernels', title: 'Auto-tuning GPU kernels from observed workloads', date: '2026-11-30', authors: 'ModelHarbor Research',
    excerpt: 'How we search kernel configurations against real request distributions rather than synthetic benchmarks.',
    body: ['Kernel performance depends on shapes. A configuration that is optimal for a 128-token prompt may be poor for a 16k-token one. Synthetic benchmarks hide this because they sample a narrow slice of shapes.', 'We record the distribution of shapes each model route sees and search kernel configurations weighted by that distribution. Candidates are validated for numerical equivalence before they are eligible.', 'This note describes the search space, the validation harness and the failure modes we have seen so far.'] },
  { slug: 'speculative-decoding-in-practice', kind: 'research', tag: 'Inference', title: 'Speculative decoding in practice: when it helps and when it hurts', date: '2026-11-18', authors: 'ModelHarbor Research',
    excerpt: 'Draft models can cut latency, but acceptance rates depend heavily on domain and sampling settings.',
    body: ['Speculative decoding drafts several tokens with a small model and verifies them with the large one in a single pass. When the draft agrees often, latency drops.', 'Acceptance falls with higher temperatures and with domains the draft model has not seen. At high concurrency, the extra compute can also reduce throughput.', 'We discuss how to decide per route whether to enable it, and why adaptive selection beats a global default.'] },
  { slug: 'agent-evaluation', kind: 'research', tag: 'Agents', title: 'Evaluating tool-using agents beyond pass rate', date: '2026-11-05', authors: 'ModelHarbor Research',
    excerpt: 'Cost, step count and recovery behaviour matter as much as final accuracy.',
    body: ['A single success percentage hides how an agent reaches its answer. Two agents with the same pass rate can differ by an order of magnitude in tokens spent and tool calls made.', 'We propose reporting cost per solved task, median steps, and recovery rate after a failed tool call alongside accuracy.', 'These measures are cheap to collect from traces and map directly to production budgets.'] },
  { slug: 'prefix-caching', kind: 'research', tag: 'Inference', title: 'Prefix caching for long, repetitive prompts', date: '2026-10-22', authors: 'ModelHarbor Research',
    excerpt: 'Reusing computed attention state across requests that share a long system prompt.',
    body: ['Many applications prepend thousands of tokens of instructions or documents to every request. Recomputing that prefix is wasteful.', 'Prefix caching stores the attention state for shared prefixes and reuses it, which is why cached input tokens are priced lower in the model library.', 'We cover cache sizing, eviction and the effect of prompt structure on hit rate.'] },
  { slug: 'preference-optimization', kind: 'research', tag: 'Model Shaping', title: 'A practical guide to preference optimization', date: '2026-10-08', authors: 'ModelHarbor Research',
    excerpt: 'Choosing between SFT, DPO and RL for a given behaviour.',
    body: ['Supervised fine-tuning teaches format and style. Preference optimization teaches what to prefer when several acceptable answers exist. Reinforcement learning is appropriate when you can write a reliable reward.', 'We outline a decision flow and the data you need for each method, with typical pitfalls such as reward hacking and length bias.', 'The take-away: start with SFT, add DPO when you can collect pairs, and reach for RL only with a trustworthy reward.'] },
  { slug: 'hybrid-architectures', kind: 'research', tag: 'Architecture', title: 'Hybrid attention and state-space architectures for long context', date: '2026-09-25', authors: 'ModelHarbor Research',
    excerpt: 'Why mixing attention layers with recurrent layers changes serving economics.',
    body: ['Full attention scales quadratically with context. State-space layers scale linearly but can lose precise recall. Hybrids use a few attention layers for retrieval and many recurrent layers for efficiency.', 'For serving, the key difference is memory: recurrent state is constant in sequence length, which raises the number of concurrent long requests a GPU can hold.', 'We summarize what to look for when evaluating a hybrid model.'] },
  { slug: 'synthetic-data-agents', kind: 'research', tag: 'Agents', title: 'Scaling synthetic data generation with agentic workloads', date: '2026-09-12', authors: 'ModelHarbor Research',
    excerpt: 'Why agentic pipelines stress inference differently from chat.',
    body: ['Agentic data generation issues many short, dependent calls with large shared contexts. Chat-optimized serving leaves throughput on the table.', 'Scheduling requests from the same trajectory together improves cache reuse and reduces tail latency.', 'We share the scheduling approach and where it still falls short.'] },
  { slug: 'quantization-tradeoffs', kind: 'research', tag: 'Inference', title: 'Quantization trade-offs for production serving', date: '2026-08-30', authors: 'ModelHarbor Research',
    excerpt: 'FP8 and FP4 can cut cost, but evaluation must cover your task, not only perplexity.',
    body: ['Lower precision reduces memory and increases throughput. Quality loss is rarely uniform: reasoning and code tasks tend to be more sensitive than casual chat.', 'Always run your own evaluation set on the quantized variant. Track both accuracy and the rate of malformed structured output.', 'We list the checks we run before a quantized model is made available.'] },
  { slug: 'storage-for-training', kind: 'research', tag: 'Kernels', title: 'Feeding GPUs: storage design for training pipelines', date: '2026-08-14', authors: 'ModelHarbor Research',
    excerpt: 'Data loading is often the hidden bottleneck in fine-tuning runs.',
    body: ['A GPU that waits on data is an expensive space heater. Sharded datasets, prefetching and locality between storage and compute remove most stalls.', 'We recommend shard sizes, read patterns and caching defaults that work well for text and multimodal data.', 'Managed Storage is configured with these defaults.'] },
];
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const useCases = [
  { slug: 'coding-assistants', name: 'Coding assistants', headline: 'Fast, cheap completions and long-running agents', body: 'Pair a small, fast model for autocomplete with a larger reasoning model for refactors. Route by task and keep costs predictable with per-key usage.', metrics: ['Streaming completions', 'Tool calling', 'Long context'] },
  { slug: 'voice-agents', name: 'Voice agents', headline: 'Natural conversations with low-latency speech and reasoning', body: 'Combine open speech models with a compact reasoning model, and use dedicated endpoints when you need steady tail latency.', metrics: ['TTS and transcription', 'Barge-in friendly', 'Tool calling'] },
  { slug: 'customer-support', name: 'Customer support', headline: 'Grounded answers from your knowledge base', body: 'Use embeddings and rerank models for retrieval, then a tuned chat model for tone and policy compliance.', metrics: ['Embeddings', 'Rerank', 'Fine-tuning'] },
  { slug: 'document-processing', name: 'Document processing', headline: 'Extract structure from contracts, invoices and forms', body: 'Run vision-language models over scans and batch inference over archives, writing structured JSON you can load straight into a database.', metrics: ['Vision models', 'Batch inference', 'JSON mode'] },
  { slug: 'synthetic-data', name: 'Synthetic data', headline: 'Generate and filter training data at scale', body: 'Use batch inference to produce candidates, a judge model to filter them, and fine-tuning to close the loop.', metrics: ['Batch API', 'Judge models', 'SFT and DPO'] },
  { slug: 'media-generation', name: 'Media generation', headline: 'Image and video pipelines on dedicated GPUs', body: 'Serve generative media models from your own container with queue-aware autoscaling.', metrics: ['Image models', 'Video models', 'Container inference'] },
];

export const events = [
  { date: '2027-02-11', title: 'Open Models in Production — online workshop', place: 'Online', blurb: 'A hands-on session on evaluation, routing and cost control.' },
  { date: '2027-03-18', title: 'ModelHarbor Builders Meetup', place: 'San Francisco, CA', blurb: 'Lightning talks and demos from teams building with open models.' },
  { date: '2027-04-22', title: 'Fine-Tuning Clinic', place: 'Online', blurb: 'Bring your dataset and get feedback from our engineers.' },
  { date: '2027-05-13', title: 'GPU Infrastructure Roundtable', place: 'London, UK', blurb: 'Capacity planning, interconnects and reliability for large training runs.' },
];
export const demos = [
  { name: 'Chat with your docs', body: 'Retrieval-augmented chat using embeddings, rerank and a chat model.', tags: ['RAG', 'Next.js'] },
  { name: 'Voice concierge', body: 'A real-time voice agent with tool calling for bookings.', tags: ['Voice', 'Streaming'] },
  { name: 'Code reviewer', body: 'A GitHub bot that summarizes pull requests and flags risky changes.', tags: ['Agents', 'Webhooks'] },
  { name: 'Image studio', body: 'Prompt-to-image with style presets and a gallery.', tags: ['Image', 'Storage'] },
  { name: 'Batch labeler', body: 'Label thousands of rows with the Batch API and export CSV.', tags: ['Batch', 'Python'] },
  { name: 'Model arena', body: 'Blind side-by-side comparison of two models on your prompts.', tags: ['Evaluation'] },
];
export const cookbooks = [
  { name: 'Streaming chat with the OpenAI SDK', level: 'Beginner', body: 'Stream tokens into a React UI.' },
  { name: 'Tool calling with JSON schema', level: 'Intermediate', body: 'Define tools, validate arguments and loop until done.' },
  { name: 'Build a RAG pipeline', level: 'Intermediate', body: 'Chunk, embed, retrieve, rerank and answer with citations.' },
  { name: 'Fine-tune a model with SFT', level: 'Intermediate', body: 'Prepare data, launch a job, evaluate the result.' },
  { name: 'Run a 100k-row batch job', level: 'Intermediate', body: 'Build a JSONL file and process results.' },
  { name: 'Serve a custom container', level: 'Advanced', body: 'Package a model, expose a health route and deploy.' },
  { name: 'Evaluate models on your data', level: 'Beginner', body: 'Create a small eval set and compare candidates.' },
  { name: 'Cut inference cost with caching', level: 'Advanced', body: 'Structure prompts to maximise prefix cache hits.' },
];
export const jobs = [
  { title: 'Senior Inference Engineer', team: 'Engineering', loc: 'Remote' }, { title: 'GPU Kernel Engineer', team: 'Research', loc: 'Remote' },
  { title: 'Staff Product Designer', team: 'Design', loc: 'Remote' }, { title: 'Solutions Engineer', team: 'Customer', loc: 'Remote' },
  { title: 'Developer Advocate', team: 'Community', loc: 'Remote' }, { title: 'Infrastructure Reliability Engineer', team: 'Engineering', loc: 'Remote' },
];
export const faqHome = [
  { q: 'How do I use ModelHarbor from my existing code?', a: 'Use any OpenAI-compatible client. Set the base URL to your ModelHarbor domain’s /api/v1 and use a key from the console.' },
  { q: 'Which models can I run?', a: 'The model library lists the open models available today with their per-token prices.' },
];
