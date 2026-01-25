-- Migration: Newsletter Subscribers Table
-- Created: 2026-01-25
-- Purpose: Track newsletter subscriptions for waitlist members

-- Create newsletter_subscribers table
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  clerk_user_id text UNIQUE NOT NULL,
  email text NOT NULL,
  first_name text,
  last_name text,
  is_subscribed boolean DEFAULT true,
  subscribed_at timestamp with time zone DEFAULT now(),
  unsubscribed_at timestamp with time zone,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Create index on clerk_user_id for faster lookups
CREATE INDEX IF NOT EXISTS idx_newsletter_subscribers_clerk_user_id
  ON newsletter_subscribers(clerk_user_id);

-- Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_newsletter_subscribers_email
  ON newsletter_subscribers(email);

-- Create index on is_subscribed for filtering active subscribers
CREATE INDEX IF NOT EXISTS idx_newsletter_subscribers_is_subscribed
  ON newsletter_subscribers(is_subscribed);

-- Enable Row Level Security
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Create policy: Users can only view/update their own subscription
CREATE POLICY "Users can view their own subscription"
  ON newsletter_subscribers
  FOR SELECT
  USING (auth.uid()::text = clerk_user_id);

CREATE POLICY "Users can insert their own subscription"
  ON newsletter_subscribers
  FOR INSERT
  WITH CHECK (auth.uid()::text = clerk_user_id);

CREATE POLICY "Users can update their own subscription"
  ON newsletter_subscribers
  FOR UPDATE
  USING (auth.uid()::text = clerk_user_id);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_newsletter_subscribers_updated_at
  BEFORE UPDATE ON newsletter_subscribers
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Add comment to table
COMMENT ON TABLE newsletter_subscribers IS 'Stores newsletter subscription preferences for waitlist members';
