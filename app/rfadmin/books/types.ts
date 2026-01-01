// File: app/rfadmin/books/types.ts
// Created: 2026-01-01
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Book Management Shared Types
// CHANGES: Initial creation

export interface BookResearchResult {
  title: string;
  author: string;
  asin: string;
  coverImageUrl?: string;
  rating?: number;
  reviewCount?: number;
  summary?: string;
  audibleAvailable?: boolean;
  audibleAsin?: string;
  whyItMatters?: string;
  reviewSummary?: string;
  suggestedFoundation?: string;
  suggestedVibe?: string;
  suggestedTags?: string[];
  existingBook?: {
    id: string;
    foundation: string;
    vibe_level: string;
    priority_level: string;
    micro_journey_tags: string[];
  };
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
  thinking?: string;
  bookData?: BookResearchResult;
}

export interface BookPromptTemplate {
  id: string;
  name: string;
  description: string | null;
  system_prompt: string;
  foundation: string;
  vibe_level: string;
  is_public: boolean;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}
