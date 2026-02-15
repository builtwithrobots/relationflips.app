// File: lib/supabase/questions.ts
// Created: 2026-01-13
// Version: 3.0.0
// Last Version: 2.0.0
// RelationFlips™ - Question Database Service
// Purpose: Query questions with foundation+vibe filtering, directed question handling
// CHANGES v3.0.0: Added getSandboxSessionQuestions for /flipsession-beta Early Adopter testing

import { createServerSupabaseClient } from './server';

// Anti-stale configuration
const ANTI_STALE_LOOKBACK_DAYS = 30; // Exclude questions seen in last 30 days
const ANTI_STALE_MAX_EXCLUSIONS = 200; // Max questions to exclude (performance guard)

export interface DatabaseQuestion {
  id: string;
  question_text: string;
  foundation: string;
  vibe: string;
  directed: string | null;
  template_if_directed: string | null;
  character_count: number;
  book_recommendation: string | null;
  combo_key: string | null;
  created_at: string;
  why_it_matters: string | null;
}

/**
 * Get random questions for Plus session
 * Mixes directed and non-directed questions, filtered by foundation+vibe
 * 
 * @param foundations - Array of foundation names to filter by (null = all)
 * @param vibe - Vibe level (chill, bold, wild)
 * @param count - Number of questions to return
 * @returns Array of random questions
 */
