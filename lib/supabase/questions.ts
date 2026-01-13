// File: lib/supabase/questions.ts
// Created: 2026-01-13
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Question Database Service
// Purpose: Query questions with foundation+vibe filtering, directed question handling

import { createServerSupabaseClient } from './server';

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
    .select('id, question_text, foundation, vibe, directed, template_if_directed, character_count, book_recommendation, combo_key, created_at')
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
 */
export async function getStandardSessionQuestions(
  foundations: string[] | null,
  vibe: 'chill' | 'bold' | 'wild',
  participantCount: number,
  count: number
): Promise<DatabaseQuestion[]> {
  const supabase = await createServerSupabaseClient();

  let query = supabase
    .from('questions')
    .select('id, question_text, foundation, vibe, directed, template_if_directed, character_count, book_recommendation, combo_key, created_at')
    .eq('vibe', vibe)
    .eq('content_status', 'published');

  // Filter by foundations if specified
  if (foundations && foundations.length > 0) {
    query = query.in('foundation', foundations);
  }

  // For Standard: prefer non-directed questions for simplicity
  // (directed questions work better with voice/turn-taking in Plus)
  query = query.is('directed', null);

  const { data, error } = await query;

  if (error) {
    console.error('❌ Error fetching standard questions:', error);
    return [];
  }

  if (!data || data.length === 0) {
    console.warn('⚠️ No questions found for criteria:', { foundations, vibe });
    return [];
  }

  // Randomly shuffle and select
  const shuffled = data.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}
