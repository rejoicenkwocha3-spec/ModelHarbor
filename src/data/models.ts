export type Category = 'Chat' | 'Vision' | 'Image' | 'Audio' | 'Video' | 'Code' | 'Embeddings' | 'Rerank' | 'Moderation';

export interface Model {
  slug: string; name: string; provider: string; category: Category; isNew?: boolean;
  /** USD per 1M tokens (list price). */
  input: number; output: number; cached?: number;
  blurb: string; features: string[];
}

export const providers = [
  { slug: 'zai-org', name: 'ZAI' }, { slug: 'moonshot-ai', name: 'Moonshot AI' }, { slug: 'minimaxai', name: 'MiniMax AI' },
  { slug: 'deepseek', name: 'DeepSeek' }, { slug: 'qwen', name: 'Qwen' }, { slug: 'meta', name: 'Meta' },
  { slug: 'google', name: 'Google' }, { slug: 'openai', name: 'OpenAI' }, { slug: 'mistral', name: 'Mistral AI' },
  { slug: 'nvidia', name: 'NVIDIA' }, { slug: 'bytedance', name: 'ByteDance' }, { slug: 'community', name: 'Community' },
];

// Listing prices are owner-configurable placeholders. Edit here; every page and the usage meter read from this file.
const m = (slug: string, name: string, provider: string, category: Category, input: number, output: number, cached: number | undefined, blurb: string, features: string[], isNew = true): Model =>
  ({ slug, name, provider, category, input, output, cached, blurb, features, isNew });

const chatF = ['Streaming', 'Tool calling', 'JSON mode', 'System prompts'];

