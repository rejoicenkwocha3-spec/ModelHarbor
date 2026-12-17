import { PageTitle, Panel, StatusPill, Empty, when } from '@/components/dash';
import FineTune from '@/components/FineTune';
import { getUser } from '@/lib/supabase/server';
export const metadata = { title: 'Fine-tuning' };
export default async function Page() {
  const { sb, user } = await getUser(); const { data } = await sb.from('fine_tune_jobs').select('*').order('created_at', { ascending: false });
  return (<><PageTitle title="Fine-tuning" sub="Submit SFT or DPO jobs. Datasets are validated before upload; jobs are queued for the training team to schedule." />
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]"><FineTune uid={user!.id} />
      <Panel title="Jobs">{!data?.length ? <Empty>No jobs yet.</Empty> : <div className="space-y-3">{data.map((j) => <div key={j.id} className="rounded-md border border-black/10 p-4"><div className="flex items-center justify-between gap-3"><span className="font-medium">{j.name}</span><StatusPill s={j.status} /></div><div className="mt-1 text-[13px] text-black/55">{j.base_model} · {j.method.toUpperCase()} · {j.epochs} epochs · lr {j.learning_rate} · {when(j.created_at)}</div>{j.note && <div className="mt-1 text-[13px] text-black/45">{j.note}</div>}</div>)}</div>}</Panel></div></>);
}
