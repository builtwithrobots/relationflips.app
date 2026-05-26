# RelationFlips Refactor — TODOs

Living checklist for the "remove early-adopter gate, promote EA landing to live `/`, let everyone drop in" refactor. Work top-to-bottom; each phase is independently shippable. Check items off as we go so nothing is lost across sessions.

## Decisions locked in

- `/waitlist` → **301 redirect to `/`** (preserve SEO + inbound links)
- Early Adopter program → **dropped completely** (see Phase 0 safety step)
- Post-auth destination → **onboarding flow → `/dashboard`**
- Entry model → **free tier, upgrade later**

## Open decisions (resolve before the phase that needs them)

- [ ] Free-tier limits — how many flips/sessions, which Foundations unlocked, any per-week cap? *(needed by Phase 6)*
- [ ] Onboarding flow steps — welcome, profile, partner invite, first session prompt? *(needed by Phase 5)*
- [ ] Pricing post-EA — what does the live `Pricing` page advertise (Standard one-time? Plus subscription? both?) *(needed by Phase 2)*
- [ ] Announcement banner — keep `EarlyAdopterBanner` slot as a generic env-driven announcement, or remove entirely? *(needed by Phase 2)*

---

## Phase 0 — Safety net before destructive work

- [ ] Confirm whether any production users have `is_early_adopter = true` in Supabase (`select count(*) from profiles where is_early_adopter`).
- [ ] If yes: export EA roster to CSV (clerk id, email, ea number, joined_at, stripe customer id) and commit to `docs/archive/early-adopter-roster.csv` (or store off-repo if PII).
- [ ] Document refund/honoring decision in `docs/archive/EARLY_ADOPTER_WINDDOWN.md` so the audit trail exists even after columns are dropped.
- [ ] Archive Stripe product/price for early adopter ($15.99, `price_1SzTEsEmTvwe1j5YkvSzEMTs`) so no stale link can create a new purchase. (Manual step in Stripe dashboard.)
- [ ] Snapshot current `main` branch tag (`pre-refactor-YYYYMMDD`) for easy rollback.

## Phase 1 — Promote EA landing to `/` and open the gate

Goal: visitors hitting `/` see today's `/waitlist` content. Auth gate stops blocking the site.

- [ ] Move body of `app/waitlist/page.tsx` into `app/page.tsx` (keep section components).
- [ ] Update SEO metadata in `app/page.tsx`: `canonical` → `https://relationflips.app/`, `openGraph.url` → `/`, retitle off "Join the Waitlist."
- [ ] Add 301 redirect from `/waitlist` → `/` (in `next.config.js` `redirects()`).
- [ ] Delete `app/waitlist/page.tsx`.
- [ ] Rewrite `middleware.ts`:
  - [ ] Remove `/` → `/waitlist` redirect (lines 164–179).
  - [ ] Remove global admin-only restriction (lines 234–256).
  - [ ] Trim `isPublicRoute` to real marketing routes; drop `/waitlist`, `/api/auth/ip-check`.
  - [ ] Remove `isLaunchUpdatesRoute`, `isEarlyAdopterRoute` matchers.
  - [ ] Remove `/api/admin/fix-early-adopter` from `isUserApiRoute`.
  - [ ] Strip disabled `checkIPWhitelist` / `getClientIp` helpers and the `IP_WHITELIST` env.
  - [ ] Bump version header + changelog comment.
- [ ] Delete `app/launch-updates/` route entirely.
- [ ] Delete `app/blocked/` and `app/site-login/` if they exist only to serve the pre-release gate (verify first).
- [ ] Smoke test: logged-out visitor → sees new `/`; auth'd non-admin → no longer trapped in `/launch-updates`.

## Phase 2 — Strip Early Adopter from the marketing surface

Goal: `/` no longer mentions "early adopter," $15.99, sandbox timelines, or other dated copy.

- [ ] Replace `components/landing/EarlyAdopterPackage.tsx` with a real pricing/CTA section (or delete and let `FinalCTA` carry it).
- [ ] Rewrite `components/landing/FinalCTA.tsx` to point at sign-up / pricing instead of EA Stripe checkout.
- [ ] Rewrite `components/landing/TimelineSection.tsx` — remove "TODAY / Jan 15 / Feb 1 / Community Deck" timeline. Keep or repurpose framing.
- [ ] Remove `EarlyAdopterBanner` mount from `app/layout.tsx`. Delete `components/landing/EarlyAdopterBanner.tsx` (or keep file as a generic announcement banner — see open decision).
- [ ] Grep for `early adopter`, `Early Adopter`, `$15.99`, `EARLY_ADOPTER` in `components/` and `app/` and clean any leftover copy.
- [ ] Update `/pricing` page to reflect the post-refactor pricing model (depends on pricing decision).

## Phase 3 — Rip EA from the API + webhook surface

Goal: no code path can mint a new early adopter, and nothing reads the EA flag.

- [ ] Delete `app/api/checkout/early-adopter/route.ts`.
- [ ] Delete `app/api/admin/fix-early-adopter/route.ts`.
- [ ] Remove the `early_adopter` branch from `app/api/webhooks/stripe/route.ts` (~lines 143–178). Make sure other product branches still work.
- [ ] Strip EA fields from `app/api/user/status/route.ts` (lines ~40–42, ~154–156).
- [ ] Delete `hooks/useEarlyAdopterStatus.ts`.
- [ ] Grep for `useEarlyAdopterStatus`, `is_early_adopter`, `early_adopter_number`, `early_adopter_joined_at` and remove all call sites.
- [ ] Remove `/api/sessions/create-standard` and `/api/questions/sandbox` from `isUserApiRoute` if they were sandbox-only.

