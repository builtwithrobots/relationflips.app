// File: components/universal-flip-card/types.ts
// Created: 2024-12-05
// Version: 1.3.0
// Last Version: 1.2.0
// RelationFlips™ - Universal Flip Card Type Definitions
// CHANGES v1.3.0: Phase 5.5 follow-up. Added `swipeEnabled` to UniversalCardProps
//   so consumers can opt into the horizontal swipe gesture (advance / go back)
//   driven by the card's own motion wrapper. This replaces the external drag
//   wrapper in StandardActiveSession that broke 3D perspective + pointer events.

import type { StylingOverrides } from '@/lib/animation-theme/export-schema';

// ================================================================
// CORE CARD TYPES
// ================================================================

export type VibeLevel = 'chill' | 'bold' | 'wild';
export type CardAnimationState = 'entering' | 'showing' | 'exiting';
export type CardMode = 'demo' | 'session' | 'testing';

// ================================================================
// ANIMATION CONFIGURATION
// ================================================================

export interface AnimationTimings {
  duration: number;
  ease?: number[] | string;
}

export interface AnimationOverrides {
  entry?: Partial<{
    duration: number;
    distance: number;
    ease: number[];
    settleDelay: number;
  }>;
  exit?: Partial<{
    duration: number;
    distance: number;
    scale: number;
    ease: number[];
    delayBeforeNext: number;
  }>;
  flip?: Partial<{
    duration: number;
    ease: number[];
  }>;
  pile?: Partial<{
    duration: number;
    ease: number[];
    stagger: number;
    randomness?: {
      skewY?: number;
      rotation?: number;
    };
  }>;
  rest?: number;
}

// ================================================================
// CARD COMPONENT PROPS
// ================================================================

export interface UniversalCardProps {
  // Required content
  question: string;
  foundation: string;
  vibe: VibeLevel;

  // Optional metadata
  questionId?: string;  // Database ID for debugging/admin display
  participantNames?: string[];  // Names of participants for card back personalization

  // Card enrichment content (Why It Matters & Book Recommendation)
  whyItMatters?: string | null;
  hasBook?: boolean;  // Whether a book recommendation is available

  // Animation state
  cardRotation?: number;
  animationState?: CardAnimationState;

  // Mode
  mode?: CardMode;

  // Display
  isMobile?: boolean;  // Explicit mobile/desktop control (overrides responsive breakpoints)

  // Navigation
  showNavigation?: boolean;
  canNavigateNext?: boolean;
  canNavigatePrev?: boolean;

  // Callbacks
  onFlip?: () => void;
  onNext?: () => void;
  onPrev?: () => void;
  onDiscard?: () => void;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  /** When true, horizontal drag on the card wrapper advances (left swipe) or
   *  goes back (right swipe). Caller is responsible for disabling during
   *  transitions, voting, modal open, or prefers-reduced-motion. */
  swipeEnabled?: boolean;
  onWhyItMattersClick?: () => void;  // Opens Why It Matters modal
  onBookClick?: () => void;  // Opens Book Recommendation modal

  // Styling
  className?: string;

  // Animation customization
  animationOverrides?: AnimationOverrides;

  // Styling customization (for portable exports)
  stylingOverrides?: StylingOverrides;
}

// ================================================================
// DISCARD PILE TYPES
// ================================================================

export interface DiscardCard {
  id: string;
  foundation: string;
  vibe: VibeLevel;
  participantNames?: string[];  // Names of participants for card back personalization
  offset?: {
    x: number;
    y: number;
    rotation: number;
    skewY?: number;  // Y-axis skew for casual shuffle effect
  };
}

// ================================================================
// TESTING TYPES
// ================================================================

export interface TestingControls {
  flipSpeed: number;
  discardSpeed: number;
  entrySpeed: number;
  autoPlay: boolean;
  mobileView: boolean;
}

export interface MockCard {
  id: string;
  question: string;
  foundation: string;
  vibe: VibeLevel;
}
