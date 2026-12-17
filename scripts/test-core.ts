/* Run: npx tsx scripts/test-core.ts  — exercises metering, limits and streaming against a mock upstream. */
import http from 'http';
import { createHmac } from 'crypto';
const results: [string, boolean, string?][] = [];
const ok = (n: string, c: boolean, d?: string) => { results.push([n, c, d]); console.log(c ? 'PASS' : 'FAIL', n, d ?? ''); };

const mock = http.createServer((req, res) => {
  let b = ''; req.on('data', (c) => (b += c)); req.on('end', () => {
    const j = JSON.parse(b);
    if (j.stream) {
      res.writeHead(200, { 'content-type': 'text/event-stream' });
      for (const t of ['Hel', 'lo ', 'world']) res.write(`data: ${JSON.stringify({ choices: [{ delta: { content: t } }] })}\n\n`);
      res.write(`data: ${JSON.stringify({ choices: [], usage: { prompt_tokens: 1000, completion_tokens: 500 } })}\n\ndata: [DONE]\n\n`); res.end();
    } else { res.writeHead(200, { 'content-type': 'application/json' }); res.end(JSON.stringify({ choices: [{ message: { role: 'assistant', content: 'Hi!' } }], usage: { prompt_tokens: 2000, completion_tokens: 1000 } })); }
  });
});
mock.listen(4010, async () => {
  const { chatSchema, runChat } = await import('../src/lib/chat');
  const { costUsd } = await import('../src/lib/billing');
  const logs: any[] = []; const base = { plan: 'starter' as const, monthSpend: 0, recentRequests: 0, log: async (e: any) => { logs.push(e); } };
  const body = (o: object = {}) => chatSchema.parse({ model: 'glm-5-3', messages: [{ role: 'user', content: 'hi' }], ...o });

  // deterministic pricing: glm-5-3 = $1.13 in / $3.56 out per 1M
  ok('cost calc', costUsd('glm-5-3', 2000, 1000) === 0.00582, String(costUsd('glm-5-3', 2000, 1000)));

  delete process.env.UPSTREAM_BASE_URL; delete process.env.GEMINI_API_KEY;
  let r = await runChat(body(), base); ok('503 when no upstream', r.status === 503);

  process.env.UPSTREAM_BASE_URL = 'http://localhost:4010'; process.env.UPSTREAM_API_KEY = 'k'; process.env.UPSTREAM_MODEL = 'mock-1';
  r = await runChat(body(), base); const j = await r.json();
  ok('200 non-stream', r.status === 200 && j.choices[0].message.content === 'Hi!');
  ok('usage metered + cost', j.usage.cost_usd === 0.00582 && logs.at(-1).pt === 2000 && logs.at(-1).ct === 1000 && logs.at(-1).cost === 0.00582, JSON.stringify(logs.at(-1)));
  ok('transparent served-by header', r.headers.get('x-served-by') === 'custom upstream:mock-1' && j.served_model === 'mock-1');

  logs.length = 0; r = await runChat(body({ stream: true }), base); const txt = await r.text();
  ok('stream passes SSE through', txt.includes('Hel') && txt.includes('[DONE]'));
  ok('stream metered from usage chunk', logs.length === 1 && logs[0].pt === 1000 && logs[0].ct === 500 && logs[0].cost === 0.00291, JSON.stringify(logs[0]));

  r = await runChat(body({ model: 'nope' }), base); ok('400 unknown model', r.status === 400);
  r = await runChat(body({ model: 'flux-2-pro' }), base); ok('400 non-chat model', r.status === 400);
  r = await runChat(body(), { ...base, monthSpend: 20 }); ok('402 credits exhausted (starter $20)', r.status === 402);
  r = await runChat(body(), { ...base, monthSpend: 19.99 }); ok('allowed just under limit', r.status === 200);
  r = await runChat(body(), { ...base, recentRequests: 60 }); ok('429 rate limit (starter 60/min)', r.status === 429);
  r = await runChat(body(), { ...base, plan: 'free', monthSpend: 1 }); ok('free plan $1 credit enforced', r.status === 402);
  ok('schema rejects empty messages', !chatSchema.safeParse({ model: 'x', messages: [] }).success);
  ok('schema rejects max_tokens>8192', !chatSchema.safeParse({ model: 'x', messages: [{ role: 'user', content: 'a' }], max_tokens: 99999 }).success);

  // API key hashing
  const { newKey, hashKey } = await import('../src/lib/apikey'); const k = newKey();
  ok('api key format + hash only', k.key.startsWith('mh_live_') && k.hash === hashKey(k.key) && k.hash !== k.key && k.prefix.length === 12);

  mock.close(); const bad = results.filter((x) => !x[1]); console.log(`\n${results.length - bad.length}/${results.length} passed`); process.exit(bad.length ? 1 : 0);
});
