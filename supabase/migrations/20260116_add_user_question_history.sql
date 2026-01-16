-- Migration: Add user_question_history table for anti-stale algorithm
-- Created: 2026-01-16
-- Purpose: Track which questions users have seen to prevent repetition across sessions
-- RelationFlips™ VibeCheck Anti-Stale Algorithm

-- ============================================================================
-- USER QUESTION HISTORY TABLE
-- ============================================================================
-- Tracks every question a user sees during flip sessions.
-- Used to exclude recently-seen questions from future sessions.

CREATE TABLE IF NOT EXISTS user_question_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  -- User who saw the question (references Clerk user via profiles)
  user_id TEXT NOT NULL,

  -- The question that was seen
  question_id UUID NOT NULL REFERENCES questions(id) ON DELETE CASCADE,

  -- Session context (optional - for analytics)
  session_id TEXT,

  -- When the question was seen
  seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Context: what vibe/foundation was active when seen
  vibe TEXT,
  foundation TEXT,

  -- User's reaction (love/meh/skip) - denormalized for quick queries
  vote TEXT CHECK (vote IN ('love', 'meh', 'skip', NULL)),

  -- Prevent duplicate entries for same question in same session
  UNIQUE(user_id, question_id, session_id)
);

-- ============================================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================================

-- Primary query: "Give me questions this user hasn't seen recently"
CREATE INDEX IF NOT EXISTS idx_user_question_history_user_seen
ON user_question_history(user_id, seen_at DESC);

-- Query by question to see how often it's been shown
CREATE INDEX IF NOT EXISTS idx_user_question_history_question
ON user_question_history(question_id);

-- Query by session for session analytics
CREATE INDEX IF NOT EXISTS idx_user_question_history_session
ON user_question_history(session_id)
WHERE session_id IS NOT NULL;

-- Composite index for the anti-stale query pattern
CREATE INDEX IF NOT EXISTS idx_user_question_history_antistale
ON user_question_history(user_id, question_id, seen_at DESC);

-- ============================================================================
-- ROW LEVEL SECURITY
-- ============================================================================

ALTER TABLE user_question_history ENABLE ROW LEVEL SECURITY;

-- Users can only see their own history
CREATE POLICY "Users can view own question history"
ON user_question_history FOR SELECT
USING (auth.uid()::text = user_id);

-- Users can insert their own history
CREATE POLICY "Users can insert own question history"
ON user_question_history FOR INSERT
WITH CHECK (auth.uid()::text = user_id);

-- Service role can do everything (for API routes)
CREATE POLICY "Service role full access to question history"
ON user_question_history FOR ALL
USING (auth.role() = 'service_role');

-- ============================================================================
-- HELPER FUNCTION: Get excluded question IDs for anti-stale
-- ============================================================================

CREATE OR REPLACE FUNCTION get_excluded_question_ids(
  p_user_id TEXT,
  p_lookback_days INTEGER DEFAULT 30,
  p_max_exclusions INTEGER DEFAULT 200
)
RETURNS TABLE(question_id UUID) AS $$
BEGIN
  RETURN QUERY
  SELECT DISTINCT h.question_id
  FROM user_question_history h
  WHERE h.user_id = p_user_id
    AND h.seen_at > NOW() - (p_lookback_days || ' days')::INTERVAL
  ORDER BY h.question_id
  LIMIT p_max_exclusions;
END;
$$ LANGUAGE plpgsql STABLE;

-- ============================================================================
-- COMMENTS
-- ============================================================================

COMMENT ON TABLE user_question_history IS
'Tracks questions seen by users for the anti-stale algorithm. Questions seen in the last N days are excluded from future sessions.';

COMMENT ON FUNCTION get_excluded_question_ids IS
'Returns question IDs that should be excluded for a user based on recent history. Used by the questions API for anti-stale filtering.';
