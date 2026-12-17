import { redirect } from 'next/navigation';
import DashNav from '@/components/DashNav';
import { getUser } from '@/lib/supabase/server';
import { isAdmin } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Console', robots: { index: false } };

export default async function DashLayout({ children }: { children: React.ReactNode }) {
  const { sb, user } = await getUser();
  if (!user) redirect('/login');
  const [{ data: plan }, { count }] = await Promise.all([sb.rpc('my_plan'), sb.from('notifications').select('id', { count: 'exact', head: true }).eq('read', false)]);
  return (
    <div className="min-h-screen bg-[#f6f6f8]">
      <DashNav email={user.email ?? ''} unread={count ?? 0} plan={(plan as string) || 'free'} admin={isAdmin(user.email)} />
      <main className="mx-auto max-w-[1280px] px-4 py-8 md:px-6">{children}</main>
    </div>
  );
}
