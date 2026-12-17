# ModelHarbor

A full-stack platform for running, tuning and scaling open-source AI models — public marketing site + authenticated console + OpenAI-compatible API.

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 3 · Supabase (Auth, Postgres, Storage, RLS) · Stripe Payment Links · Gemini or any OpenAI-compatible upstream.

## What is in the box

| Area | Routes |
|---|---|
| Marketing | `/`, `/pricing`, `/models`, `/models/[slug]`, `/models-providers/[slug]`, 15 product pages (`/serverless-inference`, `/batch-inference`, `/provisioned-throughput`, `/dedicated-model-inference`, `/dedicated-container-inference`, `/link`, `/polymorphic-inference`, `/gpu-clusters`, `/sandbox`, `/managed-storage`, `/accelerated-compute`, `/post-training`, `/fine-tuning`, `/switch-to-open-models`, `/startup-accelerator`), `/solutions/voice`, `/gpu/[slug]` ×6, `/research`, `/research-blog[/slug]`, `/blog[/slug]`, `/customers[/slug]`, `/docs`, `/demos`, `/cookbooks`, `/events`, `/open-model-roi-calculator`, `/support`, `/about-us`, `/careers`, `/press`, `/contact-sales`, legal pages |
| Auth | `/login`, `/signup`, `/forgot-password`, `/reset-password`, `/auth/callback`, sign-out; middleware protects `/dashboard` and `/admin` |
| Console | `/dashboard` (overview), `/playground` (streaming chat, saved history), `/models`, `/batch` (real async batch runner), `/fine-tuning` (validated dataset upload + job queue), `/clusters` (capacity requests), `/storage` (private files), `/usage` (30-day charts), `/api-keys`, `/billing`, `/settings`, `/notifications` |
| API | `POST /api/v1/chat/completions` (OpenAI-compatible, streaming), `GET /api/v1/models`, `POST /api/chat` (session-authed playground), `/api/batch`, `/api/keys`, `/api/contact`, `/api/stripe/webhook` |
| Admin | `/admin` (emails in `ADMIN_EMAILS`): contact inbox, approve cluster requests, update fine-tune status, manually grant a plan |

## Quick start

```bash
npm install
cp .env.example .env.local      # fill in values
# 1. Supabase → SQL Editor → paste & run supabase/schema.sql   (idempotent)
npm run dev                     # http://localhost:3000
npm test                        # metering / rate-limit / streaming tests
```

## Environment variables
See `.env.example` — every variable is documented there. Only `NEXT_PUBLIC_*` values reach the browser; `SUPABASE_SERVICE_ROLE_KEY`, `STRIPE_WEBHOOK_SECRET`, `GEMINI_API_KEY` and `UPSTREAM_*` are server-only.

## How the pieces work

* **Billing is verified, not assumed.** Pricing buttons send logged-in users to the Stripe Payment Link with `client_reference_id=<user id>`. A plan is only activated when Stripe calls `/api/stripe/webhook` (HMAC signature verified, 5-minute tolerance) with `payment_status=paid`; the amount maps to a plan (`$47 Starter`, `$57 Growth`, `$97 Scale` — see `src/data/site.ts`). A redirect alone never changes access.
* **Metering is deterministic.** Cost = tokens × per-1M list price from `src/data/models.ts`, recorded per request in `usage_events`. Plan credits, requests/minute and key limits come from `planLimits` and are enforced on both the API and the playground (402 / 429).
* **API keys** are `mh_live_…`, shown once, stored only as SHA-256 hashes. The public API authenticates through `SECURITY DEFINER` RPCs (`verify_api_key`, `log_api_usage`) so it works with just the anon key.
* **AI upstream.** `UPSTREAM_BASE_URL`/`UPSTREAM_API_KEY` (any OpenAI-compatible host) takes priority; otherwise `GEMINI_API_KEY` uses Google's OpenAI-compatible endpoint. With neither set the API returns `503` with an explicit message — it never fabricates answers. Every response carries `x-served-by` so you can see which real model produced it.
* **Row Level Security** on every table; Storage bucket `datasets` is private with per-user folders.

## Customising
* Models & prices: `src/data/models.ts` · Plans/limits/nav/footer: `src/data/site.ts` · Product page copy: `src/data/products.ts` · Blog/research/use cases: `src/data/content.ts` · GPU & fine-tune prices: `src/data/pricing.ts`.

## Documents
* `DEPLOY_HOSTINGER.md` — step-by-step deployment.
* `AUDIT.md` — reference audit, implementation checklist, QA results and **known limitations** (read this).
