/**
 * Upstream LLM provider (server-only). Priority:
 *  1. UPSTREAM_BASE_URL + UPSTREAM_API_KEY (+ UPSTREAM_MODEL)  — any OpenAI-compatible host
 *  2. GEMINI_API_KEY (+ GEMINI_MODEL)                         — Google's OpenAI-compatible endpoint
 * If neither is set the platform says so plainly instead of returning canned text.
 */
export interface Upstream { base: string; key: string; model: string; name: string }
export function getUpstream(): Upstream | null {
  const e = process.env;
  if (e.UPSTREAM_BASE_URL && e.UPSTREAM_API_KEY)
    return { base: e.UPSTREAM_BASE_URL.replace(/\/$/, ''), key: e.UPSTREAM_API_KEY, model: e.UPSTREAM_MODEL || '', name: 'custom upstream' };
  if (e.GEMINI_API_KEY)
    return { base: 'https://generativelanguage.googleapis.com/v1beta/openai', key: e.GEMINI_API_KEY, model: e.GEMINI_MODEL || 'gemini-2.5-flash', name: 'gemini' };
  return null;
}
export type Msg = { role: 'system' | 'user' | 'assistant' | 'tool'; content: string };
export async function callUpstream(up: Upstream, body: Record<string, unknown>, requestedModel: string) {
  const model = up.model || requestedModel;
  const res = await fetch(`${up.base}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${up.key}` },
    body: JSON.stringify({ ...body, model }),
  });
  return { res, servedModel: model };
}
/** Rough token estimate used only when the upstream omits usage (streaming). */
export const estimateTokens = (s: string) => Math.max(1, Math.ceil(s.length / 4));
