// File: lib/books/types.ts
// Created: 2026-01-05
// Version: 2.3.0
// Last Version: 2.2.0
// RelationFlips™ - Book Library Type Definitions (Reading Status System)
// CHANGES v2.3.0: Added related_foundations field to FoundationBook interface

import type { Foundation } from '@/lib/constants/foundations';

/**
 * Reading status enum for user books
 * Replaces boolean flags with single status column
 */
export type ReadingStatus = 'next' | 'reading' | 'read';

/**
 * Database book record from foundation_books table
 * Matches existing Supabase schema exactly
 */
export interface FoundationBook {
  id: string;
  foundation: string;
  related_foundations: string[] | null; // Additional foundations this book covers
  vibe_level: 'chill' | 'spicy' | 'wild' | null;
  priority_level: 'primary' | 'secondary' | 'tertiary';
  title: string;
  author: string;
  asin: string;
  cover_image_url: string | null;
  rating: number | null;
  review_count: number | null;
  summary: string | null;
  audible_available: boolean | null;
  audible_asin: string | null;
  content_badges: string[] | null;
  why_it_matters: string | null;
  review_summary: string | null;
  positioning_notes: string | null;
  availability_status: string | null;
  research_source: string | null;
  researched_by: string | null;
  researched_at: string | null;
  created_at: string;
  updated_at: string;
  micro_journey_tags: string[] | null;
  link_status: string | null;
  last_checked: string | null;
  amazon_link_status: string | null;
  audible_link_status: string | null;
  relationship_stage: string[] | null;
}

/**
 * User unlock record from user_unlocked_books table
 */
export interface UserUnlockedBook {
  id: string;
  user_id: string;
  book_id: string;
  unlocked_at: string;
  unlock_source: string | null;
  session_id: string | null;
  reading_status: ReadingStatus; // New single-column status
  // Legacy columns (kept for migration safety)
  has_started_reading?: boolean;
  reading_started_at?: string | null;
  has_completed?: boolean;
  completed_at?: string | null;
}

/**
 * Combined book with user unlock status AND reading status
 * Used in UI components
 */
export interface BookWithUnlockStatus extends FoundationBook {
  isUnlocked: boolean;
  unlockedAt?: string;
  unlockSource?: string;
  readingStatus?: ReadingStatus; // New single status field
  readerCount?: number; // Calculated from aggregate query
}

/**
 * Foundation statistics for progress tracking
 */
export interface FoundationStats {
  foundation: string;
  totalBooks: number;
  unlockedBooks: number;
  primaryBooks: number;
  secondaryBooks: number;
  tertiaryBooks: number;
  hasBooks: boolean; // True if any books exist for this foundation
}

/**
 * Foundation with runtime status and stats
 * Uses canonical Foundation type + adds runtime data
 */
export interface FoundationWithStatus extends Foundation {
  stats: FoundationStats;
  books: BookWithUnlockStatus[];
  hasBooks: boolean;
}

/**
 * Book unlock request payload
 */
export interface UnlockBookRequest {
  userId: string;
  bookId: string;
  unlockSource: string; // e.g., 'flipsession_trust_chill'
  sessionId?: string;
}

/**
 * Book recommendation with AI reasoning
 */
export interface BookRecommendation {
  book: FoundationBook;
  reason: string;
  confidence: number; // 0-1 score
  foundation: string;
  vibeLevel: 'chill' | 'spicy' | 'wild';
}

/**
 * Library sort options
 */
export type BookSortOption = 
  | 'foundation' 
  | 'rating' 
  | 'popularity' 
  | 'recently_added' 
  | 'alphabetical';

/**
 * Library filter state
 */
export interface LibraryFilters {
  foundation?: string;
  vibeLevel?: 'chill' | 'spicy' | 'wild';
  priorityLevel?: 'primary' | 'secondary' | 'tertiary';
  unlockedOnly?: boolean;
  sortBy: BookSortOption;
}

/**
 * Unlock analytics data
 */
export interface UnlockAnalytics {
  totalUnlocks: number;
  unlocksByFoundation: Record<string, number>;
  unlocksBySource: Record<string, number>;
  recentUnlocks: UserUnlockedBook[];
  mostPopularBooks: Array<{
    book: FoundationBook;
    unlockCount: number;
  }>;
}
