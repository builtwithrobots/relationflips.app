# DevOps Expert — Vercel / Env / Workflow

Read this when touching deployment, env vars, Vercel config, CI, monitoring, or workflow.

## Hosting

- **Vercel** is the only production target. Project name: `relationflips.app`.
- Auto-deploy: `main` → production. Every PR → preview deployment with its own URL.
- **No localhost dev workflow.** Use the Vercel preview URL of your branch for testing. (`npm run dev` exists but isn't the primary loop.)

## Workflow

- Edit on **GitHub Web** or in Claude Code sessions; push branch → preview → PR → merge.
- All PRs open as **draft** until they pass review.
- Commit messages: imperative, what changed and why. No `[fix]` / `[feat]` prefixes required.
- Branch naming: descriptive (no strict convention enforced).

## Env vars

| Var | Where set | Purpose |
| --- | --- | --- |
| `CLERK_SECRET_KEY` | Vercel | Server-side Clerk |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Vercel | Client Clerk |
| `NEXT_PUBLIC_CLERK_SIGN_IN_URL` | Vercel | `/sign-in` |
| `NEXT_PUBLIC_CLERK_SIGN_IN_FORCE_REDIRECT_URL` | Vercel | `/dashboard` |
| `NEXT_PUBLIC_CLERK_SIGN_UP_FORCE_REDIRECT_URL` | Vercel | `/dashboard` |
| `NEXT_PUBLIC_SUPABASE_URL` | Vercel | Public Supabase URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Vercel | **Server-only**; admin-fallback check |
| `IP_WHITELIST` | Vercel | Comma-separated IPs that bypassed pre-release; **being removed** in EA refactor |
| `RESEND_API_KEY` | Vercel | Email |
| `RESEND_AUDIENCE_ID` | Vercel | Newsletter audience |
| `NEWSLETTER_API_SECRET` | Vercel | Protects newsletter broadcast endpoint |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Vercel | GA4 |

- Run `npm run check-env` (executes `scripts/check-env.js`) before deploys to catch missing required vars.
- `NEXT_PUBLIC_*` vars are **baked at build time** — changing them requires a redeploy, not a restart.

## Security headers

`next.config.js` defines CSP, X-Frame-Options DENY, HSTS, Referrer-Policy, Permissions-Policy. When adding a new third-party (analytics, embeds, payment widgets), update the CSP `script-src`, `connect-src`, and `frame-src` accordingly — otherwise the script will silently fail in prod.

## Monitoring

- **PostHog** — product analytics, session replays. Both client (`posthog-js`) and server (`posthog-node`).
- **Vercel Analytics** — built-in performance metrics.
- Logs: Vercel dashboard for runtime logs; Supabase MCP `get_logs` for DB.

## CI / hooks

- Vercel Preview is the de facto CI for builds.
- Supabase preview branch fires only when `supabase/` changes.
- No GitHub Actions workflow at the moment — keep build-blockers in `npm run lint` / `type-check`.

## Rate limiting

- **Upstash Redis** (`@upstash/ratelimit`, `@upstash/redis`) — used on AI endpoints and webhooks. When adding a new public-facing route, consider whether it needs a rate limit before shipping.

## Don'ts

- Don't bypass the Vercel preview by deploying from a laptop.
- Don't commit `.env*` files (only `.env.example`).
- Don't add new env vars without updating `.env.example` and `scripts/check-env.js`.
- Don't add `--force` flags to deploy scripts.
