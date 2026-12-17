# Deploying ModelHarbor on Hostinger (Node.js hosting)

This project is configured for Hostinger's **Node.js Web App / Business+ Node hosting** — not Vercel. It starts through `server.js` (a plain Node entry that reads Hostinger's `PORT`).

## 0. One-time Supabase setup
1. Supabase dashboard → **SQL Editor** → run `supabase/schema.sql` (safe to re-run).
2. **Authentication → URL Configuration:** set *Site URL* to your domain (`https://your-domain.com`) and add `https://your-domain.com/auth/callback` to *Redirect URLs*.
3. **Authentication → Providers → Email:** keep "Confirm email" on for production. For quick testing you may turn it off.
4. **Project Settings → API:** copy the `service_role` key (server-only — never commit it).

## 1. Create the app in hPanel
1. hPanel → **Websites → Add website → Node.js Apps** → *Import Git repository* → authorise GitHub → choose `rejoicenkwocha3-spec/ModelHarbor`, branch `main` (or the branch you deploy from).
2. Settings Hostinger asks for:
   * **Framework preset:** Next.js (or "Other")
   * **Node version:** 22.x (20+ works)
   * **Install command:** `npm ci`
   * **Build command:** `npm run build`
   * **Start command:** `npm start`
   * **Entry file:** `server.js`
3. **Environment variables** (hPanel → app → *Environment variables*) — copy every key from `.env.example`:

| Variable | Required | Notes |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | yes | `https://your-domain.com` |
| `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` | yes | from Supabase |
| `NEXT_PUBLIC_STRIPE_LINK_STARTER/GROWTH/SCALE` | yes | your three Payment Links |
| `SUPABASE_SERVICE_ROLE_KEY` | for payments, admin, contact inbox | server-only |
| `STRIPE_WEBHOOK_SECRET` | for payments | from step 4 |
| `GEMINI_API_KEY` *or* `UPSTREAM_BASE_URL`+`UPSTREAM_API_KEY` | for AI | without one the playground/API return a clear 503 |
| `ADMIN_EMAILS` | for `/admin` | comma-separated |

   `NEXT_PUBLIC_*` values are inlined at **build** time — set them *before* the first build, and redeploy after changing them.
4. Deploy. Hostinger runs install → build → start.

## 2. Domain & SSL
Attach your domain in hPanel; enable the free SSL certificate (HTTPS is required for Supabase auth cookies and Stripe webhooks).

## 3. Stripe webhook (required for plans to activate)
Stripe → **Developers → Webhooks → Add endpoint**
* URL: `https://your-domain.com/api/stripe/webhook`
* Events: `checkout.session.completed`, `customer.subscription.deleted`
* Copy the *Signing secret* (`whsec_…`) into `STRIPE_WEBHOOK_SECRET`, then restart the app.

Your Payment Links are in **test mode**: use card `4242 4242 4242 4242`. Switch to live links + a live webhook secret to take real payments. Optionally set each link's *After payment → redirect* to `https://your-domain.com/dashboard/billing?paid=1`.

## 4. Smoke test after deploy
1. Open `/` and `/pricing`.
2. Sign up, confirm email, log in → `/dashboard`.
3. Create an API key, then:
   `curl https://your-domain.com/api/v1/chat/completions -H "Authorization: Bearer mh_live_…" -H "Content-Type: application/json" -d '{"model":"glm-5-3","messages":[{"role":"user","content":"hi"}]}'`
4. Buy a plan with the test card → within ~1 min Billing shows the new plan.

## Troubleshooting
* **Build fails on `NEXT_PUBLIC_…` undefined:** add the variables before building.
* **Login loops / cookies not saved:** domain must be served over HTTPS and match *Site URL* in Supabase.
* **`Key verification failed` from the API:** `supabase/schema.sql` has not been run on this project.
* **402 on first request:** the free plan includes $1 of credits per month; upgrade or raise `planLimits.free.credits` in `src/data/site.ts`.
* **Long batch jobs:** batches run inside the Node process; keep the app on a plan that doesn't sleep idle workers.
