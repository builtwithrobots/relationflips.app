-- File: supabase/migrations/20260526_backfill_onboarded_at.sql
-- Created: 2026-05-26
-- RelationFlips™ - Phase 5 onboarding backfill
-- Marks all users who existed before the onboarding flow shipped as already
-- "onboarded" so they aren't pushed into the new flow when they next visit
-- /dashboard. New users created after this migration will have onboarded_at NULL
-- and will be routed through /onboarding via the dashboard nudge.

UPDATE profiles
SET onboarded_at = COALESCE(created_at, NOW())
WHERE onboarded_at IS NULL;
