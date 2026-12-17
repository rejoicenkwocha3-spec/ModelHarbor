import Link from 'next/link';
import Logo from './Logo';
import { footer, brand } from '@/data/site';

export default function Footer() {
  return (
    <footer className="mt-0 bg-[#010120] text-white">
      <div className="wrap py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_3fr]">
          <div>
            <Logo light size={40} />
            <p className="mt-5 max-w-xs text-[15px] text-white/60">{brand.description}</p>
            <Link href="/contact-sales" className="btn-white mt-6">Contact sales</Link>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
            {footer.map((c) => (
              <div key={c.title}>
                <div className="mono mb-4 text-white/40">{c.title}</div>
                <ul className="space-y-2.5">
                  {c.links.map(([l, h]) => <li key={h + l}><Link href={h} className="text-[14.5px] text-white/80 transition hover:text-white">{l}</Link></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-[13px] text-white/50 md:flex-row">
          <span>© {new Date().getFullYear()} {brand.name}. All rights reserved.</span>
          <span className="flex gap-5"><Link href="/privacy" className="hover:text-white">Privacy</Link><Link href="/terms-of-service" className="hover:text-white">Terms</Link><Link href="/cookie-policy" className="hover:text-white">Cookies</Link></span>
        </div>
      </div>
    </footer>
  );
}
