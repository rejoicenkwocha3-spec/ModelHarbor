import { getModel } from '@/data/models';
import { planLimits, type PlanId } from '@/data/site';

/** Deterministic cost in USD (6 d.p.) for a request. */
export function costUsd(modelSlug: string, promptTokens: number, completionTokens: number) {
  const m = getModel(modelSlug);
  if (!m) return 0;
  return Math.round(((promptTokens * m.input + completionTokens * m.output) / 1_000_000) * 1e6) / 1e6;
}
export const creditsFor = (plan: PlanId) => planLimits[plan]?.credits ?? planLimits.free.credits;
export const monthStart = () => { const d = new Date(); return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1)).toISOString(); };
