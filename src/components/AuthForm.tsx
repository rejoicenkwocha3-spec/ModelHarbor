'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

type Mode = 'login' | 'signup' | 'forgot' | 'reset';
const copy = { login: ['Log in', 'Welcome back'], signup: ['Create account', 'Create your account'], forgot: ['Send reset link', 'Reset your password'], reset: ['Update password', 'Choose a new password'] } as const;

export default function AuthForm({ mode }: { mode: Mode }) {
  const sp = useSearchParams();
  const next = sp.get('next') || (sp.get('plan') ? `/dashboard/billing?plan=${sp.get('plan')}` : '/dashboard');
  const [busy, setBusy] = useState(false); const [msg, setMsg] = useState<{ t: 'err' | 'ok'; m: string } | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setMsg(null);
    const f = new FormData(e.currentTarget); const email = String(f.get('email') ?? ''), password = String(f.get('password') ?? '');
    const sb = createClient(); const origin = window.location.origin;
    try {
      if (mode === 'login') {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error; window.location.assign(next.startsWith('/') ? next : '/dashboard');
      } else if (mode === 'signup') {
        const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: String(f.get('name') ?? '') }, emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}` } });
        if (error) throw error;
        if (data.session) window.location.assign(next); else setMsg({ t: 'ok', m: 'Check your email to confirm your account, then log in.' });
      } else if (mode === 'forgot') {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` });
        if (error) throw error; setMsg({ t: 'ok', m: 'If that email exists, a reset link is on its way.' });
      } else {
        const { error } = await sb.auth.updateUser({ password });
        if (error) throw error; window.location.assign('/dashboard');
      }
    } catch (err) { setMsg({ t: 'err', m: err instanceof Error ? err.message : 'Something went wrong' }); }
    setBusy(false);
  }
  return (
    <form onSubmit={submit} className="space-y-5">
      <h1 className="text-[38px]" style={{ letterSpacing: '-0.035em' }}>{copy[mode][1]}</h1>
      {mode === 'signup' && <div><label className="label" htmlFor="name">Full name</label><input id="name" name="name" required className="input" autoComplete="name" /></div>}
      {mode !== 'reset' && <div><label className="label" htmlFor="email">Email</label><input id="email" name="email" type="email" required className="input" autoComplete="email" /></div>}
      {mode !== 'forgot' && <div><label className="label" htmlFor="password">{mode === 'reset' ? 'New password' : 'Password'}</label><input id="password" name="password" type="password" required minLength={8} className="input" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} /></div>}
      {msg && <p role="alert" className={`rounded-md p-3 text-[14px] ${msg.t === 'err' ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-800'}`}>{msg.m}</p>}
      <button className="btn w-full" disabled={busy}>{busy ? 'Please wait…' : copy[mode][0]}</button>
      <div className="space-y-2 text-[14px] text-black/60">
        {mode === 'login' && <><div><Link href="/forgot-password" className="underline">Forgot your password?</Link></div><div>New here? <Link href="/signup" className="underline">Create an account</Link></div></>}
        {mode === 'signup' && <div>Already have an account? <Link href="/login" className="underline">Log in</Link></div>}
        {mode === 'forgot' && <div><Link href="/login" className="underline">Back to log in</Link></div>}
      </div>
    </form>
  );
}