export const models: Model[] = [
  m('glm-5-3', 'GLM-5.3', 'ZAI', 'Chat', 1.13, 3.56, 0.21, 'Flagship reasoning and agentic model with strong tool use for long-running workflows.', [...chatF, 'Reasoning']),
  m('kimi-k3-1-pro', 'Kimi K3.1 Pro', 'Moonshot AI', 'Chat', 1.8, 9, 0.18, 'Frontier-scale model tuned for coding, planning and multi-step agents.', [...chatF, 'Reasoning']),
  m('inkling-2-small', 'Inkling 2 Small', 'Community', 'Chat', 0.27, 0.9, 0.03, 'Compact, low-latency chat model for high-volume production traffic.', chatF),
  m('deepseek-v4-1-flash-1214', 'DeepSeek V4.1 Flash 1214', 'DeepSeek', 'Chat', 0.22, 0.86, 0.0043, 'Fast reasoning and tool-calling model with image input, December release.', [...chatF, 'Image input', 'Reasoning']),
  m('qwen3-8-flash', 'Qwen3.8 Flash', 'Qwen', 'Chat', 0.14, 0.42, undefined, 'Efficient general-purpose chat model for cost-sensitive workloads.', chatF),
  m('muse-spark-open', 'Muse Spark Open 816B A42B', 'Meta', 'Chat', 1.13, 3.83, 0.14, 'Very large mixture-of-experts model with open weights.', [...chatF, 'Reasoning']),
  m('reflection-beam', 'Beam 1.0 501B A23B', 'Community', 'Chat', 0.36, 1.08, 0.04, 'Mixture-of-experts model balancing quality and serving cost.', chatF),
  m('minimax-m3-1-flash', 'MiniMax M3.1 Flash', 'MiniMax AI', 'Chat', 0.14, 0.54, 0.014, 'Fast long-context model for agents and retrieval pipelines.', chatF),
  m('deepseek-v4-1-flash-1017', 'DeepSeek V4.1 Flash 1017', 'DeepSeek', 'Chat', 0.27, 1.08, 0.0054, 'October snapshot of the V4.1 Flash line.', chatF),
  m('qwen3-tts-12hz-1-7b', 'Qwen3 TTS 12Hz 1.7B', 'Qwen', 'Audio', 18, 18, undefined, 'Natural text-to-speech model priced per million characters.', ['Streaming audio', 'Multiple voices']),
  m('qwen4-max', 'Qwen4 Max', 'Qwen', 'Chat', 1.35, 4.05, 0.07, 'Largest Qwen model for demanding reasoning and coding tasks.', [...chatF, 'Reasoning']),
  m('tencent-hy4', 'Tencent Hy4', 'Community', 'Chat', 0.75, 2.25, 0.038, 'General chat model with strong multilingual coverage.', chatF),
  m('step-5', 'Step 5', 'Community', 'Chat', 0.9, 2.43, 0.09, 'Reasoning-focused chat model with tool calling.', [...chatF, 'Reasoning']),
  m('seedance-2-5', 'ByteDance Seedance 2.5', 'ByteDance', 'Video', 0, 0, undefined, 'Text- and image-to-video generation. Billed per second of output video.', ['Text to video', 'Image to video']),
  m('glm-5-3-flash', 'GLM-5.3-Flash', 'ZAI', 'Chat', 0.14, 0.45, 0.027, 'Lightweight sibling of GLM-5.3 for speed-critical paths.', chatF),
  m('minimax-h3', 'MiniMax H3', 'MiniMax AI', 'Video', 0, 0, undefined, 'High-fidelity video generation model. Billed per second of output video.', ['Text to video']),
  m('nemotron-3-5-super-vl', 'NVIDIA Nemotron 3.5 Super VL', 'NVIDIA', 'Vision', 0.14, 0.45, 0.018, 'Vision-language model for documents, charts and screenshots.', [...chatF, 'Image input'], false),
  m('gemma-4-31b', 'Gemma 4 31B', 'Google', 'Chat', 0.2, 0.6, undefined, 'Open model from Google that punches above its size.', chatF),
  m('ternary-bonsai-2-27b', 'Ternary Bonsai 27B', 'Community', 'Chat', 0, 0, undefined, 'Ternary-weight model, free to use on the serverless tier.', chatF),
  m('elorian-glimpse', 'Elorian Glimpse 1.0', 'Community', 'Vision', 0.54, 2.7, 0.054, 'Vision model for grounded visual question answering.', [...chatF, 'Image input'], false),
  m('qwen3-7-plus', 'Qwen3.7-Plus', 'Qwen', 'Chat', 0.29, 1.15, undefined, 'Balanced mid-tier Qwen model.', chatF, false),
  m('muse-glimmer-30b', 'Muse Glimmer 30B', 'Meta', 'Chat', 0.32, 1.35, 0.036, 'Mid-size open model for everyday assistants.', chatF, false),
  m('qwen3-5-9b', 'Qwen3.5 9B', 'Qwen', 'Chat', 0.15, 0.22, undefined, 'Small, fast Qwen model good for routing and classification.', chatF, false),
  m('gpt-oss-120b', 'gpt-oss-120b', 'OpenAI', 'Chat', 0.15, 0.6, undefined, 'Open-weight reasoning model from OpenAI.', [...chatF, 'Reasoning'], false),
  m('llama-4-maverick', 'Llama 4 Maverick', 'Meta', 'Chat', 0.27, 0.85, undefined, 'Multimodal mixture-of-experts model from Meta.', [...chatF, 'Image input'], false),
  m('mistral-small-4', 'Mistral Small 4', 'Mistral AI', 'Chat', 0.1, 0.3, undefined, 'Efficient European open model with strong function calling.', chatF, false),
  m('flux-2-pro', 'FLUX.2 [pro]', 'Community', 'Image', 0, 0.027, undefined, 'High-quality image generation. Billed per image.', ['Text to image'], false),
  m('flux-2-dev', 'FLUX.2 [dev]', 'Community', 'Image', 0, 0.0139, undefined, 'Open image model for fast iteration. Billed per image.', ['Text to image'], false),
  m('sdxl', 'SD XL', 'Community', 'Image', 0, 0.0017, undefined, 'Classic, very low-cost image generation. Billed per image.', ['Text to image'], false),
  m('bge-large-en', 'BGE Large EN v1.5', 'Community', 'Embeddings', 0.016, 0, undefined, 'General English embedding model.', ['Embeddings'], false),
  m('bge-reranker-v2', 'BGE Reranker v2', 'Community', 'Rerank', 0.05, 0, undefined, 'Cross-encoder reranker for retrieval pipelines.', ['Rerank'], false),
  m('llama-guard-4', 'Llama Guard 4', 'Meta', 'Moderation', 0.18, 0.18, undefined, 'Safety classifier for prompts and responses.', ['Moderation'], false),
];

export const modelTabs: Category[] = ['Chat', 'Vision', 'Image', 'Audio', 'Video', 'Code', 'Embeddings', 'Rerank', 'Moderation'];
export const getModel = (slug: string) => models.find((x) => x.slug === slug);
export const fmt = (n: number) => (n === 0 ? 'Free' : n < 0.01 ? `$${n.toFixed(4)}` : `$${n.toFixed(2)}`);
