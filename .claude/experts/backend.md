# Backend Expert — Supabase / Postgres / API Routes

Read this when working on the database, migrations, schema, server logic, or API routes.

## Stack specifics

- **Supabase (Postgres 17)** — managed; project ref is in Vercel env (`NEXT_PUBLIC_SUPABASE_URL`).
- **Clients:**
  - `@supabase/ssr` for server components / route handlers (cookie-aware).
  - `@supabase/supabase-js` for service-role usage in middleware and admin routes.
- **Service role key** (`SUPABASE_SERVICE_ROLE_KEY`) is used in `middleware.ts` for the admin fallback check — **never expose this client-side**.

## RLS policy

- **RLS is NOT enforced in MVP code.** Don't add `auth.uid()` checks or assume RLS protects you.
- All access control is in middleware + API route logic right now.
- Post-launch task: enable RLS on `profiles`, `sessions`, and any user-scoped tables. See `docs/launch/` for the rollout plan.
- When writing new tables, design with RLS in mind (a `user_id` column and clear ownership), even though the policy is applied later.

## Schema highlights

- `profiles` — the single source of truth for user state. Columns include `id` (Clerk user id), `role` (admin check), `stripe_customer_id`, `purchased_products` (text[]), `subscription_status`, `subscription_ends_at`, `trial_ends_at`, `plus_trial_ends_at`.
- **Early-adopter columns** (`is_early_adopter`, `early_adopter_number`, `early_adopter_joined_at`) are being **dropped** as part of the refactor — see `TODOs.md` Phase 7. Don't add new code that depends on them.
- Migrations live in `supabase/migrations/`. File naming: `YYYYMMDD_description.sql`.

## API routes

- Located in `app/api/**/route.ts`. App Router conventions only.
- Webhooks live under `app/api/webhooks/`. Stripe webhook is the canonical pattern — verify signature via `stripe.webhooks.constructEvent`, idempotent on `event.id`.
- User-status reads go through `/api/user/status`; treat it as the source of truth for client-side gating.
- Middleware gates routes; don't double-gate in the route unless adding finer-grained auth.

## Query patterns

- Prefer `.select(specific, columns)` over `*` for any hot path.
- For multi-row inserts, use `.insert(rows)` with a single call, not a loop.
- Index columns used in `WHERE`/`ORDER BY` — see existing migration patterns.
- For text search, use `ilike` with a trigram index, not raw regex.

## Performance

- Use the Supabase advisors (`get_advisors` MCP tool) before merging schema changes — they flag missing indexes, unused indexes, and security gaps.
- Connection pooling is on by default via Supabase — don't add a custom pool layer.

## Verification before merging schema changes

1. List existing tables (`list_tables`) — confirm column types and relationships.
2. List existing migrations (`list_migrations`) — never edit an applied migration; add a new one.
3. Run the SQL via `execute_sql` in a branch first if uncertain.
4. Use `generate_typescript_types` and update `types/` after schema changes.
