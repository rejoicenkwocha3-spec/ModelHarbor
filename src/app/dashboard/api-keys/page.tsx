import { PageTitle, Panel } from '@/components/dash';
import ApiKeys from '@/components/ApiKeys';
import { CodeCard } from '@/components/ui';
import { getUser } from '@/lib/supabase/server';
import { planLimits, type PlanId } from '@/data/site';
export const metadata = { title: 'API keys' };
export default async function Page() {
  const { sb } = await getUser();
  const [{ data: rows }, { data: plan }] = await Promise.all([sb.from('api_keys').select('id,name,prefix,created_at,last_used_at,revoked_at').order('created_at', { ascending: false }), sb.rpc('my_plan')]);
  return (<><PageTitle title="API keys" sub="Keys authenticate requests to the OpenAI-compatible API. They are stored only as one-way hashes." />
    <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]"><ApiKeys rows={rows ?? []} max={planLimits[(plan as PlanId) || 'free'].keys} />
      <Panel title="Use your key"><CodeCard title="curl" lang="bash" body={`curl $SITE/api/v1/chat/completions \\\n  -H "Authorization: Bearer mh_live_..." \\\n  -H "Content-Type: application/json" \\\n  -d '{"model":"glm-5-3",\n       "messages":[{"role":"user","content":"Hi"}]}'`} /></Panel></div></>);
}
