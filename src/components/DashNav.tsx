'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell } from 'lucide-react';
import Logo from './Logo';

const tabs = [['Dashboard', '/dashboard'], ['Playground', '/dashboard/playground'], ['Models', '/dashboard/models'], ['Batch', '/dashboard/batch'], ['Fine-tuning', '/dashboard/fine-tuning'], ['GPU clusters', '/dashboard/clusters'], ['Storage', '/dashboard/storage'], ['Usage', '/dashboard/usage'], ['API keys', '/dashboard/api-keys'], ['Billing', '/dashboard/billing']];
export default function DashNav({ email, unread, plan, admin }: { email: string; unread: number; plan: string; admin: boolean }) {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-white/95 backdrop-blur">
      <div className="flex h-14 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-4"><Logo size={28} /><span className="mono hidden rounded bg-[#ede4fc] px-2 py-1 text-[10px] sm:inline">{plan} plan</span></div>
        <div className="flex items-center gap-1">
          <Link href="/dashboard/notifications" className="relative rounded p-2 hover:bg-black/5" aria-label="Notifications"><Bell size={18} />{unread > 0 && <span className="absolute right-1 top-1 flex size-4 items-center justify-center rounded-full bg-[#fc4c02] text-[9px] text-white">{unread > 9 ? '9+' : unread}</span>}</Link>
          <Link href="/dashboard/settings" className="hidden max-w-[200px] truncate rounded px-3 py-2 text-[13px] text-black/70 hover:bg-black/5 md:block">{email}</Link>
          {admin && <Link href="/admin" className="mono rounded px-2 py-2 hover:bg-black/5">Admin</Link>}
          <form action="/auth/signout" method="post"><button className="mono rounded px-3 py-2 hover:bg-black/5">Log out</button></form>
        </div>
      </div>
      <nav className="scrollbar-none flex gap-1 overflow-x-auto px-3 md:px-5" aria-label="Console">
        {tabs.map(([l, h]) => { const on = h === '/dashboard' ? path === h : path.startsWith(h); return <Link key={h} href={h} className={`shrink-0 border-b-2 px-3 py-2.5 text-[14px] ${on ? 'border-black font-medium' : 'border-transparent text-black/55 hover:text-black'}`}>{l}</Link>; })}
      </nav>
    </header>
  );
}
