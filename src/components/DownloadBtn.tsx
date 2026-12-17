'use client';
import { createClient } from '@/lib/supabase/client';
export default function DownloadBtn({ path, label = 'Download' }: { path: string; label?: string }) {
  return <button className="btn-soft !h-8" onClick={async () => { const { data } = await createClient().storage.from('datasets').createSignedUrl(path, 60); if (data) window.open(data.signedUrl, '_blank'); }}>{label}</button>;
}
