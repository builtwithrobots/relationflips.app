# RelationFlips — Claude Project Memory

RelationFlips™ is a relationship-psychology platform: card-based conversations + AI insight engine + 12 Foundations framework for couples, friends, and individual growth.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router only, no Pages Router) |
| Language | TypeScript 5, strict mode (no `any`) |
| UI | React 19, Tailwind CSS 4, Framer Motion, Lucide React (icons) |
| Auth | Clerk |
| DB | Supabase (Postgres) — **RLS not enforced in code; applied in Supabase post-launch** |
| AI | Anthropic Claude (`@anthropic-ai/sdk`), Vercel AI SDK |
| Speech | Assembly AI |
| Payments | Stripe |
| Email | Resend |
| Analytics | PostHog |
| Rate limit | Upstash Redis |
| Hosting | Vercel |

## Commands

| Action | Command |
| --- | --- |
| Install | `npm install` |
| Dev (Turbopack) | `npm run dev` |
| Build | `npm run build` |
| Lint | `npm run lint` |
| Typecheck | `npm run type-check` |
| Env check | `npm run check-env` |

## Repo map

- `app/` — Next.js App Router pages, layouts, API routes
- `components/` — UI components (`landing/`, `marketing/`, shared)
- `lib/` — Supabase, Clerk, Stripe, AI integrations + utilities
- `hooks/` — React hooks
- `supabase/migrations/` — SQL migrations (RLS applied post-launch)
- `middleware.ts` — Clerk auth + route gating
- `.claude/` — project memory, skills, commands, experts
- `docs/` — long-form docs and handoffs; `docs/archive/` for retired guides
- `TODOs.md` — active refactor checklist (read before starting work)
- `handoffs/`, `docs/handoffs/` — session handoff history

## Sacred commandments

1. **Additive-only** — never break deployed functionality.
2. **Artifact-only delivery** — complete files with headers, never fragments.
3. **Mandatory file headers** — every code file: path, created date, version, last version, purpose. Template below.
4. **Verify current state first** — read code/db before suggesting changes; no assumptions.
5. **Permission-gated code** — do not generate code without explicit user approval.
6. **Cloud-first** — GitHub Web → Vercel. No localhost workflow.
7. **Executive comms** — business impact first, minimal tokens, recommend a path.

## 12 Foundations

Trust · Safety · Boundaries · Communication · Respect · Intimacy · Playfulness · Vision · Honesty · Humor · Emotional Intelligence · Integrity

## Gotchas

- **No RLS in code** for MVP — security applied directly in Supabase post-launch. Don't add RLS-dependent patterns.
- **No localhost workflow** — debug against the deployed Vercel preview.
- `NEXT_PUBLIC_*` env vars are baked at build time, not runtime.
- Admin check uses Clerk session claims first, Supabase `profiles.role` as fallback (see `middleware.ts`).
- **Active refactor in progress** — see `TODOs.md`. The EA gate is being torn down and `/` is being replaced with the EA landing. Don't reintroduce EA gating.
- Tailwind 4 — config and PostCSS plugin differ from v3; use `@tailwindcss/postcss`.

## File header template

```ts
// File: [full/path/to/file.ext]
// Created: YYYY-MM-DD
// Version: X.Y.Z
// Last Version: X.Y.Z
// RelationFlips™ - [specific purpose]
// CHANGES vX.Y.Z: [what changed and why]
```

## Handoff format

Write to `docs/handoffs/handoff-MMDDYY-HHMM.md` when requested. Required sections:

1. Session summary — what was built (3–5 bullets).
2. Files created / modified — with version bumps.
3. Next steps — priority-ordered.
4. Key decisions — architecture, standards, patterns.
5. Current state — ✅ shipped · 🚧 in progress · 📋 planned.
6. For next session — primary goal, context, open questions.

Timestamps: `HH:MM MST (HH:MM UTC)`. See `docs/handoffs/` for examples.

## Experts — load on demand

Read the matching file when the task touches that domain. Don't load others unless needed.

| Task touches… | Read |
| --- | --- |
| UI, components, Tailwind, design system, animations, accessibility | `.claude/experts/frontend.md` |
| Supabase, Postgres, schema, migrations, queries, RLS roadmap | `.claude/experts/backend.md` |
| Claude API, Assembly AI, 12 Foundations content, psychology validation | `.claude/experts/ai-psychology.md` |
| Vercel, env vars, deployment, GitHub Actions, monitoring | `.claude/experts/devops.md` |
| Decision authority, escalation, persona responsibility, commandment depth | `.claude/experts/governance.md` |

## Active refactor — read first

`TODOs.md` tracks the EA wind-down + free-tier refactor. Before making changes that touch `/`, `/waitlist`, `/launch-updates`, `/flipsession-beta`, middleware, or the `early_adopter*` columns, check the phase status in `TODOs.md`.
