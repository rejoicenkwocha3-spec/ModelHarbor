export const PageTitle = ({ title, sub, children }: { title: string; sub?: string; children?: React.ReactNode }) => (
  <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-[34px]" style={{ letterSpacing: '-0.03em' }}>{title}</h1>{sub && <p className="mt-1 max-w-2xl text-black/55">{sub}</p>}</div>{children}</div>
);
export const Panel = ({ title, children, className = '' }: { title?: string; children: React.ReactNode; className?: string }) => (
  <section className={`card p-5 md:p-6 ${className}`}>{title && <h2 className="mono mb-4 text-black/50">{title}</h2>}{children}</section>
);
export const Stat = ({ k, v, sub }: { k: string; v: string; sub?: string }) => (
  <div className="card p-5"><div className="mono text-black/45">{k}</div><div className="mt-2 text-[34px] font-medium leading-none tracking-[-0.03em]">{v}</div>{sub && <div className="mt-2 text-[13px] text-black/50">{sub}</div>}</div>
);
export const Empty = ({ children }: { children: React.ReactNode }) => <div className="rounded-md border border-dashed border-black/15 p-8 text-center text-[15px] text-black/50">{children}</div>;
export const StatusPill = ({ s }: { s: string }) => {
  const c = ({ completed: 'bg-green-100 text-green-800', active: 'bg-green-100 text-green-800', running: 'bg-blue-100 text-blue-800', queued: 'bg-neutral-100 text-neutral-700', pending: 'bg-amber-100 text-amber-800', failed: 'bg-red-100 text-red-800', canceled: 'bg-red-100 text-red-800', approved: 'bg-green-100 text-green-800' } as Record<string, string>)[s] ?? 'bg-neutral-100';
  return <span className={`mono rounded px-2 py-1 text-[10px] ${c}`}>{s}</span>;
};
export const money = (n: number) => `$${n.toFixed(n < 1 ? 4 : 2)}`;
export const when = (d: string) => new Date(d).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
