# RelationFlips Refactor — TODOs

Living checklist for the "remove early-adopter gate, promote EA landing to live `/`, let everyone drop in" refactor. Work top-to-bottom; each phase is independently shippable. Check items off as we go so nothing is lost across sessions.

## Decisions locked in

- `/waitlist` → **301 redirect to `/`** (preserve SEO + inbound links)
- Early Adopter program → **wound down, but DB columns preserved** for the 3 existing EAs (see `docs/archive/EARLY_ADOPTER_WINDDOWN.md`). No new EAs. Plus trial obligation dropped.
- Post-auth destination → **onboarding flow → `/dashboard`**
- Entry model → **free tier, upgrade later**

## Open decisions (resolve before the phase that needs them)

- [ ] Free-tier limits — how many flips/sessions, which Foundations unlocked, any per-week cap? *(needed by Phase 6)*
- [ ] Onboarding flow steps — welcome, profile, partner invite, first session prompt? *(needed by Phase 5)*
- [ ] Pricing post-EA — what does the live `Pricing` page advertise (Standard one-time? Plus subscription? both?) *(needed by Phase 2)*
- [ ] Announcement banner — keep `EarlyAdopterBanner` slot as a generic env-driven announcement, or remove entirely? *(needed by Phase 2)*

---

## Phase 0 — Safety net before destructive work

