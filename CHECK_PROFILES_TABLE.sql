-- Query 1: Check all columns in the profiles table
SELECT
  column_name,
  data_type,
  is_nullable,
  column_default
FROM information_schema.columns
WHERE table_name = 'profiles'
ORDER BY ordinal_position;

-- Query 2: Check if early_adopter column exists specifically
SELECT EXISTS (
  SELECT 1
  FROM information_schema.columns
  WHERE table_name = 'profiles'
  AND column_name = 'early_adopter'
) as early_adopter_column_exists;

-- Query 3: Check if early_adopter_purchased_at column exists
SELECT EXISTS (
  SELECT 1
  FROM information_schema.columns
  WHERE table_name = 'profiles'
  AND column_name = 'early_adopter_purchased_at'
) as early_adopter_purchased_at_exists;

-- Query 4: Sample a few rows from profiles to see the actual data structure
SELECT *
FROM profiles
LIMIT 3;
