-- File: supabase/migrations/20260526_add_onboarding_columns.sql
-- Created: 2026-05-26
-- RelationFlips™ - Phase 5 onboarding columns on profiles
-- Adds columns the /onboarding flow writes during sign-up:
--   onboarded_at           - timestamp the user completed onboarding (null = unfinished)
--   relationship_stage     - text label (single, dating, married, partnered, etc.)
--   default_vibe           - default VibeCheck level (chill, bold, wild)
--   preferred_foundations  - array of Foundation names the user picked to start with
--   partner_invite_code    - shareable code other users can claim to link as partner
--   partner_user_id        - linked partner's Clerk user id (NULL = solo)
--
-- All columns are nullable so existing users (admins, the 3 EAs, etc.) aren't
-- affected. The /api/onboarding/* routes will write these.

ALTER TABLE profiles
  ADD COLUMN IF NOT EXISTS onboarded_at TIMESTAMP WITH TIME ZONE,
  ADD COLUMN IF NOT EXISTS relationship_stage TEXT,
  ADD COLUMN IF NOT EXISTS default_vibe TEXT,
  ADD COLUMN IF NOT EXISTS preferred_foundations TEXT[],
  ADD COLUMN IF NOT EXISTS partner_invite_code TEXT,
  ADD COLUMN IF NOT EXISTS partner_user_id TEXT;

-- Unique index on partner_invite_code (only when present) so /join/{code} can do
-- an O(1) lookup and codes are guaranteed unique.
CREATE UNIQUE INDEX IF NOT EXISTS idx_profiles_partner_invite_code
  ON profiles(partner_invite_code)
  WHERE partner_invite_code IS NOT NULL;

-- Index to quickly find users not yet onboarded (used for "send to /onboarding"
-- check in dashboard).
CREATE INDEX IF NOT EXISTS idx_profiles_not_onboarded
  ON profiles(id)
  WHERE onboarded_at IS NULL;
