# RelationFlips Refactor — TODOs

Living checklist for the "remove early-adopter gate, promote EA landing to live `/`, let everyone drop in" refactor. Work top-to-bottom; each phase is independently shippable. Check items off as we go so nothing is lost across sessions.

## Decisions locked in

- `/waitlist` → **301 redirect to `/`** (preserve SEO + inbound links)
- Early Adopter program → **wound down, but DB columns preserved** for the 3 existing EAs (see `docs/archive/EARLY_ADOPTER_WINDDOWN.md`). No new EAs. Plus trial obligation dropped.
- Post-auth destination → **onboarding flow → `/dashboard`**
- Entry model → **free tier, upgrade later**

## Open decisions (resolve before the phase that needs them)

- [ ] Free-tier limits — how many flips/sessions, which Foundations unlocked, any per-week cap? *(needed by Phase 6)*
- [x] ~~Onboarding flow steps~~ — **resolved.** 5-step flow shipped in Phases 5a–5e: Welcome (card-flip demo) → Relationship stage → Partner invite (conditional) → Vibe + Foundations → First session (auto-creates real session, completes on first card tap).
- [ ] Pricing post-EA — what does the live `Pricing` page advertise (Standard one-time? Plus subscription? both?) *(needed by Phase 2 polish)*
- [x] ~~Announcement banner~~ — **resolved.** `EarlyAdopterBanner` removed and replaced with a generic env-driven announcement slot (see `app/layout.tsx` v5.0.0 changelog).

---

## Phase 0 — Safety net before destructive work

