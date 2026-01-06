// File: lib/books/constants.ts
// Created: 2026-01-05
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Book Library Constants (Non-Foundation)
// CHANGES v2.0.0: Removed duplicate FOUNDATIONS, now imports from canonical source

import { FOUNDATIONS, FOUNDATIONS_ARRAY, getFoundationById, getFoundationColor } from '@/lib/constants/foundations';
import type { Foundation } from '@/lib/constants/foundations';

/**
 * Re-export canonical foundations for backward compatibility
 * All foundation data comes from /lib/constants/foundations.ts
 */
export { FOUNDATIONS, FOUNDATIONS_ARRAY, getFoundationById, getFoundationColor };
export type { Foundation };

/**
 * Book-specific sort options for library
 */
export const BOOK_SORT_OPTIONS = [
  { value: 'foundation', label: 'Foundation' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'popularity', label: 'Most Popular' },
  { value: 'recently_added', label: 'Recently Added' },
  { value: 'alphabetical', label: 'Alphabetical' }
] as const;

/**
 * Book priority levels
 */
export const PRIORITY_LEVELS = ['primary', 'secondary', 'tertiary'] as const;

/**
 * Vibe levels for book filtering
 */
export const VIBE_LEVELS = ['chill', 'spicy', 'wild'] as const;

/**
 * Book availability statuses
 */
export const AVAILABILITY_STATUSES = [
  'available',
  'out_of_stock',
  'discontinued',
  'coming_soon',
] as const;
