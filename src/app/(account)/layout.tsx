import Link from 'next/link';
import Logo from '../../components/Logo';
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.05fr]">
      <div className="flex flex-col px-6 py-8 md:px-14">
        <Logo />
        <div className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center py-12">{children}</div>
        <Link href="/" className="mono text-black/45 hover:text-black">← Back to site</Link>
      </div>
      <div className="relative hidden overflow-hidden bg-[#010120] lg:block">
        <div className="absolute -right-20 -top-20 size-[480px] rounded-full opacity-50 blur-3xl" style={{ background: 'radial-gradient(#caaef5,transparent 70%)' }} />
        <div className="absolute -bottom-32 -left-10 size-[520px] rounded-full opacity-30 blur-3xl" style={{ background: 'radial-gradient(#70e9f0,transparent 70%)' }} />
        <div className="relative flex h-full flex-col justify-end p-14 text-white">
          <h2 className="max-w-md text-[44px] leading-[1.05]" style={{ letterSpacing: '-0.035em' }}>One harbor for every open model.</h2>
          <p className="mt-4 max-w-md text-[17px] text-white/60">Run, tune and scale open-source AI with an OpenAI-compatible API.</p>
        </div>
      </div>
    </div>
  );
}
