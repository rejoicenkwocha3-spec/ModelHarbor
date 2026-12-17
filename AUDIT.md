# Reference audit, implementation checklist & QA report

Reference: together.ai (inspected: homepage, /pricing, /models, /customers, /about-us HTML, the site's published CSS design tokens, full nav/footer link inventory, and the owner-supplied screenshots). Brand, logo, copy, artwork and data are original to ModelHarbor.

## Design tokens taken from the reference
Dark navy `#010120`; accents purple `#caaef5/#bdbbff/#ede4fc`, cyan `#70e9f0/#c8f6f9`, pink `#f7b0df`, orange `#fc4c02`, magenta `#ef2cc1`; headings weight 500 with negative tracking; **uppercase monospace** buttons/labels (`.btn`: 2.5em high, radius .25em, black); floating white rounded nav bar + separate CTA bar; dropdown cards `0 4px 10px #0101201a`. Fonts: the reference uses proprietary *The Future* / *PP Neue Montreal Mono*; Figtree and DM Mono are used as open look-alikes.

## Homepage section-by-section (reference order → ModelHarbor)
1. Announcement pill + hero headline + sub + two buttons + 3-D artwork with three callouts → ✅ (SVG artwork, original)
2. "Trusted by" logo marquee → ✅ replaced by an honest **"Works with"** compatibility marquee (no fabricated customers)
3. Models headline + two counter-scrolling rows of model cards + Browse/Try buttons → ✅
4. "The Platform" – 3 tabs (Inference / Compute / Model shaping), accordion list, gradient panel with code card → ✅ (code card is a real snippet, not a mockup screenshot)
5. Dark "Grounded in research" – 4 linked cards with connectors, topics row → ✅
6. "AI natives build on…" customer cards → ✅ as use-case cards
7. "What's new" – large post + three stacked posts → ✅
8. Closing CTA band + 7-column footer → ✅

## Page inventory (reference → status)
| Reference page | Status |
|---|---|
| `/` `/pricing` `/models` `/models/[slug]` `/models-providers/[slug]` | ✅ (pricing has 8 tabs + category sub-tabs; 32 models) |
| 7 Inference pages incl. Link & Polymorphic (as *Adaptive Inference*) | ✅ |
| GPU Clusters, Sandbox, Managed Storage, Accelerated Compute, 6 GPU detail pages | ✅ |
| Post-Training, Fine-Tuning | ✅ (+ working console workflow) |
| Research, Research blog + posts, Blog + posts | ✅ (12 research + 6 blog original articles; the reference has 100+) |
| Docs, Demos, Cookbooks, Open-source AI, Events, ROI calculator, Playground | ✅ (calculator and playground are functional) |
| Customers + customer pages | ◐ shown as **use cases**; no real customer stories exist to publish |
| `/solutions/voice`, Startup Accelerator, Support, About, Careers, Press, Contact sales, Privacy/Terms/Cookies | ✅ |
| "Together Chat", "Which LLM to use" (dropdown-only items) | ❌ not built (Playground covers chat) |
| Reference sign-in / dashboard (not publicly inspectable) | built from the product's described structure: top-tab console |

## Owner instructions applied
* **Logo:** the supplied sailboat logo (white background removed → transparent PNG) is used in header, footer, auth pages, favicon, OG image.
* **No "request a demo"** anywhere. **No product mockups** (the reference's dashboard screenshot is replaced by a live code card).
* **No "Get started" / "Sign in" buttons** in the header or hero. Because the app still needs authentication, `/login`, `/signup` remain fully functional and are reachable from the footer **Account** column, pricing plan buttons, `/dashboard` redirects, and the Billing flow. If you meant something different, it's a one-line change in `src/components/Header.tsx`.
* Payment links and prices ($47 / $57 / $97) wired to Starter / Growth / Scale.

## QA performed (what was actually run)
| Check | Result |
|---|---|
| `next build` (118 static pages) + `tsc --noEmit` | ✅ pass |
| `npm test` – metering maths, SSE streaming metering, 402/429/400/503 paths, key hashing (mock OpenAI-compatible upstream) | ✅ 16/16 |
| `supabase/schema.sql` applied twice to a local Postgres 16 with Supabase-style stubs | ✅ idempotent |
| RLS tests as real roles: users can't read/write others' rows; forged `subscriptions` insert blocked; anon limited to contact-form insert; key RPCs; storage folder isolation; plan flips only after a service-side payment record | ✅ |
| Stripe webhook over HTTP: no/wrong/tampered/stale signature → 400; valid → accepted; unmapped/unpaid → ignored | ✅ |
| 48 public routes return 200; `/dashboard`, `/admin` redirect to `/login`; 404 page | ✅ |
| Visual comparison (desktop 1440 & 1180, mobile 390): home, pricing, product page against reference screenshots | ✅ matched in composition, palette, type system |

## Known limitations — please read
1. **Supabase schema must be applied by you.** I only had the public anon key; the live project currently has no tables. Until `supabase/schema.sql` is run, auth works but dashboard, API keys and contact form will error. Live end-to-end auth/DB flows were therefore **not** exercised against your project (logic was verified locally as above).
2. **AI needs a provider key.** No Gemini/upstream key was supplied, so live generations were not run. Without a key the API/playground return an explicit 503. All catalog model IDs route to *one* configured upstream model (shown in `x-served-by` and in the playground footer) — ModelHarbor does not itself host the 32 listed models.
3. **Stripe:** links are test-mode. Plans activate only via the webhook, which needs `STRIPE_WEBHOOK_SECRET` + `SUPABASE_SERVICE_ROLE_KEY`; neither was supplied. Plan is inferred from the paid amount ($47/$57/$97) — change prices in Stripe and you must update `planByAmountCents`. "per month" billing is assumed; confirm your links are recurring monthly.
4. **No GPU backend.** Fine-tuning jobs and GPU cluster requests are validated, stored and visible to admins (`/admin`), but nothing trains or provisions automatically. Batch inference *is* real (up to 500 requests per batch, runs in the Node process).
5. **Prices, plan credits, plan names and GPU rates are placeholders** I chose (`src/data/*`); legal pages are templates for counsel to review.
6. Dashboard screens were type-checked and compile but were not visually screenshotted (they require a logged-in session). Tablet breakpoints were checked only for the homepage.
