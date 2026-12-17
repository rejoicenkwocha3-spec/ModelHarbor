import { PageTitle, Panel, StatusPill, Empty, when } from '@/components/dash';
import Batch from '@/components/Batch';
import DownloadBtn from '@/components/DownloadBtn';
import { getUser } from '@/lib/supabase/server';
export const metadata = { title: 'Batch inference' };
export default async function Page() {
  const { sb, user } = await getUser(); const { data } = await sb.from('batch_jobs').select('*').order('created_at', { ascending: false });
  return (<><PageTitle title="Batch inference" sub="Process a file of requests asynchronously at half the serverless price. Results are written to your storage." />
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]"><Batch uid={user!.id} hasRunning={!!data?.some((j) => j.status === 'running')} />
      <Panel title="Batches">{!data?.length ? <Empty>No batches yet.</Empty> : <div className="space-y-3">{data.map((j) => <div key={j.id} className="rounded-md border border-black/10 p-4"><div className="flex items-center justify-between gap-3"><span className="font-medium">{j.model}</span><StatusPill s={j.status} /></div>
        <div className="mt-2 h-1.5 overflow-hidden rounded bg-black/10"><div className="h-full bg-[#8ea1ff]" style={{ width: `${j.total_requests ? ((j.completed_requests + j.failed_requests) / j.total_requests) * 100 : 0}%` }} /></div>
        <div className="mt-2 flex items-center justify-between gap-3 text-[13px] text-black/55"><span>{j.completed_requests} ok · {j.failed_requests} failed · {j.total_requests} total · {when(j.created_at)}</span>{j.output_path && <DownloadBtn path={j.output_path} label="Results" />}</div>{j.error && <div className="mt-1 text-[13px] text-red-600">{j.error}</div>}</div>)}</div>}</Panel></div></>);
}
