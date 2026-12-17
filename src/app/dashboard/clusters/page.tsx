import { PageTitle, Panel, StatusPill, Empty, when } from '@/components/dash';
import ClusterForm from '@/components/ClusterForm';
import { getUser } from '@/lib/supabase/server';
export const metadata = { title: 'GPU clusters' };
export default async function Page() {
  const { sb, user } = await getUser(); const { data } = await sb.from('cluster_requests').select('*').order('created_at', { ascending: false });
  return (<><PageTitle title="GPU clusters" sub="Request reserved, on-demand or preemptible capacity. Our team reviews each request and replies with a quote." />
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]"><ClusterForm uid={user!.id} /><Panel title="Your requests">{!data?.length ? <Empty>No requests yet.</Empty> : <div className="space-y-3">{data.map((c) => <div key={c.id} className="rounded-md border border-black/10 p-4"><div className="flex items-center justify-between"><span className="font-medium">{c.gpu_count} × {c.gpu}</span><StatusPill s={c.status} /></div><div className="mt-1 text-[13px] text-black/55">{c.duration_days} days{c.preemptible ? ' · preemptible' : ''} · {when(c.created_at)}</div>{c.notes && <div className="mt-1 text-[13px] text-black/45">{c.notes}</div>}</div>)}</div>}</Panel></div></>);
}
