// File: lib/utils/question-helpers.ts
// Created: 2026-01-13
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Client-Safe Question Utilities
// CHANGES: Added why_it_matters and assignedBook fields for card enrichment

import type { FoundationBook } from '@/lib/books/types';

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
  // Card enrichment fields
  why_it_matters?: string | null;
  assignedBook?: FoundationBook | null;
}

/**
 * Replace [HOST] and [GUEST] tokens in directed questions
 * Limits names to 12 characters to maintain mobile character limits
 * Client-safe utility (no server imports)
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