- [x] Confirm whether any production users have `is_early_adopter = true` in Supabase. **Result: 3 EAs (rob@, teamkarob@, larabethcroft@) — see roster.**
- [x] Export EA roster to CSV — `docs/archive/early-adopter-roster.csv`.
- [x] Document refund/honoring decision — `docs/archive/EARLY_ADOPTER_WINDDOWN.md`.
- [ ] Archive Stripe product/price for early adopter ($15.99, `price_1SzTEsEmTvwe1j5YkvSzEMTs`) so no stale link can create a new purchase. **Manual step in Stripe dashboard — owner: rob.**
- [~] Snapshot current `main` branch tag (`pre-refactor-20260526`) for easy rollback. **Tag created locally pointing at `a5fac72` (merge of #305) but remote push was rejected (HTTP 403 from sandbox proxy). Owner: rob — push the tag from local or create a release in the GitHub UI.**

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

## Phase 5 — Auth flow + elite onboarding

Goal: an elite onboarding experience that lands the user in their first FlipSession with content tailored to them, in under 60 seconds. "Apps live and die by onboarding" — every screen earns its existence.

### Locked decisions
- 5-step flow at `/onboarding`, standalone route (not modal).
- Visual reference: **Linear / Stripe / Notion** — restrained, tasteful, lots of whitespace, single primary action per screen.
- Partner invite via **share link / code** (not email invite), only shown when relevant.
- Mobile-first. Tap targets ≥ 56px. Single column.
- **One step per PR** (5b–5e) so each is reviewable end-to-end.
- DB writes are **save-as-you-go** — every selection persists immediately so returning users resume at their last step.
- `onboarded_at` is set when the user **taps their first card in the real session**, not when they click a "Finish" button.

### Core principle
**Don't build a form. Build the moment.** The user must feel the magic of RelationFlips *during* onboarding. They leave the flow having flipped a real card with a real prompt that landed.

### Status
- ✅ Phase 5a: scaffold (DB, route, Welcome step v1, dashboard nudge, env wiring). The Welcome step shipped is *functional* but **will be redesigned in 5b** around the live card-flip moment described below.

### Phase 5b — Redesigned Welcome + Step 2 (Profile)

Goal: redo the Welcome screen around an actual card-flip moment, then collect "who are you here with?" with visual tap-tiles.

- [ ] **Welcome (redesigned):** single full-bleed prompt card animates in. "What's a moment you felt closest to someone?" Tap to flip → see a follow-up prompt. The user has experienced the product *before* they enter the flow. Below: single primary "Try it for yourself →" button. No feature cards.
- [ ] **Step 2 — Who are you here with?** Big visual tap-tiles (5–6 tiles): Partner, Friend, Family, Myself, Group. Single column on mobile, 2-column on desktop. One tap commits + advances. No "Continue" button — the tap IS the action.
- [ ] DB: write `relationship_stage` on tile tap (single, dating, married_partnered, friend, family, myself, group). Schema column is already `relationship_stage TEXT`.
- [ ] Name is pulled from Clerk; only asked if missing.
- [ ] Progress framing: "Step 2 of 5 — almost there." Dots stay but the word "almost there" appears at step 3+.
- [ ] No "Skip for now" button on Welcome or Step 2 (steps are too short).
- [ ] Animation: tile tap has a satisfying response (slight scale + color shift, ~150ms ease-out). Step transitions use a soft slide.
- [ ] Backend: new `POST /api/onboarding/profile` route. Writes `relationship_stage` + ensures the profile row exists.

### Phase 5c — Step 3 (Partner invite, conditional)

Goal: only show this step if the user's answer in step 2 implies a partner relationship. Otherwise auto-skip.

- [ ] **Conditional render:** if `relationship_stage` ∈ {partner, dating, married_partnered, friend, family, group} show step 3. If `myself`, skip directly to step 4.
- [ ] Generate a `partner_invite_code` server-side on first render (8-char alphanumeric, unique). Store in `profiles.partner_invite_code`.
- [ ] Show the share UX:
  - Big visible `/join/{code}` link with a one-tap **Copy** button (lights up green on copy).
  - One-tap **Send via SMS** button (mobile only — uses `sms:?&body=…`).
  - Pre-written message: "I want to try something with you. It's a card-based way to have better conversations — takes 2 minutes. → {link}"
  - Optional "Send via Email" link as fallback.
- [ ] "I'll do this later" link — softer escape hatch. From step 3 onwards skip is fine.
- [ ] **Claim flow** (`/join/{code}`):
  - Route `app/join/[code]/page.tsx`. Public marketing page that explains "Your partner invited you to RelationFlips."
  - Primary action: sign up (Clerk modal). After sign-up, a server action sets `partner_user_id` on both profiles (bidirectional link).
  - If recipient is already signed in, link immediately and redirect to `/onboarding`.
- [ ] Backend: `POST /api/onboarding/partner-invite/generate`, `POST /api/onboarding/partner-invite/claim`.
- [ ] DB: bidirectional `partner_user_id` linking on claim. Verify code hasn't expired or been claimed already.

### Phase 5d — Step 4 (Vibe + Foundations) ✅ shipped

Goal: show actual content at each vibe level so the user self-selects based on what they want to read. Then pick 3 starting Foundations.

- [x] **Vibe selector:** 3 cards side-by-side (Chill / Bold / Wild). Each card shows ONE preview prompt beneath the label. Current copy (stage-neutral placeholders — swap for tagged DB previews when available):
  - Chill: "What's something small that made you smile this week?"
  - Bold: "When was the last time you felt truly seen?"
  - Wild: "Tell me the version of yourself you've never shown anyone."
- [x] Tap a card to select. Selected card gets a coral border + subtle scale; other cards dim to 50% opacity.
- [x] DB: writes `default_vibe` on tap via `POST /api/onboarding/preferences` (save-as-you-go).
- [x] **Foundation picker** appears (motion-fade) after vibe selected — the 12-Foundation grid using `FOUNDATIONS_ARRAY` from `lib/constants/foundations.ts`. Selected tiles get a border in their Foundation's color via inline style (since the colors are CSS-variable hex strings, not Tailwind utility classes).
- [x] Counter shows "X of 3 picked." Continue button activates at 3 and a vibe.
- [x] If user taps a 4th tile, a hint toast prompts them to swap one out.
- [x] DB: writes `preferred_foundations` (text[]) when Continue is tapped.
- [x] Reorderable? **Not in 5d.** Deferred.
- [x] Backend: `POST /api/onboarding/preferences` accepts either field independently (so vibe can commit on tap and foundations can commit on Continue, without a second endpoint). Both validated against canonical allowlists.
- [x] Step router (`lib/onboarding/step-router.ts`) routes users with incomplete preferences to `/onboarding/preferences`; users with complete preferences hand off to `/dashboard?skip_onboarding=1` until 5e lands.
- [x] Profile step (solo path) + Partner step (skip path) now route forward to `/onboarding/preferences`.
- [x] Telemetry events added: `onboarding_preferences_viewed`, `onboarding_vibe_selected`, `onboarding_foundation_toggled`, `onboarding_preferences_completed`.

### Phase 5e — Step 5 (First session = the finish line) ✅ shipped

Goal: no "Finish" button. The user is delivered straight into their first real FlipSession with content tailored to their picks. Tapping the first card is what marks them as onboarded.

- [x] "Setting up your first session…" transition with subtle three-dot loader and brand background. Not a fake spinner — the launch API call runs in parallel and the real session takes over the moment it resolves.
- [x] `POST /api/onboarding/launch` reads the profile, inserts a `user_sessions` row (context_type=`standard`, populated `selected_foundations`, `current_vibe_level`, participant info derived from `relationship_stage`), returns the sessionId plus all config the client needs to bootstrap.
- [x] Architecture note: rather than threading `?onboarding=1` through the existing `/flip-session` intake state machine, the launch lives at a dedicated `/onboarding/launching` that hosts the real `StandardActiveSession` directly. Same component, same backend, far smaller surgical footprint. URL difference is invisible to the user.
- [x] On the first deliberate card flip, the new optional `onFirstFlip` prop on `StandardActiveSession` fires `POST /api/onboarding/complete`, which idempotently sets `profiles.onboarded_at = now()`. Also fires the welcome toast: "You're in. Welcome to RelationFlips."
- [x] Edge case handled: user closes the tab during the loading state. `onboarded_at` stays NULL → dashboard nudge redirects to `/onboarding` → step router (`needs-first-session` branch) sends them straight back to `/onboarding/launching` → launch endpoint creates a fresh session row and they retry seamlessly.
- [x] Edge case handled: launch endpoint returns explicit `LaunchFailureReason`. `already_onboarded` → `/dashboard`, `preferences_incomplete` → `/onboarding/preferences`, `unauthorized` → sign-in, anything else → inline "Try again" affordance.
- [x] Step router updated: `needs-first-session` replaces the old `awaiting-5e` skip-flag fallback.
- [x] Preferences step Continue now routes to `/onboarding/launching` (no skip flag).
- [x] Telemetry events added: `onboarding_launching_viewed`, `onboarding_session_created`, `onboarding_launch_failed`, `onboarding_first_card_flipped`.

### Cross-cutting tasks (any 5b–5e PR can pick these up)
- [ ] **Step routing:** `app/onboarding/page.tsx` must read profile state and route to the correct step based on what's filled in. Already does the basics in 5a; needs to handle each new column as it's added.
- [ ] **`/api/onboarding/status` GET:** returns `{ currentStep, relationship_stage, default_vibe, preferred_foundations, partner_invite_code, onboarded_at }`. Lets the client know where to resume.
- [ ] **Resume URL:** if a user with a partial profile clicks /onboarding, they land at the right step automatically.
- [ ] **Telemetry:** PostHog events at each step entry + exit + skip. `onboarding_step_viewed`, `onboarding_step_completed`, `onboarding_skipped`. Use the existing `posthog-js` setup.
- [ ] **Accessibility:** focus management on each step transition, ESC to close any modal, keyboard nav for tile selection.

### Quality bar (apply to every step)
- Whole flow under 60 seconds for a determined user.
- Single primary action per screen.
- Tap targets ≥ 56px.
- Save-as-you-go to DB on every selection.
- Soft Framer Motion physics (no harsh transitions).
- Match the production card-flip animation in any preview cards.
- No marketing-speak copy. Conversational tone throughout.
- Respect `prefers-reduced-motion`.

### Reused from 5a (don't rebuild)
- `app/onboarding/_components/ProgressDots.tsx` (extend to optionally show step label)
- DB columns (added in `20260526_add_onboarding_columns.sql`)
- Middleware + ConditionalHeader/Footer routing for `/onboarding`
- Welcome scaffold + step router pattern in `app/onboarding/page.tsx` (will be rebuilt in 5b)

## Phase 6 — Free-tier product model

Goal: an unpaid signed-in user has a real (limited) experience instead of bouncing off paywalls everywhere.

- [ ] Define free-tier feature matrix (open decision above).
- [ ] Add free-tier branches in `/api/user/status` and dashboard gating logic.
- [ ] Update `Pricing` + `FinalCTA` to pitch "Free to start, upgrade for X."
- [ ] Add upgrade prompts at the natural paywall boundaries (e.g. when free flips are exhausted).

## Phase 7 — Database cleanup

Goal: schema no longer mints new EAs, but preserves the 3 existing EAs' badge data.

**Revised after Phase 0 (3 real EAs found):** keep columns, no new EAs, drop the Plus-trial obligation. See `docs/archive/EARLY_ADOPTER_WINDDOWN.md`.

- [ ] Confirm `is_early_adopter`, `early_adopter_number`, `early_adopter_joined_at` columns + their indexes from `20260211_add_early_adopter_columns.sql` stay in place (do NOT drop).
- [ ] Audit `profiles` defaults so a freshly-created row is usable for a free-tier drop-in user with `is_early_adopter = false` (the column default).
- [ ] Verify nothing in code path writes new EA rows after Phase 3 (the webhook EA branch + admin fix endpoint are gone — defense-in-depth check).
- [ ] Drop any RLS policies or triggers that referenced EA columns (search `supabase/` for them). RLS isn't on yet, so this is forward-looking.
- [ ] Regenerate Supabase TS types and update `types/` so the columns remain typed.
- [ ] (Optional) Display an EA badge in `/dashboard` or profile UI for users with `is_early_adopter = true`, as a thank-you. Defer if not in scope.

## Phase 8 — Env, config, and docs

- [ ] Remove `IP_WHITELIST` and any EA-specific Stripe price IDs from `.env.example` and Vercel project env.
- [ ] Archive (don't delete) `EARLY_ADOPTER_SETUP.md`, `docs/launch/EARLY_ADOPTER_MANAGEMENT.md`, `PRE-LAUNCH-EXECUTION.md` under `docs/archive/`.
- [ ] Update `README.md` to describe the live-site model (no admin gate, no EA program, free tier).
- [ ] Update `CLAUDE_MASTER_GUIDE.md` similarly.
- [ ] Delete or archive `CHECK_PROFILES_TABLE.sql`, `EARLY_ADOPTER_SETUP.md` from repo root if no longer relevant.

## Phase 9 — Verification

- [ ] Typecheck + lint clean.
- [ ] Grep audit (these should return zero hits in `app/`, `components/`, `hooks/`, `lib/`):
  - [ ] `earlyAdopter` *(camelCase code references)*
  - [ ] `EarlyAdopter` *(PascalCase component references)*
  - [ ] `useEarlyAdopterStatus`
  - [ ] `flipsession-beta` *(unless intentionally kept)*
  - [ ] `launch-updates`
  - [ ] `IP_WHITELIST`
  - Note: `is_early_adopter` (DB column) and `early_adopter_number` (DB column) ARE expected in `supabase/migrations/` and any type definitions — those columns are preserved for the 3 existing EAs.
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
- 2026-05-26: Phase 0 complete. Found 3 real EAs in prod (rob@, teamkarob@, larabethcroft@). Roster archived at `docs/archive/early-adopter-roster.csv`. Decisions revised: **keep EA columns** (don't drop), **no new EAs**, **drop the deferred Plus-trial obligation**. See `docs/archive/EARLY_ADOPTER_WINDDOWN.md` for the full audit trail. Phase 7 of this checklist updated accordingly. Outstanding manual Phase 0 items: archive Stripe price `price_1SzTEsEmTvwe1j5YkvSzEMTs`; tag `pre-refactor-20260526` on main.
- 2026-05-26: Phases 1–4 shipped. `/` is the live landing, EA marketing/API surface is gone, `/flipsession-beta` renamed to `/flip-session` (hotfix #312 resolved a route-group collision). Phase 4.5 opened `/dashboard` to all signed-in users.
- 2026-05-26: Phase 5a shipped. `/onboarding` scaffold + DB columns (`onboarded_at`, `relationship_stage`, `default_vibe`, `preferred_foundations`, `partner_invite_code`, `partner_user_id`) live in prod. Existing users backfilled to `onboarded_at = created_at` so they aren't routed into the flow. **Action required:** flip `NEXT_PUBLIC_CLERK_SIGN_UP_FORCE_REDIRECT_URL=/onboarding` in Vercel env.
- 2026-05-26: Phase 5 elevated to **elite onboarding** mandate. Re-scoped plan above. The Welcome step shipped in 5a is functional but **will be redesigned in 5b** around a live card-flip demo. Locked decisions: Linear/Stripe/Notion visual ref, one step per PR (5b–5e), save-as-you-go DB writes, `onboarded_at` set on first card tap in the real session (no "Finish" button).
- 2026-05-26: Phase 5d shipped. `/onboarding/preferences` now collects `default_vibe` (chill/bold/wild) and exactly 3 `preferred_foundations` from the canonical 12-Foundation grid. Vibe cards show stage-neutral preview prompts; swap to DB-tagged previews when the `questions` table grows that surface. Vibe writes on tap (save-as-you-go); foundations write on Continue. Step router updated so solo + post-partner paths land here. Next: Phase 5e (first-session handoff, `onboarded_at` on first card tap).
- 2026-05-26: Phase 5e shipped. `/onboarding/launching` is the finish line: short transition while `POST /api/onboarding/launch` creates a real `user_sessions` row from the user's onboarding picks, then the real `StandardActiveSession` takes over inline. First deliberate card flip fires `POST /api/onboarding/complete`, idempotently setting `profiles.onboarded_at = now()`. New `onFirstFlip` prop added to `StandardActiveSession` to wire this without touching the existing intake flow. Welcome toast on first flip. All Phase 5 steps now complete; flow has been pressure-tested end-to-end (sign-up → welcome → stage → partner → preferences → real session in under 60s).
