import Link from 'next/link';
import { PageHero, Section, CodeCard } from '@/components/ui';
export const metadata = { title: 'Documentation' };
export default function Page() {
  return (<><PageHero eyebrow="Documentation" title="ModelHarbor API docs" lead="Everything you need to call models, handle errors and track usage." accent="blue"><Link href="/dashboard/api-keys" className="btn">Create an API key</Link></PageHero>
    <Section className="!pt-4"><div className="grid gap-8 lg:grid-cols-2">
      <div className="prose-mh"><h2 className="!mt-0">Quickstart</h2><p>The API is OpenAI-compatible. Create a key in the console, then send a request.</p><h2>Authentication</h2><p>Send your key as a bearer token: <code>Authorization: Bearer mh_live_…</code></p><h2>Endpoints</h2><ul><li><code>POST /api/v1/chat/completions</code> — chat, streaming supported</li><li><code>GET /api/v1/models</code> — list models</li></ul><h2>Errors</h2><ul><li><code>401</code> invalid or revoked key</li><li><code>402</code> monthly credits exhausted</li><li><code>429</code> rate limit for your plan</li><li><code>503</code> no upstream provider configured</li></ul></div>
      <div className="space-y-6"><CodeCard title="curl" lang="bash" body={`curl https://YOUR-DOMAIN/api/v1/chat/completions \\\n  -H "Authorization: Bearer $MODELHARBOR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d '{\n    "model": "glm-5-3",\n    "messages": [{"role":"user","content":"Hello"}]\n  }'`} />
        <CodeCard title="Node" lang="ts" body={`import OpenAI from "openai";\nconst client = new OpenAI({\n  baseURL: "https://YOUR-DOMAIN/api/v1",\n  apiKey: process.env.MODELHARBOR_API_KEY,\n});\nconst r = await client.chat.completions.create({\n  model: "glm-5-3",\n  messages: [{ role: "user", content: "Hello" }],\n});`} /></div></div></Section></>);
}
