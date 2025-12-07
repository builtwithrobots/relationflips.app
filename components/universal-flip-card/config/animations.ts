// File: components/universal-flip-card/config/animations.ts
// Created: 2024-12-05
// Version: 1.0.2
// Last Version: 1.0.1
// RelationFlips™ - Animation Configuration
// CHANGE: Added pile randomness config for skewY transform

// ================================================================
// PREMIUM EASING CURVES
// ================================================================
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];
export const EASE_OUT_QUART = [0.25, 1, 0.5, 1];
export const EASE_OUT_CUBIC = [0.33, 1, 0.68, 1];

// ================================================================
// ANIMATION CONFIGURATION
// ================================================================
// These values can be adjusted in /admin/decktesting
// Once perfected, lock them in here for brand consistency

export const ANIMATION_CONFIG = {
  // Card entrance animation
  entry: {
    duration: 1.4,          // Slow graceful descent
    distance: -180,         // Start from moderately high above
    ease: EASE_OUT_EXPO,    // Elegant deceleration
    settleDelay: 0.1        // Brief pause after settling before flip
  },
  
  // Card exit/discard animation
  exit: {
    duration: 0.6,          // Quick subtle drop
    distance: 12,           // Minimal drop for depth perception
    scale: 0.92,            // Slight shrink for depth
    ease: EASE_OUT_QUART,   // Smooth deceleration
    delayBeforeNext: 0.15   // Brief pause for pile to settle
  },
  
  // Card flip animation
  flip: {
    duration: 0.7,          // Snappy flip
    ease: [0.23, 1, 0.32, 1]  // Smooth flip curve
  },
  
  // Discard pile settlement animation
  pile: {
    duration: 0.4,          // Fast buttery smooth settle
    ease: EASE_OUT_CUBIC,   // Premium smooth easing
    stagger: 0.02,          // Subtle stagger for depth
    randomness: {
      skewY: 2.5            // ±2.5 degrees Y-axis skew for casual shuffle look
    }
  },
  
  // Time showing question before auto-actions
  rest: 2500  // 2.5 seconds
};

// ================================================================
// ANIMATION PRESETS
// ================================================================
// Quick presets for different use cases

export const ANIMATION_PRESETS = {
  // Fast & snappy for testing
  quick: {
    entry: { duration: 0.8, distance: -80 },
    exit: { duration: 0.4, distance: 8 },
    flip: { duration: 0.5 },
    pile: { duration: 0.3, randomness: { skewY: 2.5 } },
    rest: 1500
  },
  
  // Slow & elegant for presentations
  elegant: {
    entry: { duration: 2.0, distance: -150 },
    exit: { duration: 0.8, distance: 15 },
    flip: { duration: 0.9 },
    pile: { duration: 0.5, randomness: { skewY: 2.5 } },
    rest: 3500
  },
  
  // Default balanced timing
  default: ANIMATION_CONFIG
};

// ================================================================
// HELPER FUNCTIONS
// ================================================================

export function mergeAnimationConfig(
  overrides?: Partial<typeof ANIMATION_CONFIG>
): typeof ANIMATION_CONFIG {
  if (!overrides) return ANIMATION_CONFIG;
  
  return {
    entry: { ...ANIMATION_CONFIG.entry, ...overrides.entry },
    exit: { ...ANIMATION_CONFIG.exit, ...overrides.exit },
    flip: { ...ANIMATION_CONFIG.flip, ...overrides.flip },
    pile: { ...ANIMATION_CONFIG.pile, ...overrides.pile },
    rest: overrides.rest ?? ANIMATION_CONFIG.rest
  };
}
