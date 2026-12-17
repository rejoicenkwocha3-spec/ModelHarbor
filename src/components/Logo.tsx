import Link from 'next/link';
export default function Logo({ light = false, size = 36 }: { light?: boolean; size?: number }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="ModelHarbor home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.png" alt="" height={size} style={{ height: size, width: 'auto' }} />
      <span className={`text-[20px] lg:text-[19px] xl:text-[22px] font-semibold tracking-[-0.03em] ${light ? 'text-white' : 'text-[#0b1f44]'}`}>ModelHarbor</span>
    </Link>
  );
}