export async function getPlusSessionQuestions(
  foundations: string[] | null,
  vibe: 'chill' | 'bold' | 'wild',
  count: number
): Promise<DatabaseQuestion[]> {
  const supabase = await createServerSupabaseClient();

  let query = supabase
    .from('questions')
    .select('id, question_text, foundation, vibe, directed, template_if_directed, character_count, book_recommendation, combo_key, created_at, why_it_matters')
    .eq('vibe', vibe)
    .eq('content_status', 'published');

  // Filter by foundations if specified
  if (foundations && foundations.length > 0) {
    query = query.in('foundation', foundations);
  }

  const { data, error } = await query;

  if (error) {
    console.error('❌ Error fetching questions:', error);
    return [];
  }

  if (!data || data.length === 0) {
    console.warn('⚠️ No questions found for criteria:', { foundations, vibe });
    return [];
  }

  // Randomly shuffle and select requested count
  const shuffled = data.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

/**
 * Replace [HOST] and [GUEST] tokens in directed questions
 * Limits names to 12 characters to maintain mobile character limits
 * 
 * @param questionText - Question text with potential tokens
 * @param participantNames - Array of participant names
 * @returns Personalized question text
 */
export function personalizeQuestion(
  questionText: string,
  participantNames: string[]
): string {
  if (!questionText.includes('[')) {
    return questionText;
  }

  let personalized = questionText;

  // Limit names to 12 characters for mobile display
  const names = participantNames.map(name => 
    name.length > 12 ? name.substring(0, 12) : name
  );

  // Replace tokens (supports up to 4 participants)
  if (names[0]) personalized = personalized.replace(/\[HOST\]/g, names[0]);
  if (names[1]) personalized = personalized.replace(/\[GUEST\]/g, names[1]);
  if (names[2]) personalized = personalized.replace(/\[P3\]/g, names[2]);
  if (names[3]) personalized = personalized.replace(/\[P4\]/g, names[3]);

  return personalized;
}

/**
 * Get questions for Standard session (non-Plus)
 * Used by StandardSessionWrapper
 *
 * Anti-stale algorithm: If userId provided, excludes questions seen in last 30 days
 *
 * @param foundations - Array of foundation names to filter by (null = all)
 * @param vibe - Vibe level (chill, bold, wild) - pass null to get all vibes
 * @param participantCount - Number of participants
 * @param count - Number of questions to return
 * @param userId - Optional user ID for anti-stale filtering
 */
export async function getStandardSessionQuestions(
  foundations: string[] | null,
  vibe: 'chill' | 'bold' | 'wild' | null,
  participantCount: number,
  count: number,
  userId?: string
): Promise<DatabaseQuestion[]> {
  const supabase = await createServerSupabaseClient();

  // Step 1: Get excluded question IDs if userId provided (anti-stale)
  let excludedIds: string[] = [];
  if (userId) {
    const lookbackDate = new Date();
    lookbackDate.setDate(lookbackDate.getDate() - ANTI_STALE_LOOKBACK_DAYS);

    const { data: historyData } = await supabase
      .from('user_question_history')
      .select('question_id')
      .eq('user_id', userId)
      .gte('seen_at', lookbackDate.toISOString())
      .limit(ANTI_STALE_MAX_EXCLUSIONS);

    if (historyData && historyData.length > 0) {
      excludedIds = historyData.map(h => h.question_id);
      console.log(`[AntiStale] Excluding ${excludedIds.length} recently-seen questions for user`);
    }
  }

  // Step 2: Build the main query
  let query = supabase
    .from('questions')
    .select('id, question_text, foundation, vibe, directed, template_if_directed, character_count, book_recommendation, combo_key, created_at, why_it_matters')
    .eq('content_status', 'published');

  // Filter by vibe if specified (null = all vibes for VibeCheck pre-fetch)
  if (vibe) {
    query = query.eq('vibe', vibe);
  }

  // Filter by foundations if specified
  if (foundations && foundations.length > 0) {
    query = query.in('foundation', foundations);
  }

  // For Standard: prefer non-directed questions for simplicity
  // (directed questions work better with voice/turn-taking in Plus)
  // Note: directed can be null, false, or 'false' depending on creation path — match all non-'true' values
  query = query.or('directed.is.null,directed.neq.true');

  // Exclude recently-seen questions (anti-stale)
  if (excludedIds.length > 0) {
    // Supabase doesn't have direct "not in" - use filter
    query = query.not('id', 'in', `(${excludedIds.join(',')})`);
  }

  const { data, error } = await query;

  if (error) {
    console.error('❌ Error fetching standard questions:', error);
    return [];
  }

  if (!data || data.length === 0) {
    console.warn('⚠️ No questions found for criteria:', { foundations, vibe });

    // Fallback: If anti-stale excluded too many, try without exclusions
    if (excludedIds.length > 0) {
      console.log('[AntiStale] Retrying without exclusions...');
      return getStandardSessionQuestions(foundations, vibe, participantCount, count);
    }
    return [];
  }

  // Randomly shuffle and select
  const shuffled = data.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

/**
 * Get sandbox-curated questions for /flipsession-beta (Early Adopter testing)
 * Identical to getStandardSessionQuestions but filters to is_sandbox_curated = true
 *
 * Anti-stale algorithm: If userId provided, excludes questions seen in last 30 days
 *
 * @param foundations - Array of foundation names to filter by (null = all)
 * @param vibe - Vibe level (chill, bold, wild) - pass null to get all vibes
 * @param participantCount - Number of participants
 * @param count - Number of questions to return
 * @param userId - Optional user ID for anti-stale filtering
 */
export async function getSandboxSessionQuestions(
  foundations: string[] | null,
  vibe: 'chill' | 'bold' | 'wild' | null,
  participantCount: number,
  count: number,
  userId?: string
): Promise<DatabaseQuestion[]> {
  const supabase = await createServerSupabaseClient();

  // Step 1: Get excluded question IDs if userId provided (anti-stale)
  let excludedIds: string[] = [];
  if (userId) {
    const lookbackDate = new Date();
    lookbackDate.setDate(lookbackDate.getDate() - ANTI_STALE_LOOKBACK_DAYS);

    const { data: historyData } = await supabase
      .from('user_question_history')
      .select('question_id')
      .eq('user_id', userId)
      .gte('seen_at', lookbackDate.toISOString())
      .limit(ANTI_STALE_MAX_EXCLUSIONS);

    if (historyData && historyData.length > 0) {
      excludedIds = historyData.map(h => h.question_id);
      console.log(`[AntiStale][Sandbox] Excluding ${excludedIds.length} recently-seen questions for user`);
    }
  }

  // Step 2: Build the main query
  let query = supabase
    .from('questions')
    .select('id, question_text, foundation, vibe, directed, template_if_directed, character_count, book_recommendation, combo_key, created_at, why_it_matters')
    .eq('content_status', 'published')
    .eq('is_sandbox_curated', true); // ← ONLY DIFFERENCE: Filter to sandbox-curated questions

  // Filter by vibe if specified (null = all vibes for VibeCheck pre-fetch)
  if (vibe) {
    query = query.eq('vibe', vibe);
  }

  // Filter by foundations if specified
  if (foundations && foundations.length > 0) {
    query = query.in('foundation', foundations);
  }

  // For Standard: prefer non-directed questions for simplicity
  // (directed questions work better with voice/turn-taking in Plus)
  // Note: directed can be null, false, or 'false' depending on creation path — match all non-'true' values
  query = query.or('directed.is.null,directed.neq.true');

  // Exclude recently-seen questions (anti-stale)
  if (excludedIds.length > 0) {
    // Supabase doesn't have direct "not in" - use filter
    query = query.not('id', 'in', `(${excludedIds.join(',')})`);
  }

  const { data, error } = await query;

  if (error) {
    console.error('❌ Error fetching sandbox questions:', error);
    return [];
  }

  if (!data || data.length === 0) {
    console.warn('⚠️ No sandbox questions found for criteria:', { foundations, vibe });

    // Fallback: If anti-stale excluded too many, try without exclusions
    if (excludedIds.length > 0) {
      console.log('[AntiStale][Sandbox] Retrying without exclusions...');
      return getSandboxSessionQuestions(foundations, vibe, participantCount, count);
    }
    return [];
  }

  // Randomly shuffle and select
  const shuffled = data.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

/**
 * Record that a user has seen a question (for anti-stale algorithm)
 */
export async function recordQuestionSeen(
  userId: string,
  questionId: string,
  sessionId?: string,
  vibe?: string,
  foundation?: string,
  vote?: 'love' | 'meh' | 'skip'
): Promise<boolean> {
  const supabase = await createServerSupabaseClient();

  const { error } = await supabase
    .from('user_question_history')
    .upsert({
      user_id: userId,
      question_id: questionId,
      session_id: sessionId,
      vibe,
      foundation,
      vote,
      seen_at: new Date().toISOString()
    }, {
      onConflict: 'user_id,question_id,session_id'
    });

  if (error) {
    console.error('❌ Error recording question history:', error);
    return false;
  }
  return true;
}

/**
 * Record multiple questions seen in a batch (more efficient for session start)
 */
export async function recordQuestionsBatchSeen(
  userId: string,
  questionIds: string[],
  sessionId?: string,
  vibe?: string
): Promise<boolean> {
  if (questionIds.length === 0) return true;

  const supabase = await createServerSupabaseClient();

  const records = questionIds.map(questionId => ({
    user_id: userId,
    question_id: questionId,
    session_id: sessionId,
    vibe,
    seen_at: new Date().toISOString()
  }));

  const { error } = await supabase
    .from('user_question_history')
    .insert(records);

  if (error) {
    console.error('❌ Error batch recording question history:', error);
    return false;
  }

  console.log(`[AntiStale] Recorded ${questionIds.length} questions as seen for user`);
  return true;
}
