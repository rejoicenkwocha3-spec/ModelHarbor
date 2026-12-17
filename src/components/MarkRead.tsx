'use client';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
export default function MarkRead() { const r = useRouter(); return <button className="btn-soft" onClick={async () => { await createClient().from('notifications').update({ read: true }).eq('read', false); r.refresh(); }}>Mark all read</button>; }
