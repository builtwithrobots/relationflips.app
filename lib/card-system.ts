// File: lib/card-system.ts
// Created: 2024-12-03
// Version: 1.0.0
// RelationFlips™ - Universal Card System
// Purpose: Single source of truth for all card animations, styles, and behaviors

import type { VibeLevel } from '@/app/(features)/flip-session/types';

/**
 * CARD ANIMATION SYSTEM
 * Used everywhere: Hero, Session App, Marketing Pages, FAQ
 */

// Premium easing curves
export const EASING = {
  outExpo: [0.16, 1, 0.3, 1],      // Elegant deceleration
  outQuart: [0.25, 1, 0.5, 1],     // Smooth deceleration
  outCubic: [0.33, 1, 0.68, 1],    // Buttery smooth
  flip: [0.23, 1, 0.32, 1],        // Smooth flip
} as const;

export const CARD_ANIMATIONS = {
  // Card entering from above
  entry: {
    duration: 1.4,              // Elegant descent
    distance: -120,             // Pixels from top
    ease: EASING.outExpo,
    settleDelay: 0.1,           // Pause before flip
  },
  
  // Card exiting downward
  exit: {
    duration: 0.6,              // Quick drop
    distance: 12,               // Minimal drop for depth
    scale: 0.92,                // Slight shrink
    ease: EASING.outQuart,
    delayBeforeNext: 0.15,      // Pause for pile settle
  },
  
  // 3D flip animation
  flip: {
    duration: 0.7,              // Snappy flip
    ease: EASING.flip,
  },
  
  // Discard pile settlement
  pile: {
    duration: 0.4,              // Fast settle
    ease: EASING.outCubic,
    stagger: 0.02,              // Subtle stagger for depth
  },
  
  // How long card shows before next
  rest: 2500,                   // 2.5 seconds
} as const;

/**
 * CARD VISUAL STYLES
 * Consistent appearance across all contexts
 */

export const CARD_STYLES = {
  // Layout
  borderRadius: 'rounded-2xl',
  shadow: 'shadow-2xl',
  
  // Dimensions (mobile-first)
  size: {
    mobile: {
      width: 'max-w-[260px]',
      height: 'h-[380px]',
    },
    desktop: {
      width: 'max-w-[360px]',
      height: 'h-[480px]',
    },
  },
  
  // Spacing
  padding: {
    sm: 'p-6',
    md: 'p-8',
    lg: 'p-10',
  },
  
  // Foundation color bar
  colorBar: {
    height: 'h-3 sm:h-4',
  },
  
  // 3D perspective
  perspective: '1500px',
} as const;

/**
 * CARD TYPOGRAPHY
 * Font sizes and weights per context
 */

export const CARD_TYPOGRAPHY = {
  // Question text on front
  question: {
    mobile: 'text-xl',
    tablet: 'sm:text-2xl',
    desktop: 'md:text-3xl',
    weight: 'font-bold',
    color: 'text-gray-900',
    leading: 'leading-tight',
  },
  
  // Foundation name on back
  foundation: {
    mobile: 'text-xl',
    tablet: 'sm:text-2xl',
    desktop: 'md:text-3xl',
    weight: 'font-extrabold',
    transform: 'uppercase tracking-wider',
    shadow: 'drop-shadow-lg',
  },
  
  // Vibe text on back
  vibe: {
    mobile: 'text-2xl',
    tablet: 'sm:text-3xl',
    desktop: 'md:text-4xl',
    weight: 'font-normal',
  },
  
  // Small text (foundation label, branding)
  small: {
    size: 'text-xs sm:text-sm',
    transform: 'uppercase tracking-wide',
  },
} as const;

/**
 * ANIMATION STATE MACHINE
 * Tracks card lifecycle
 */

export type CardAnimationState = 
  | 'idle'      // Card at rest
  | 'entering'  // Card entering from top
  | 'flipping'  // Mid-flip animation
  | 'exiting'   // Card exiting to pile
  | 'discarded'; // In discard pile

/**
 * CARD BEHAVIOR PRESETS
 * Different contexts need different behaviors
 */

