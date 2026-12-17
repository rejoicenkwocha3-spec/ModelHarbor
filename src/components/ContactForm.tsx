'use client';
import { useState } from 'react';
import { useSearchParams } from 'next/navigation';

export default function ContactForm() {
  const sp = useSearchParams();
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle');
  const [err, setErr] = useState('');
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState('sending'); setErr('');
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) });
    if (r.ok) setState('ok'); else { setState('err'); setErr((await r.json().catch(() => ({}))).error || 'Something went wrong.'); }
  }
  if (state === 'ok') return <div className="card p-10 text-center"><h3 className="text-[28px]">Thank you! Your submission has been received.</h3><p className="mt-2 text-black/60">We’ll get back to you by email shortly.</p></div>;
  return (
    <form onSubmit={onSubmit} className="card space-y-5 p-6 md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div><label className="label" htmlFor="name">Name</label><input id="name" name="name" required maxLength={120} className="input" /></div>
        <div><label className="label" htmlFor="email">Work email</label><input id="email" name="email" type="email" required maxLength={200} className="input" /></div>
        <div><label className="label" htmlFor="company">Company</label><input id="company" name="company" maxLength={160} className="input" /></div>
        <div><label className="label" htmlFor="topic">Topic</label>
          <select id="topic" name="topic" defaultValue={sp.get('topic') ?? 'Sales'} className="input">{['Sales', 'GPU clusters', 'Dedicated inference', 'Provisioned throughput', 'Support', 'Careers', 'Press', 'Other'].map((t) => <option key={t}>{t}</option>)}</select></div>
      </div>
      <div><label className="label" htmlFor="message">How can we help?</label><textarea id="message" name="message" required minLength={5} maxLength={4000} rows={6} className="input h-auto py-3" defaultValue={sp.get('role') ? `Role of interest: ${sp.get('role')}\n` : ''} /></div>
      {/* honeypot */}<input name="website" tabIndex={-1} autoComplete="off" className="hidden" />
      {state === 'err' && <p role="alert" className="text-[14px] text-red-600">{err}</p>}
      <button className="btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Submit'}</button>
    </form>
  );
}
