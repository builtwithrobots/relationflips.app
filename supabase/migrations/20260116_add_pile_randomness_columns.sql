-- Migration: Add pile randomness columns to animation_presets
-- Date: 2026-01-16
-- Description: Adds pile_max_skew and pile_max_rotation columns for controlling
--              the "thrown card" look in discard piles

-- Add pile_max_skew column (controls how skewed cards appear in pile)
ALTER TABLE animation_presets
ADD COLUMN IF NOT EXISTS pile_max_skew NUMERIC(4,2) DEFAULT 2.5;

-- Add pile_max_rotation column (controls how rotated cards appear in pile)
ALTER TABLE animation_presets
ADD COLUMN IF NOT EXISTS pile_max_rotation NUMERIC(4,2) DEFAULT 2.0;

-- Update existing rows to have default values (if they were NULL)
UPDATE animation_presets
SET pile_max_skew = 2.5
WHERE pile_max_skew IS NULL;

UPDATE animation_presets
SET pile_max_rotation = 2.0
WHERE pile_max_rotation IS NULL;

-- Add comments for documentation
COMMENT ON COLUMN animation_presets.pile_max_skew IS 'Maximum skewY angle (degrees) for pile cards. Creates "thrown" look. Default: 2.5';
COMMENT ON COLUMN animation_presets.pile_max_rotation IS 'Maximum rotation angle (degrees) for pile cards. Adds variety. Default: 2.0';