export const CARD_BEHAVIORS = {
  // Hero demo - auto-plays, shows off features
  hero: {
    autoPlay: true,
    autoFlip: true,
    clickToFlip: false,
    showDiscardPile: true,
    maxDiscardVisible: 3,
  },
  
  // Session app - user controlled, full features
  session: {
    autoPlay: false,
    autoFlip: false,
    clickToFlip: true,
    showDiscardPile: true,
    maxDiscardVisible: 5,
    enableVoice: true,
    enableInsights: true,
  },
  
  // Marketing pages - simplified demo
  marketing: {
    autoPlay: true,
    autoFlip: true,
    clickToFlip: true,
    showDiscardPile: false,
  },
  
  // Static display (FAQ, docs)
  static: {
    autoPlay: false,
    autoFlip: false,
    clickToFlip: true,
    showDiscardPile: false,
  },
} as const;

/**
 * DISCARD PILE SYSTEM
 * Visual stacking effect
 */

export const DISCARD_PILE_CONFIG = {
  // Maximum visible cards in pile
  maxVisible: 5,
  
  // Stagger amounts for depth perception
  offsetX: 2,        // Horizontal offset per card
  offsetY: 3,        // Vertical offset per card
  rotation: 1.5,     // Rotation variance (degrees)
  scale: 0.98,       // Scale reduction per card
  
  // Z-index management
  baseZIndex: 1,
  
  // Opacity for depth
  opacityReduction: 0.15, // Per card in stack
} as const;

/**
 * VIBE-SPECIFIC STYLING
 * Visual adjustments per vibe level
 */

export const VIBE_STYLES: Record<VibeLevel, {
  accentColor: string;
  gradient: string;
  buttonStyle: string;
}> = {
  chill: {
    accentColor: 'text-teal-600',
    gradient: 'from-teal-500 to-cyan-600',
    buttonStyle: 'bg-teal-100 text-teal-700 hover:bg-teal-200',
  },
  bold: {
    accentColor: 'text-coral-600',
    gradient: 'from-coral-500 to-peach-500',
    buttonStyle: 'bg-coral-100 text-coral-700 hover:bg-coral-200',
  },
  wild: {
    accentColor: 'text-pink-600',
    gradient: 'from-pink-500 to-rose-600',
    buttonStyle: 'bg-pink-100 text-pink-700 hover:bg-pink-200',
  },
};

/**
 * FOUNDATION COLOR MAPPING
 * Integration with 12 relationship foundations
 */

export const FOUNDATION_COLORS: Record<string, string> = {
  'Trust': '#059669',
  'Safety': '#1e3a8a',
  'Integrity': '#0f766e',
  'Communication': '#ff6f61',
  'Honesty': '#eab308',
  'Emotional Intelligence': '#0891b2',
  'Intimacy': '#ec4899',
  'Respect': '#78350f',
  'Boundaries': '#7c3aed',
  'Playfulness': '#e11d48',
  'Humor': '#84cc16',
  'Vision': '#6366f1',
};

/**
 * Helper function to get foundation color
 */
export function getFoundationColor(foundation: string): string {
  return FOUNDATION_COLORS[foundation] || '#ff6f61'; // Fallback to coral
}

/**
 * RESPONSIVE BREAKPOINTS
 * Match Tailwind defaults
 */

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
} as const;

/**
 * ACCESSIBILITY
 * Reduced motion support
 */

export const REDUCED_MOTION_ANIMATIONS = {
  entry: { duration: 0.3, distance: 0 },
  exit: { duration: 0.3, distance: 0, scale: 1 },
  flip: { duration: 0.3 },
  pile: { duration: 0.2, stagger: 0 },
} as const;

/**
 * Export everything as a single system
 */
export const CardSystem = {
  animations: CARD_ANIMATIONS,
  styles: CARD_STYLES,
  typography: CARD_TYPOGRAPHY,
  behaviors: CARD_BEHAVIORS,
  discardPile: DISCARD_PILE_CONFIG,
  vibeStyles: VIBE_STYLES,
  foundationColors: FOUNDATION_COLORS,
  easing: EASING,
  reducedMotion: REDUCED_MOTION_ANIMATIONS,
  getFoundationColor,
} as const;

export default CardSystem;
