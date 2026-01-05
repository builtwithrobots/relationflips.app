// File: lib/books/constants.ts
// Created: 2026-01-05
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - 12 Foundation Metadata with Brand Colors
// CHANGES v1.0.0: Initial foundation definitions matching questions database

import type { FoundationMetadata } from './types';

/**
 * 12 RelationFlips Foundations with icons, colors, and display order
 * Colors from globals.css design system
 */
export const FOUNDATIONS: FoundationMetadata[] = [
  {
    id: 'trust',
    name: 'Trust',
    icon: '🛡️',
    color: '#059669', // emerald-600
    description: 'Building safety and reliability in your relationship',
    displayOrder: 1
  },
  {
    id: 'communication',
    name: 'Communication',
    icon: '💬',
    color: '#ff6f61', // coral-500 (primary brand)
    description: 'Expressing thoughts and feelings effectively',
    displayOrder: 2
  },
  {
    id: 'intimacy',
    name: 'Intimacy',
    icon: '💕',
    color: '#EC4899', // pink-500
    description: 'Deepening emotional and physical connection',
    displayOrder: 3
  },
  {
    id: 'safety',
    name: 'Safety',
    icon: '🤝',
    color: '#3B82F6', // blue-500
    description: 'Creating emotional security and comfort',
    displayOrder: 4
  },
  {
    id: 'boundaries',
    name: 'Boundaries',
    icon: '⚖️',
    color: '#8B5CF6', // purple-500
    description: 'Establishing healthy limits and respect',
    displayOrder: 5
  },
  {
    id: 'respect',
    name: 'Respect',
    icon: '🙏',
    color: '#2d7d7d', // teal-600 (accent brand)
    description: 'Honoring each other\'s worth and dignity',
    displayOrder: 6
  },
  {
    id: 'playfulness',
    name: 'Playfulness',
    icon: '🎉',
    color: '#F59E0B', // amber-500
    description: 'Bringing joy and lightness to your bond',
    displayOrder: 7
  },
  {
    id: 'vision',
    name: 'Vision',
    icon: '🔭',
    color: '#06B6D4', // cyan-500
    description: 'Aligning on future dreams and goals',
    displayOrder: 8
  },
  {
    id: 'honesty',
    name: 'Honesty',
    icon: '✨',
    color: '#10B981', // green-500
    description: 'Speaking truth with kindness and courage',
    displayOrder: 9
  },
  {
    id: 'humor',
    name: 'Humor',
    icon: '😄',
    color: '#F97316', // orange-500
    description: 'Finding laughter together through challenges',
    displayOrder: 10
  },
  {
    id: 'emotional_intelligence',
    name: 'Emotional Intelligence',
    icon: '🧠',
    color: '#A855F7', // purple-500
    description: 'Understanding and managing emotions wisely',
    displayOrder: 11
  },
  {
    id: 'integrity',
    name: 'Integrity',
    icon: '💎',
    color: '#14B8A6', // teal-500
    description: 'Aligning actions with values and principles',
    displayOrder: 12
  }
];

/**
 * Get foundation metadata by ID
 */
export function getFoundationById(id: string): FoundationMetadata | undefined {
  return FOUNDATIONS.find(f => f.id === id);
}

/**
 * Get foundation color by ID
 */
export function getFoundationColor(id: string): string {
  return getFoundationById(id)?.color || '#ff6f61'; // Default to coral
}

/**
 * Sort options for library
 */
export const BOOK_SORT_OPTIONS = [
  { value: 'foundation', label: 'Foundation' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'popularity', label: 'Most Popular' },
  { value: 'recently_added', label: 'Recently Added' },
  { value: 'alphabetical', label: 'Alphabetical' }
] as const;
