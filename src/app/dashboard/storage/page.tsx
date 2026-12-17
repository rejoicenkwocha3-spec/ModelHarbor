import { PageTitle } from '@/components/dash';
import Storage from '@/components/Storage';
import { getUser } from '@/lib/supabase/server';
export const metadata = { title: 'Storage' };
export default async function Page() { const { user } = await getUser(); return (<><PageTitle title="Managed storage" sub="Private file storage for datasets, batch inputs and outputs. Only you can read your files." /><Storage uid={user!.id} /></>); }
