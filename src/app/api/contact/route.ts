import { z } from 'zod';
import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { adminClient } from '@/lib/supabase/admin';

const schema = z.object({
  name: z.string().trim().min(1).max(120), email: z.string().trim().email().max(200),
  company: z.string().trim().max(160).optional().default(''), topic: z.string().trim().max(80).optional().default('Sales'),
  message: z.string().trim().min(5).max(4000), website: z.string().optional(),
});
export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Please check the form: ' + parsed.error.issues[0]?.message }, { status: 400 });
  const { website, ...row } = parsed.data;
  if (website) return NextResponse.json({ ok: true }); // bot
  const sb = adminClient() ?? (await createClient());
  const { error } = await sb.from('contact_messages').insert(row);
  if (error) return NextResponse.json({ error: 'Could not save your message. Please email us directly.' }, { status: 500 });
  return NextResponse.json({ ok: true });
}
