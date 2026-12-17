'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function SettingsForms({ uid, name, company, org }: { uid: string; name: string; company: string; org: string }) {
  const sb = createClient(); const r = useRouter(); const [m, setM] = useState<{ k: string; t: string; e?: boolean } | null>(null);
  const say = (k: string, t: string, e = false) => setM({ k, t, e });
  async function profile(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); const f = new FormData(e.currentTarget);
    const { error } = await sb.from('profiles').update({ full_name: String(f.get('name')), company: String(f.get('company')) }).eq('id', uid); say('p', error ? error.message : 'Saved.', !!error); r.refresh(); }
  async function pass(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); const f = new FormData(e.currentTarget);
    const { error } = await sb.auth.updateUser({ password: String(f.get('pw')) }); say('w', error ? error.message : 'Password updated.', !!error); if (!error) (e.target as HTMLFormElement).reset(); }
  async function orgSave(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); const n = String(new FormData(e.currentTarget).get('org')).trim(); if (!n) return;
    const { data: ex } = await sb.from('organizations').select('id').eq('owner_id', uid).maybeSingle();
    const res = ex ? await sb.from('organizations').update({ name: n }).eq('id', ex.id) : await sb.from('organizations').insert({ name: n, owner_id: uid }).select('id').single();
    if (!ex && !res.error && res.data) await sb.from('org_members').insert({ org_id: (res.data as { id: string }).id, user_id: uid, role: 'owner' });
    say('o', res.error ? res.error.message : 'Organization saved.', !!res.error); r.refresh(); }
  const Msg = ({ k }: { k: string }) => m?.k === k ? <p role={m.e ? 'alert' : undefined} className={`text-[14px] ${m.e ? 'text-red-600' : 'text-green-700'}`}>{m.t}</p> : null;
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <form onSubmit={profile} className="card space-y-4 p-5"><h2 className="mono text-black/50">Profile</h2><div><label className="label" htmlFor="sn">Full name</label><input id="sn" name="name" defaultValue={name} className="input" /></div><div><label className="label" htmlFor="sc">Company</label><input id="sc" name="company" defaultValue={company} className="input" /></div><Msg k="p" /><button className="btn">Save profile</button></form>
      <form onSubmit={orgSave} className="card space-y-4 p-5"><h2 className="mono text-black/50">Organization</h2><div><label className="label" htmlFor="so">Organization name</label><input id="so" name="org" defaultValue={org} maxLength={80} className="input" required /></div><Msg k="o" /><button className="btn">Save organization</button></form>
      <form onSubmit={pass} className="card space-y-4 p-5"><h2 className="mono text-black/50">Password</h2><div><label className="label" htmlFor="pw">New password</label><input id="pw" name="pw" type="password" minLength={8} required className="input" autoComplete="new-password" /></div><Msg k="w" /><button className="btn">Update password</button></form>
    </div>
  );
}