- [x] Confirm whether any production users have `is_early_adopter = true` in Supabase. **Result: 3 EAs (rob@, teamkarob@, larabethcroft@) — see roster.**
- [x] Export EA roster to CSV — `docs/archive/early-adopter-roster.csv`.
- [x] Document refund/honoring decision — `docs/archive/EARLY_ADOPTER_WINDDOWN.md`.
- [ ] Archive Stripe product/price for early adopter ($15.99, `price_1SzTEsEmTvwe1j5YkvSzEMTs`) so no stale link can create a new purchase. **Manual step in Stripe dashboard — owner: rob.**
- [~] Snapshot current `main` branch tag (`pre-refactor-20260526`) for easy rollback. **Tag created locally pointing at `a5fac72` (merge of #305) but remote push was rejected (HTTP 403 from sandbox proxy). Owner: rob — push the tag from local or create a release in the GitHub UI.**

## Phase 1 — Promote EA landing to `/` and open the gate ✅ shipped

Goal: visitors hitting `/` see today's `/waitlist` content. Auth gate stops blocking the site.

- [x] Move body of `app/waitlist/page.tsx` into `app/page.tsx` (keep section components).
- [x] Update SEO metadata in `app/page.tsx`: `canonical` → `https://relationflips.app/`, `openGraph.url` → `/`, retitle off "Join the Waitlist."
- [x] Add 301 redirect from `/waitlist` → `/` (verified in `next.config.js` `redirects()`).
- [x] Delete `app/waitlist/page.tsx`.
- [x] Rewrite `middleware.ts`:
  - [x] Remove `/` → `/waitlist` redirect.
  - [x] Remove global admin-only restriction.
  - [x] Trim `isPublicRoute` to real marketing routes.
  - [x] Remove `isLaunchUpdatesRoute`, `isEarlyAdopterRoute` matchers.
  - [x] Remove `/api/admin/fix-early-adopter` from `isUserApiRoute`.
  - [x] Strip disabled `checkIPWhitelist` / `getClientIp` helpers and the `IP_WHITELIST` env.
  - [x] Bump version header + changelog comment.
- [x] Delete `app/launch-updates/` route entirely.
- [x] Delete `app/blocked/` and `app/site-login/` (verified absent).
- [x] Smoke test: logged-out visitor → sees new `/`; auth'd non-admin → no longer trapped in `/launch-updates`.

## Phase 2 — Strip Early Adopter from the marketing surface ✅ mostly shipped

Goal: `/` no longer mentions "early adopter," $15.99, sandbox timelines, or other dated copy.

- [x] Replace `components/landing/EarlyAdopterPackage.tsx` — file deleted; `FinalCTA` carries the CTA now.
- [x] Rewrite `components/landing/FinalCTA.tsx` (v3.0.0) to point at sign-up / pricing instead of EA Stripe checkout.
- [x] Rewrite `components/landing/TimelineSection.tsx` — file deleted (timeline framing removed).
- [x] Remove `EarlyAdopterBanner` mount from `app/layout.tsx` (v5.0.0). `EarlyAdopterBanner.tsx` deleted.
- [x] Marketing-surface grep clean — residual "early adopter" hits are all in changelog comments + admin-facing surfaces that intentionally still surface the EA badge (e.g. `app/api/admin/users/*`, `app/rfadmin/users/page.tsx`) so admins can see the 3 grandfathered EAs. No user-facing copy remains.
- [ ] Update `/pricing` page to reflect the post-refactor pricing model (still pending — depends on the open pricing decision).

## Phase 3 — Rip EA from the API + webhook surface ✅ shipped

Goal: no code path can mint a new early adopter, and nothing reads the EA flag.

- [x] Delete `app/api/checkout/early-adopter/route.ts`.
- [x] Delete `app/api/admin/fix-early-adopter/route.ts`.
- [x] `early_adopter` branch in `app/api/webhooks/stripe/route.ts` now logs + ignores instead of minting. Defense-in-depth — keeps the safety log if a stray EA checkout event ever arrives (v2.0.0 changelog).
- [x] Strip EA fields from `app/api/user/status/route.ts` (v2.0.0 — fields removed from response; profile column reads stay for the admin surface only).
- [x] Delete `hooks/useEarlyAdopterStatus.ts`.
- [x] `useEarlyAdopterStatus` call sites — only remaining hit is a changelog comment in `FinalCTA.tsx` noting it was removed.
- [x] `isUserApiRoute` cleanup verified during middleware rewrite in Phase 1.

## Phase 4 — Retire the sandbox / decide its future ✅ shipped

Goal: `/flipsession-beta` either becomes the real product surface or goes away.

- [x] **Decision: renamed to `/flip-session`.** Lives under `app/(features)/flip-session/`. Hotfix #312 resolved the route-group collision.
- [x] EA gate removed from the page; gated on Clerk auth via middleware only.
- [x] Internal links to `/flipsession-beta` updated.
- [x] Navigation / dashboard CTAs updated (Phase 4.5: `/dashboard` opened to all signed-in users).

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

### Phase 5b — Redesigned Welcome + Step 2 (Profile) ✅ shipped

Goal: redo the Welcome screen around an actual card-flip moment, then collect "who are you here with?" with visual tap-tiles.

- [x] **Welcome (redesigned):** `OnboardingWelcome.tsx` + `OnboardingDemoCard.tsx` — full-bleed prompt card flips on tap, then primary "Try it for yourself →" button. No feature cards.
- [x] **Step 2 — Who are you here with?** `OnboardingProfileStep.tsx` — five tap-tiles (Partner / Friend / Family / Just me / Group). One tap commits + advances. No "Continue" button.
- [x] DB: writes `relationship_stage` on tile tap.
- [x] Name pulled from Clerk; not re-asked.
- [x] Progress framing: `ProgressDots` component shows step 2 of 5; subhead copy lands on "almost there"-style framing.
- [x] No "Skip for now" button on Welcome or Step 2.
- [x] Animation: tile tap response with scale + color shift; step transitions use motion fades.
- [x] Backend: `POST /api/onboarding/profile` writes `relationship_stage` against the canonical allowlist.

### Phase 5c — Step 3 (Partner invite, conditional) ✅ shipped

Goal: only show this step if the user's answer in step 2 implies a partner relationship. Otherwise auto-skip.

- [x] **Conditional render:** solo users (`relationship_stage = 'solo'`) skip step 3 entirely via `lib/onboarding/step-router.ts`. All other stages render the share UI.
- [x] `partner_invite_code` generated server-side on first visit via `generateOrRefreshCodeFor` in `lib/partner-invite.ts`. Unique-on-DB constraint enforced.
- [x] Share UX shipped: visible `/join/{code}` URL, one-tap Copy with copied-confirmation, mobile-only SMS button with pre-written message, regenerate-with-confirm dialog.
- [x] "I'll do this later" softer escape hatch (now advances to `/onboarding/preferences`).
- [x] **Claim flow** at `app/join/[code]/page.tsx` + `_components/JoinPageClient.tsx`. Public landing → Clerk sign-up modal → server action links both profiles bidirectionally. Already-signed-in users link immediately.
- [x] Backend lives as server actions (`app/onboarding/partner/_actions.ts`, `app/join/[code]/_actions.ts`) over the canonical `lib/partner-invite.ts` helpers — same surface as `/api/...` would offer, lighter ceremony.
- [x] DB: bidirectional linking via SQL function `link_partners_rpc` (see migration `20260526_link_partners_rpc.sql`). Code-already-claimed and self-claim attempts are rejected with typed `ClaimFailureReason`.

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
- [x] **Step routing:** centralized in `lib/onboarding/step-router.ts`. Every onboarding page's server guard delegates here. Branches: `no-profile`, `needs-welcome`, `needs-partner`, `needs-preferences`, `needs-first-session`, `onboarded`.
- [ ] **`/api/onboarding/status` GET:** still pending. Each server page reads the profile directly via the Supabase server client today; a unified GET would unlock client-side resume flows and easier integration tests.
- [x] **Resume URL:** working — `/onboarding`, `/onboarding/profile`, `/onboarding/partner`, `/onboarding/preferences`, `/onboarding/launching` all guard via the step router and bounce to the right destination.
- [x] **Telemetry:** typed event layer in `lib/telemetry/events.ts` (v1.2.0). Events fire on step entry, completion, skip across 5b–5e. Coverage per step is explicit; the abstract `onboarding_step_viewed` aggregate was not implemented since per-step typed events are stronger for funnel analysis.
- [ ] **Accessibility:** partial. `aria-pressed`, `aria-busy`, `aria-live="polite"` are wired across the new steps; visible focus rings honor brand coral. Still pending: focus-on-mount on each step transition, explicit ESC handlers beyond the regenerate dialog, full `prefers-reduced-motion` audit of the launching transition and the foundation grid stagger.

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

## Phase 5.5 — FlipSession elite app-feel uplift

Goal: bring the active session at `/flip-session` up to the same bar as the Phase 5 onboarding flow — big touch targets, native-style chrome, polished motion, PWA installability. Plan file: `/root/.claude/plans/review-the-app-presentation-flow-frolicking-thacker.md`.

### Design system signatures to mirror (from onboarding)
- Tap targets `min-h-[56px]`, siblings gapped 8px+
- Press feedback `active:scale-[0.99]` + 150ms transitions
- Selected state `ring-4 ring-coral-200 border-coral-500` (foundation glow: `box-shadow: 0 0 0 3px {color}1a`)
- Inactive siblings `opacity-50`
- Radii `rounded-2xl` tiles, `rounded-xl` buttons, `rounded-full` pills
- Spring on interactive controls (stiffness 350–500, damping 25–35); easeOut elsewhere
- Toast on meaningful actions (Sonner is already mounted)
- Skeletons over opacity fades

### Block 1 — App chrome & touch foundation
- [ ] `app/(features)/flip-session/layout.tsx`: `min-h-[100dvh]` and `viewport-fit=cover`
- [ ] `app/layout.tsx`: confirm viewport meta + per-route `themeColor` if absent
- [ ] `StandardActiveSession.tsx` header: `pt-[env(safe-area-inset-top)]`
- [ ] `StandardActiveSession.tsx` footer: `pb-[env(safe-area-inset-bottom)]`; vote buttons to `min-h-[56px]`, equal `flex-1` columns
- [ ] Floating control panel: `max-w-[min(22rem,calc(100vw-32px))]`
- [ ] Help / Exit icon buttons: `min-w-[44px] min-h-[44px]`
- [ ] `VibeCheckPill.tsx` compact: vibe buttons `w-12 h-12`, hide labels below `sm:` (icons + aria-label)

### Block 2 — Motion & state feedback
- [x] `lib/animation-configs/standard-session.json`: entry 1.4s → 0.85s; pile stagger 0.02s → 0.07s. (Spring for entry/exit deferred — the existing custom-bezier easing already feels snappy with the shorter duration; revisit only if user testing flags it.)
- [x] New `lib/haptics.ts`: `tap()`, `success()`, `change()`, `celebrate()` over `navigator.vibrate?.()` with reduced-motion gate
- [x] `StandardActiveSession.tsx`: toast + haptic on vote, vibe change, session complete
- [x] Vote buttons: spring `whileTap` (Block 1 already wired `transition={{ type: 'spring', stiffness: 500, damping: 25 }}`)
- [x] Replace question-load spinner with card-aspect-ratio skeleton
- [ ] Confirm `prefers-reduced-motion` short-circuit in `UniversalFlipCard` (haptics + JSON respect the flag; card component already exposes the hook per Phase 5e — verify on preview)

### Block 3 — Visual consistency with design system
- [x] Vote buttons: `rounded-2xl` tile shape with active:scale and `min-h-[56px]` (Block 1 covered the shape; labels remain inline on `sm:` and icon-only on mobile to keep three buttons reachable across a 320px viewport)
- [x] Prev/Next chevrons: `rounded-full` 48×48 icon buttons (shipped in Block 1)
- [x] Help & Exit: `rounded-full` 44×44, `hover:bg-gray-100` (shipped in Block 1)
- [~] Exit modal swap: skipped intentionally. The bespoke modal in `StandardActiveSession` already uses `rounded-2xl` + on-brand coral icon-in-circle + `components/ui/Button`-equivalent styling; the shared `components/ui/Modal.tsx` is `rounded-lg` and would regress visual quality. Note added in plan file.
- [x] Error state: inline card with `coral-500` "Try again" (reloads) + secondary "Back to dashboard"; on-brand icon-in-circle
- [~] Foundation badge glow on card front: deferred — the existing `UniversalFlipCard` foundation badge already uses `getFoundationColor()` as the border; adding the onboarding-style `box-shadow: 0 0 0 3px {color}1a` would conflict with the 3D-flip transforms applied to the front face. Revisit when card chrome is refactored.
- [~] Discard pile vibe tinting: deferred — the pile already uses `getVibeBackStyle` which surfaces the vibe color on each dropped card's back. Additional tinting risks visual noise; preserve current treatment unless user testing flags it.

### Block 4 — Native-feel additions
- [x] Swipe-to-next: active card wrapped in `motion.div drag="x"`, advances on `|offset.x|>100` or `|velocity.x|>500`. Right-swipe goes back when `currentIndex > 0`. Disabled while transitioning, voting, any modal is open, or `prefers-reduced-motion` is set.
- [x] `components/session/SessionRecapCard.tsx`: vote breakdown, foundations count, vibes played, minutes; primary "Back to dashboard" + secondary "Start another". `phase: 'active' \| 'recap'` swap (no route change) replaces the silent `router.push('/dashboard')` at card 10.
- [x] `components/pwa/InstallPrompt.tsx`: captures `beforeinstallprompt`, surfaces a coral bottom sheet after the second completed session, throttled 14 days, suppressed on `/flip-session` and `/onboarding/launching`. iOS Safari fallback hints Share → Add to Home Screen. Mounted in `app/layout.tsx`. Session count is bumped by `recordSessionCompletion()` called from `StandardActiveSession` when phase flips to `recap`.
- [x] `app/manifest.ts`: `categories` trimmed to W3C-recognised values (`lifestyle, social, health`), `shortcuts` added (FlipSession + Dashboard), screenshots scaffold documented inline for narrow + wide form factors.

### PR cadence (one per block, matching Phase 5 rhythm)
- PR 1: Block 1 (chrome + touch)
- PR 2: Block 2 (motion + feedback)
- PR 3: Block 3 (visual consistency)
- PR 4: Block 4 (native additions)

### Verification per PR (Vercel preview, cloud-first)
- Mobile (iOS Safari + Android Chrome): tap targets ≥ 48px, header clears notch, footer clears home indicator, control panel never overflows on 320px
- Motion: card entry < 1s spring; vote button scales on tap; toast within 200ms; vibration on real device
- `prefers-reduced-motion: reduce`: fades only, no vibration, no parallax
- Side-by-side visual check `/onboarding/profile` vs `/flip-session` — radii, focus rings, press feedback identical
- Swipe advances cards; modal-open disables drag; recap appears at 10/10 with correct counts
- Lighthouse PWA audit green on Vercel preview
- Existing telemetry (`card_voted`, `onboarding_first_card_flipped`, etc.) still fires
- `npm run type-check` and `npm run lint` clean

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
- 2026-05-26: Audited and back-filled checkmarks across Phases 1–4 + 5b/5c + cross-cutting (codebase already at the shipped state — checkboxes were stale). Outstanding items now accurately represent what's left: Phase 0 manual Stripe-archive + tag-push (owner: rob), Phase 2 `/pricing` rewrite (pending pricing decision), Phase 3 `useUserApiRoute` sandbox-only cleanup (verify), `/api/onboarding/status` GET endpoint, accessibility polish (focus-on-mount + reduced-motion audit), all of Phase 6 (free-tier model), Phase 7 verification, Phase 8 docs, Phase 9 verification grep + smoke tests, Phase 10 ship tag.
