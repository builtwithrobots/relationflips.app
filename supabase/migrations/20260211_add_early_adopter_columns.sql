-- Migration: Add Early Adopter columns to profiles table
-- Created: 2026-02-11
-- Purpose: Track early adopter status and purchase date for waitlist members

-- Add early_adopter boolean column if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'early_adopter'
  ) THEN
    ALTER TABLE profiles ADD COLUMN early_adopter boolean DEFAULT false;
  END IF;
END $$;

-- Add early_adopter_purchased_at timestamp column if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'early_adopter_purchased_at'
  ) THEN
    ALTER TABLE profiles ADD COLUMN early_adopter_purchased_at timestamp with time zone;
  END IF;
END $$;

-- Create index on early_adopter for faster lookups
CREATE INDEX IF NOT EXISTS idx_profiles_early_adopter
  ON profiles(early_adopter)
  WHERE early_adopter = true;

-- Add comment to columns
COMMENT ON COLUMN profiles.early_adopter IS 'True if user purchased Early Adopter package ($15.99) during pre-launch';
COMMENT ON COLUMN profiles.early_adopter_purchased_at IS 'Timestamp when user became an Early Adopter';
