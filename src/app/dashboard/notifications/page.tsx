import { PageTitle, Panel, Empty, when } from '@/components/dash';
import MarkRead from '@/components/MarkRead';
import { getUser } from '@/lib/supabase/server';
export const metadata = { title: 'Notifications' };
export default async function Page() {
  const { sb } = await getUser(); const { data } = await sb.from('notifications').select('*').order('created_at', { ascending: false }).limit(100);
  return (<><PageTitle title="Notifications"><MarkRead /></PageTitle><Panel>{!data?.length ? <Empty>You’re all caught up.</Empty> : <div className="divide-y divide-black/5">{data.map((n) => <div key={n.id} className="flex gap-3 py-4">{!n.read && <span className="mt-2 size-2 shrink-0 rounded-full bg-[#fc4c02]" />}<div><div className="font-medium">{n.title}</div>{n.body && <div className="text-[14.5px] text-black/60">{n.body}</div>}<div className="mono mt-1 text-black/35">{when(n.created_at)}</div></div></div>)}</div>}</Panel></>);
}
