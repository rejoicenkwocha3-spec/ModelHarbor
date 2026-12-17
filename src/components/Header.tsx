'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import Logo from './Logo';
import { nav } from '@/data/site';

export default function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const path = usePathname();
  useEffect(() => { setOpen(null); setMobile(false); }, [path]);
  useEffect(() => { document.body.style.overflow = mobile ? 'hidden' : ''; }, [mobile]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-4 md:pt-4" onMouseLeave={() => setOpen(null)}>
      <div className="mx-auto flex max-w-[1760px] items-stretch gap-2">
        <div className="relative flex h-[60px] flex-1 items-center justify-between rounded-lg bg-white/95 px-4 shadow-card backdrop-blur md:h-[66px] md:px-5">
          <Logo />
          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
            {nav.map((n) => n.groups ? (
              <div key={n.label} className="relative" onMouseEnter={() => setOpen(n.label)}>
                <button className="flex h-10 items-center gap-1 whitespace-nowrap rounded px-2.5 text-[14.5px] hover:bg-black/5" aria-expanded={open === n.label}
                  onClick={() => setOpen(open === n.label ? null : n.label)}>
                  {n.label}<ChevronDown size={14} className={`transition ${open === n.label ? 'rotate-180' : ''}`} />
                </button>
                {open === n.label && (
                  <div className="absolute left-1/2 top-full -translate-x-1/2 pt-3">
                    <div className="fadeup w-[360px] rounded-lg bg-white p-2 shadow-drop" style={{ animationDuration: '.2s' }}>
                      {n.groups.map((g, gi) => (
                        <div key={gi} className={gi ? 'mt-1 border-t border-black/5 pt-1' : ''}>
                          {g.title && <div className="mono px-3 pb-1 pt-2 text-black/40">{g.title}</div>}
                          {g.items.map((it) => (
                            <Link key={it.href} href={it.href} className="flex items-start justify-between gap-3 rounded-md px-3 py-2.5 hover:bg-[#ede4fc]/60">
                              <span><span className="block text-[15px] font-medium">{it.label}</span>{it.desc && <span className="block text-[13px] text-black/55">{it.desc}</span>}</span>
                              {it.badge && <span className="mono mt-0.5 rounded bg-[#caaef5] px-1.5 py-0.5 text-[9.5px]">{it.badge}</span>}
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link key={n.label} href={n.href!} className="flex h-10 items-center whitespace-nowrap rounded px-2.5 text-[14.5px] hover:bg-black/5" onMouseEnter={() => setOpen(null)}>{n.label}</Link>
            ))}
          </nav>
          <button className="rounded p-2 lg:hidden" aria-label="Menu" onClick={() => setMobile(!mobile)}>{mobile ? <X /> : <Menu />}</button>
        </div>
        <div className="hidden h-[66px] items-center rounded-lg bg-white/95 px-3 shadow-card backdrop-blur md:flex">
          <Link href="/contact-sales" className="mono mr-1 px-4 text-black/80 hover:text-black">Contact sales</Link>
        </div>
      </div>
      {mobile && (
        <div className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto bg-white px-5 pb-10 pt-4 lg:hidden">
          {nav.map((n) => (
            <div key={n.label} className="border-b border-black/10 py-3">
              {n.href ? <Link href={n.href} className="block py-1 text-[22px] font-medium">{n.label}</Link> : (
                <details>
                  <summary className="flex cursor-pointer list-none items-center justify-between py-1 text-[22px] font-medium">{n.label}<ChevronDown size={18} /></summary>
                  <div className="mt-2 space-y-1 pb-2">
                    {n.groups!.flatMap((g) => g.items).map((it) => <Link key={it.href} href={it.href} className="block rounded px-2 py-2 text-[16px] text-black/75 hover:bg-black/5">{it.label}</Link>)}
                  </div>
                </details>
              )}
            </div>
          ))}
          <Link href="/contact-sales" className="btn mt-6 w-full">Contact sales</Link>
        </div>
      )}
    </header>
  );
}
