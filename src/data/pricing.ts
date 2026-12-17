// Indicative list prices — edit freely. Dedicated rates are quoted by sales; these are starting points.
export const gpuHourly = [
  { gpu: 'NVIDIA H100 80GB', ondemand: 2.69, reserved: 2.05, preempt: 1.35 },
  { gpu: 'NVIDIA H200 141GB', ondemand: 3.49, reserved: 2.7, preempt: 1.75 },
  { gpu: 'NVIDIA HGX B200', ondemand: 5.89, reserved: 4.6, preempt: 2.95 },
  { gpu: 'NVIDIA HGX B300', ondemand: 7.2, reserved: 5.6, preempt: 3.6 },
  { gpu: 'NVIDIA GB200 NVL72', ondemand: 8.1, reserved: 6.3, preempt: 4.05 },
];
export const storagePricing = [['Object storage', '$0.05 / GB-month'], ['Egress within platform', 'Free'], ['Egress to internet', 'Contact sales'], ['Requests', 'Included']];
export const tuningPricing = [
  { size: 'Up to 16B parameters', sft: 0.48, dpo: 1.2 }, { size: '17B – 69B', sft: 1.5, dpo: 3.75 }, { size: '70B – 100B', sft: 2.9, dpo: 7.25 }, { size: '100B+ (MoE)', sft: 'Contact', dpo: 'Contact' },
] as const;
export const media = { image: [['FLUX.2 [pro]', '$0.027 / image'], ['FLUX.2 [dev]', '$0.0139 / image'], ['SD XL', '$0.0017 / image']], audio: [['Qwen3 TTS 12Hz 1.7B', '$18.00 / 1M characters']], video: [['ByteDance Seedance 2.5', 'Billed per second of output'], ['MiniMax H3', 'Billed per second of output']] };
