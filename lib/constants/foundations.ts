// File: lib/constants/foundations.ts
// Created: 2025-11-16
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Foundation Configuration (12 Relationship Principles) - CANONICAL SOURCE
// CHANGES v2.0.0: Added missing foundations (playfulness, vision, humor), added FOUNDATIONS_ARRAY export

import {
  Shield,
  ShieldCheck,
  Target,
  MessageCircle,
  Eye,
  HeartHandshake,
  Heart,
  Award,
  Sparkles,
  Smile,
  Telescope,
  Compass,
  Lightbulb,
  type LucideIcon,
} from 'lucide-react';

export interface Foundation {
  id: string;
  name: string;
  color: string;
  icon: LucideIcon;
  category: string;
  description: string;
  displayOrder: number;
}

/**
 * CANONICAL foundation definitions - Single Source of Truth
 * All features should import from here, never duplicate
 */
export const FOUNDATIONS: Record<string, Foundation> = {
  trust: {
    id: 'trust',
    name: 'Trust',
    color: '#059669', // emerald-600
    icon: Shield,
    category: 'Psychological Safety & Regulation',
    description: 'Building safety and reliability in your relationship',
    displayOrder: 1,
  },
  communication: {
    id: 'communication',
    name: 'Communication',
    color: '#ff6f61', // coral-500 (primary brand)
    icon: MessageCircle,
    category: 'Expression & Connection',
    description: 'Expressing thoughts and feelings effectively',
    displayOrder: 2,
  },
  intimacy: {
    id: 'intimacy',
    name: 'Intimacy',
    color: '#EC4899', // pink-500
    icon: Heart,
    category: 'Intimacy & Bonding',
    description: 'Deepening emotional and physical connection',
    displayOrder: 3,
  },
  safety: {
    id: 'safety',
    name: 'Safety',
    color: '#1e3a8a', // blue-900
    icon: ShieldCheck,
    category: 'Psychological Safety & Regulation',
    description: 'Creating emotional security and comfort',
    displayOrder: 4,
  },
  boundaries: {
    id: 'boundaries',
    name: 'Boundaries',
    color: '#7c3aed', // purple-600
    icon: Target,
    category: 'Psychological Safety & Regulation',
    description: 'Establishing healthy limits and respect',
    displayOrder: 5,
  },
  respect: {
    id: 'respect',
    name: 'Respect',
    color: '#78350f', // amber-900
    icon: Award,
    category: 'Expression & Connection',
    description: 'Honoring each other\'s worth and dignity',
    displayOrder: 6,
  },
  playfulness: {
    id: 'playfulness',
    name: 'Playfulness',
    color: '#e11d48', // rose-600
    icon: Sparkles,
    category: 'Development & Joy',
    description: 'Bringing joy and lightness to your bond',
    displayOrder: 7,
  },
  vision: {
    id: 'vision',
    name: 'Vision',
    color: '#6366f1', // indigo-500
    icon: Telescope,
    category: 'Development & Joy',
    description: 'Aligning on future dreams and goals',
    displayOrder: 8,
  },
  honesty: {
    id: 'honesty',
    name: 'Honesty',
    color: '#eab308', // yellow-500
    icon: Eye,
    category: 'Expression & Connection',
    description: 'Speaking truth with kindness and courage',
    displayOrder: 9,
  },
  humor: {
    id: 'humor',
    name: 'Humor',
    color: '#84cc16', // lime-500
    icon: Smile,
    category: 'Development & Joy',
    description: 'Finding laughter together through challenges',
    displayOrder: 10,
  },
  emotional_intelligence: {
    id: 'emotional_intelligence',
    name: 'Emotional Intelligence',
    color: '#0891b2', // cyan-600
    icon: Lightbulb,
    category: 'Expression & Connection',
    description: 'Understanding and managing emotions wisely',
    displayOrder: 11,
  },
  integrity: {
    id: 'integrity',
    name: 'Integrity',
    color: '#0f766e', // teal-700 (matches config/foundations.ts)
    icon: Compass,
    category: 'Psychological Safety & Regulation',
    description: 'Aligning actions with values and principles',
    displayOrder: 12,
  },
};

/**
 * Array export for iteration (sorted by displayOrder)
 * Use this for: mapping, filtering, dropdown options
 */
export const FOUNDATIONS_ARRAY = Object.values(FOUNDATIONS).sort(
  (a, b) => a.displayOrder - b.displayOrder
);

/**
 * Get foundation metadata by ID
 * O(1) lookup performance
 */
export function getFoundationById(id: string): Foundation | undefined {
  return FOUNDATIONS[id];
}

/**
 * Get foundation color by ID
 * Returns coral default if not found
 */
export function getFoundationColor(id: string): string {
  return FOUNDATIONS[id]?.color || '#ff6f61';
}

/**
 * Get foundation icon by ID
 * Returns Shield default if not found
 */
export function getFoundationIcon(id: string): LucideIcon {
  return FOUNDATIONS[id]?.icon || Shield;
}

/**
 * Foundation categories for grouping
 */
export const FOUNDATION_CATEGORIES = [
  'Psychological Safety & Regulation',
  'Expression & Connection',
  'Intimacy & Bonding',
  'Development & Joy',
] as const;

/**
 * Get foundations by category
 */
export function getFoundationsByCategory(
  category: typeof FOUNDATION_CATEGORIES[number]
): Foundation[] {
  return FOUNDATIONS_ARRAY.filter((f) => f.category === category);
}
