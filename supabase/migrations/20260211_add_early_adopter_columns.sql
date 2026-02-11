-- Migration: Add Early Adopter columns to profiles table
-- Created: 2026-02-11
-- RelationFlips™ - Early Adopter Package Support
--
-- This migration adds columns to track Early Adopter status for users who
-- purchase the pre-launch $15.99 package, which includes:
-- - Sandbox access immediately
-- - RelationFlips Standard lifetime ownership
-- - 30-day RelationFlips Plus trial
-- - Community Deck access
-- - Sequential Early Adopter number (badge of honor)

-- Add Early Adopter columns to profiles table
ALTER TABLE profiles
  ADD COLUMN IF NOT EXISTS is_early_adopter BOOLEAN DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS early_adopter_number INTEGER,
  ADD COLUMN IF NOT EXISTS early_adopter_joined_at TIMESTAMP WITH TIME ZONE;

-- Create index for Early Adopter lookups (optimize queries like "how many early adopters?")
CREATE INDEX IF NOT EXISTS idx_profiles_early_adopter
  ON profiles(is_early_adopter)
  WHERE is_early_adopter = TRUE;

-- Create unique index on early_adopter_number to prevent duplicates
CREATE UNIQUE INDEX IF NOT EXISTS idx_profiles_early_adopter_number
  ON profiles(early_adopter_number)
  WHERE early_adopter_number IS NOT NULL;

-- Add comment to table for documentation
COMMENT ON COLUMN profiles.is_early_adopter IS 'User purchased $15.99 Early Adopter package (pre-launch)';
COMMENT ON COLUMN profiles.early_adopter_number IS 'Sequential Early Adopter number (badge of honor, e.g., #1, #2, #3)';
COMMENT ON COLUMN profiles.early_adopter_joined_at IS 'Timestamp when user became an Early Adopter';