## Phase 4 — Retire the sandbox / decide its future

Goal: `/flipsession-beta` either becomes the real product surface or goes away.

- [ ] Decide: fold into `/dashboard`, rename to `/flip-session`, or delete?
- [ ] If kept: remove the EA gate in the page; replace with "is authenticated" (+ paywall check where appropriate).
- [ ] Update any internal links pointing at `/flipsession-beta`.
- [ ] Update navigation / dashboard CTAs accordingly.

## Phase 5 — Auth flow + onboarding

Goal: a brand-new visitor can sign up, get oriented, and reach `/dashboard` in a usable state.

- [ ] Set Clerk `afterSignInUrl` / `afterSignUpUrl` to `/onboarding` (new route) or `/dashboard` if onboarding is deferred.
- [ ] Audit `app/sign-in` and `app/sign-up` for hard-coded `redirect_url` defaults still pointing at `/launch-updates`.
- [ ] Build `app/onboarding/` route — minimum: welcome screen + "Go to dashboard" button. Iterate from there based on onboarding-steps decision.
- [ ] Ensure `/dashboard` renders cleanly for a user with `purchased_products = []` (no crash, no "you must be an early adopter" walls).
- [ ] Update first-run hooks/triggers in `app/api/user/*` so profile is created with sane defaults on first auth.

## Phase 6 — Free-tier product model

Goal: an unpaid signed-in user has a real (limited) experience instead of bouncing off paywalls everywhere.

- [ ] Define free-tier feature matrix (open decision above).
- [ ] Add free-tier branches in `/api/user/status` and dashboard gating logic.
- [ ] Update `Pricing` + `FinalCTA` to pitch "Free to start, upgrade for X."
- [ ] Add upgrade prompts at the natural paywall boundaries (e.g. when free flips are exhausted).

## Phase 7 — Database cleanup

Goal: schema no longer reflects the EA program.

- [ ] Migration: drop `is_early_adopter`, `early_adopter_number`, `early_adopter_joined_at` from `profiles` (along with their indexes from `supabase/migrations/20260211_add_early_adopter_columns.sql`).
- [ ] Audit `profiles` defaults so a freshly-created row is usable for a free-tier drop-in user.
- [ ] Drop any RLS policies or triggers that referenced EA columns (search `supabase/` for them).
- [ ] Regenerate Supabase TS types and update `types/`.

## Phase 8 — Env, config, and docs

- [ ] Remove `IP_WHITELIST` and any EA-specific Stripe price IDs from `.env.example` and Vercel project env.
- [ ] Archive (don't delete) `EARLY_ADOPTER_SETUP.md`, `docs/launch/EARLY_ADOPTER_MANAGEMENT.md`, `PRE-LAUNCH-EXECUTION.md` under `docs/archive/`.
- [ ] Update `README.md` to describe the live-site model (no admin gate, no EA program, free tier).
- [ ] Update `CLAUDE_MASTER_GUIDE.md` similarly.
- [ ] Delete or archive `CHECK_PROFILES_TABLE.sql`, `EARLY_ADOPTER_SETUP.md` from repo root if no longer relevant.

## Phase 9 — Verification

- [ ] Typecheck + lint clean.
- [ ] Grep audit (these should return zero hits in `app/`, `components/`, `hooks/`, `lib/`):
  - [ ] `early_adopter`
  - [ ] `earlyAdopter`
  - [ ] `EarlyAdopter`
  - [ ] `flipsession-beta` *(unless intentionally kept)*
  - [ ] `launch-updates`
  - [ ] `IP_WHITELIST`
- [ ] Manual smoke tests:
  - [ ] Logged-out visitor → `/` renders, no redirect loop.
  - [ ] Sign-up flow → lands in onboarding/dashboard, not `/launch-updates`.
  - [ ] Existing admin → no regression on admin routes.
  - [ ] `/waitlist` → 301 to `/`.
  - [ ] Stripe webhook test event → no longer mints early adopters.
- [ ] Lighthouse / OG preview check on new `/` (since SEO metadata changed).

## Phase 10 — Ship

- [ ] Final PR with summary of EA wind-down + new entry model.
- [ ] Update any external announcements (changelog, social, email list) before merge.
- [ ] Tag release.

---

## Working notes (append below)

<!-- Use this section across sessions to drop context: branch we're on, blocked items, decisions made mid-flight, etc. -->

- 2026-05-26: Initial plan created. Branch: `claude/friendly-mccarthy-hm8jV`. Phase 0 not yet started.
- 2026-05-26: Renamed `CLAUDE_MASTER_GUIDE.md` → `CLAUDE.md`; split specialist content into `.claude/experts/{frontend,backend,ai-psychology,devops,governance}.md` (lazy-loaded). Always-on footprint cut from 411 → 107 lines. Original snapshot at `docs/archive/CLAUDE_MASTER_GUIDE_v4.1.md`. Stack facts corrected (Next.js 16, React 19, Tailwind 4).
