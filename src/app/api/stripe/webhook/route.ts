import { createHmac, timingSafeEqual } from 'crypto';
import { adminClient } from '@/lib/supabase/admin';
import { planByAmountCents } from '@/data/site';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** Verifies Stripe's signature header (t=…,v1=…) over the raw body. */
function verify(raw: string, header: string | null, secret: string) {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(',').map((p) => p.split('=') as [string, string]));
  const t = parts.t, v1 = header.split(',').filter((p) => p.startsWith('v1=')).map((p) => p.slice(3));
  if (!t || !v1.length || Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const exp = createHmac('sha256', secret).update(`${t}.${raw}`).digest('hex');
  return v1.some((sig) => sig.length === exp.length && timingSafeEqual(Buffer.from(sig), Buffer.from(exp)));
}

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET, sb = adminClient();
  if (!secret || !sb) return Response.json({ error: 'Webhook not configured (STRIPE_WEBHOOK_SECRET / SUPABASE_SERVICE_ROLE_KEY).' }, { status: 503 });
  const raw = await req.text();
  if (!verify(raw, req.headers.get('stripe-signature'), secret)) return Response.json({ error: 'Invalid signature' }, { status: 400 });
  const event = JSON.parse(raw);
  const obj = event.data?.object ?? {};

  if (event.type === 'checkout.session.completed' && obj.payment_status === 'paid') {
    const userId: string | undefined = obj.client_reference_id;
    const plan = planByAmountCents[obj.amount_total as number];
    if (!userId || !/^[0-9a-f-]{36}$/i.test(userId) || !plan || plan === 'free') return Response.json({ received: true, ignored: 'unmapped session' });
    const { error } = await sb.from('subscriptions').upsert({ user_id: userId, plan, status: 'active', amount_cents: obj.amount_total, stripe_session_id: obj.id, stripe_customer: obj.customer ?? null }, { onConflict: 'stripe_session_id' });
    if (error) return Response.json({ error: error.message }, { status: 500 });
    await sb.from('notifications').insert({ user_id: userId, title: `${plan[0].toUpperCase() + plan.slice(1)} plan activated`, body: 'Payment confirmed. Your new credits and limits are live.' });
  }
  if (event.type === 'customer.subscription.deleted' && obj.customer) {
    await sb.from('subscriptions').update({ status: 'canceled' }).eq('stripe_customer', obj.customer);
  }
  return Response.json({ received: true });
}
