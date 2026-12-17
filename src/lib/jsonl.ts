export type Check = { ok: true; lines: number } | { ok: false; error: string };
/** Validates a JSONL training dataset. SFT: {"messages":[{role,content}…]} incl. an assistant turn. DPO: {"messages":[…],"chosen":"…","rejected":"…"}. */
export function validateTuning(text: string, method: 'sft' | 'dpo'): Check {
  const rows = text.split('\n').filter((l) => l.trim());
  if (rows.length < 10) return { ok: false, error: `Need at least 10 examples (found ${rows.length}).` };
  for (let i = 0; i < Math.min(rows.length, 5000); i++) {
    let j; try { j = JSON.parse(rows[i]); } catch { return { ok: false, error: `Line ${i + 1} is not valid JSON.` }; }
    if (!Array.isArray(j.messages) || !j.messages.every((m: { role?: string; content?: unknown }) => m && typeof m.role === 'string' && typeof m.content === 'string')) return { ok: false, error: `Line ${i + 1}: "messages" must be an array of {role, content}.` };
    if (method === 'sft' && !j.messages.some((m: { role: string }) => m.role === 'assistant')) return { ok: false, error: `Line ${i + 1}: SFT examples need at least one assistant message.` };
    if (method === 'dpo' && (typeof j.chosen !== 'string' || typeof j.rejected !== 'string')) return { ok: false, error: `Line ${i + 1}: DPO examples need string "chosen" and "rejected".` };
  }
  return { ok: true, lines: rows.length };
}
export const safeName = (n: string) => n.replace(/[^A-Za-z0-9._-]/g, '_').slice(0, 100);
