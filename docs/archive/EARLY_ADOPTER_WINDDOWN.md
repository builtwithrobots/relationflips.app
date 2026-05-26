# Early Adopter Program — Wind-down

Audit trail for retiring the $15.99 Early Adopter program during the May 2026 refactor.

## What the program was

A pre-launch offer: $15.99 one-time → Standard ownership for life + a 30-day Plus trial (deferred until Plus tier launches) + a sequential Early Adopter number (#1, #2, #3, …) + early access to FlipSession Beta.

## Why it's ending

We're opening the site so everyone can drop in (free tier → upgrade later). The waitlist / EA gate is being torn down so `/` becomes the live landing. See `TODOs.md` for the full refactor plan.

## Production roster at wind-down (2026-05-26)

3 real early adopters existed when the program ended. Roster preserved at `docs/archive/early-adopter-roster.csv`:

| # | Email | Joined | Stripe | Status |
| --- | --- | --- | --- | --- |
| 1 | rob@relationflips.com | 2026-02-11 | ✓ | Paid, owns Standard |
| 2 | teamkarob@gmail.com | 2026-02-17 | ✓ | Paid, owns Standard |
| 3 | larabethcroft@gmail.com | 2026-03-05 | ✗ | Manually granted via `/api/admin/fix-early-adopter` |

All three keep `purchased_products = ['standard']` — Standard ownership is permanent.

## Decisions

1. **Keep `is_early_adopter`, `early_adopter_number`, `early_adopter_joined_at` columns.** Do NOT drop. The 3 users keep their badge identity. Phase 7 of `TODOs.md` was updated to reflect this.
2. **No new early adopters.** Marketing surface, checkout route, webhook branch, admin fix endpoint, hook, and components all get removed (Phases 2–3 of `TODOs.md`). The columns become read-only history.
3. **Plus trial obligation dropped.** EAs were promised a deferred 30-day Plus trial. The Plus tier hasn't launched, the program is retiring, and we're not honoring the trial. `plus_trial_ends_at` stays NULL for all three.
4. **Stripe product archived.** $15.99 EA product/price (`price_1SzTEsEmTvwe1j5YkvSzEMTs`) archived in Stripe dashboard so no stale link can mint a new EA charge. (Manual step — owner: rob@relationflips.com.)
5. **No refunds.** EA #1 and #2 paid; the value (lifetime Standard) is preserved. No action needed unless a user requests one.

## Rollback path

If we ever need to re-honor the Plus trial:

```sql
update profiles
set plus_trial_ends_at = now() + interval '30 days'
where is_early_adopter = true
  and plus_trial_ends_at is null;
```

If we ever need to re-stand-up the program: the code is recoverable from git history pre-Phase-3.

## Files this document references

- `docs/archive/early-adopter-roster.csv` — frozen roster as of 2026-05-26
- `TODOs.md` — phased refactor plan (Phase 7 revised)
- Pre-wind-down docs (also archived in `docs/archive/`): `EARLY_ADOPTER_SETUP.md`, `docs/launch/EARLY_ADOPTER_MANAGEMENT.md`
