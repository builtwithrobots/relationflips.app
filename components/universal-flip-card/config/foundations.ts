// File: components/universal-flip-card/config/foundations.ts
// Created: 2024-12-05
// Version: 1.0.1
// Last Version: 1.0.0
// RelationFlips™ - Foundation Colors Configuration
// CHANGE: Updated Respect color from #dc2626 to #78350f (amber)

// ================================================================
// 12 RELATIONSHIP FOUNDATIONS
// ================================================================

export const foundationColors: Record<string, string> = {
  'Trust': '#059669',                    // Emerald green
  'Safety': '#1e3a8a',                   // Deep blue
  'Boundaries': '#7c3aed',               // Purple
  'Communication': '#ff6f61',            // Coral (brand primary)
  'Respect': '#78350f',                  // Amber (UPDATED)
  'Intimacy': '#ec4899',                 // Pink
  'Playfulness': '#e11d48',              // Rose
  'Humor': '#84cc16',                    // Lime green
  'Vision': '#6366f1',                   // Indigo
  'Honesty': '#eab308',                  // Yellow
  'Emotional Intelligence': '#0891b2',   // Cyan
  'Integrity': '#0f766e'                 // Teal-700 (darker, matches intake)
};

// ================================================================
// FOUNDATION METADATA
// ================================================================

export interface FoundationInfo {
  name: string;
  color: string;
  description: string;
  icon?: string;
}

export const foundationMetadata: Record<string, FoundationInfo> = {
  'Trust': {
    name: 'Trust',
    color: foundationColors['Trust'],
    description: 'Building confidence and reliability in relationships'
  },
  'Safety': {
    name: 'Safety',
    color: foundationColors['Safety'],
    description: 'Creating emotional and physical security'
  },
  'Boundaries': {
    name: 'Boundaries',
    color: foundationColors['Boundaries'],
    description: 'Establishing healthy limits and respect'
  },
  'Communication': {
    name: 'Communication',
    color: foundationColors['Communication'],
    description: 'Open, honest, and effective dialogue'
  },
  'Respect': {
    name: 'Respect',
    color: foundationColors['Respect'],
    description: 'Honoring each other\'s worth and dignity'
  },
  'Intimacy': {
    name: 'Intimacy',
    color: foundationColors['Intimacy'],
    description: 'Deep emotional and physical connection'
  },
  'Playfulness': {
    name: 'Playfulness',
    color: foundationColors['Playfulness'],
    description: 'Joy, fun, and lighthearted connection'
  },
  'Humor': {
    name: 'Humor',
    color: foundationColors['Humor'],
    description: 'Shared laughter and lightheartedness'
  },
  'Vision': {
    name: 'Vision',
    color: foundationColors['Vision'],
    description: 'Shared goals and future planning'
  },
  'Honesty': {
    name: 'Honesty',
    color: foundationColors['Honesty'],
    description: 'Truthfulness and transparency'
  },
  'Emotional Intelligence': {
    name: 'Emotional Intelligence',
    color: foundationColors['Emotional Intelligence'],
    description: 'Understanding and managing emotions together'
  },
  'Integrity': {
    name: 'Integrity',
    color: foundationColors['Integrity'],
    description: 'Alignment between values and actions'
  }
};

// ================================================================
// HELPER FUNCTIONS
// ================================================================

export const getFoundationColor = (foundation: string): string => {
  // Normalize foundation name: replace underscores with spaces and convert to title case
  const normalizedFoundation = foundation
    .replace(/_/g, ' ')
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');

  return foundationColors[normalizedFoundation] || foundationColors['Communication'];
};

export const getFoundationInfo = (foundation: string): FoundationInfo | undefined => {
  return foundationMetadata[foundation];
};

export const getAllFoundations = (): string[] => {
  return Object.keys(foundationColors);
};

// ================================================================
// BRAND COLORS
// ================================================================
// Core RelationFlips brand palette

export const BRAND_COLORS = {
  coral: '#ff6f61',      // Primary brand color
  peach: '#ffd9c0',      // Soft secondary
  teal: '#2d7d7d',       // Deep professional
  lightGray: '#f5f5f5',  // Background
  charcoal: '#333333'    // Text
} as const;
