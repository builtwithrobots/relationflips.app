// File: lib/utils/question-helpers.ts
// Created: 2026-01-13
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Client-Safe Question Utilities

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
