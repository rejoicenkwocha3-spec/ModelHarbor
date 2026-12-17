import { PageTitle } from '@/components/dash';
import SettingsForms from '@/components/SettingsForms';
import { getUser } from '@/lib/supabase/server';
export const metadata = { title: 'Settings' };
export default async function Page() {
  const { sb, user } = await getUser();
  const [{ data: p }, { data: o }] = await Promise.all([sb.from('profiles').select('full_name,company').eq('id', user!.id).maybeSingle(), sb.from('organizations').select('name').eq('owner_id', user!.id).maybeSingle()]);
  return (<><PageTitle title="Settings" sub={user!.email ?? ''} /><SettingsForms uid={user!.id} name={p?.full_name ?? ''} company={p?.company ?? ''} org={o?.name ?? ''} /></>);
}
