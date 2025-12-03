// File: lib/design-tokens.ts
// Created: 2024-12-03
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Complete Design Token System
// CHANGES: Integrated card-system for universal flip card animations

import { foundationConfig, type FoundationKey } from '@/config/foundations';
import type { VibeLevel } from '@/app/(features)/flip-session/types';

/**
 * DESIGN TOKENS - Your Brand DNA
 * 
 * This file serves as the bridge between v0 designs and your codebase.
 * When you design something in v0, extract the unique values and add them here.
 * 
 * Usage:
 * import { tokens } from '@/lib/design-tokens';
 * <div style={tokens.layout.borderRadius.card} />
 */

// ================================================================
// COLOR SYSTEM
// ================================================================

/**
 * Brand colors - Direct references to CSS variables
 * These match exactly with app/globals.css @theme layer
 */
export const colors = {
  // Primary - Coral (#ff6f61)
  primary: {
    50: 'var(--color-primary-50)',
    100: 'var(--color-primary-100)',
    200: 'var(--color-primary-200)',
    300: 'var(--color-primary-300)',
    400: 'var(--color-primary-400)',
    500: 'var(--color-primary-500)', // Base coral
    600: 'var(--color-primary-600)', // Hover state
    700: 'var(--color-primary-700)',
    800: 'var(--color-primary-800)',
    900: 'var(--color-primary-900)',
  },
  
  // Coral alias (same as primary)
  coral: {
    50: 'var(--color-coral-50)',
    100: 'var(--color-coral-100)',
    200: 'var(--color-coral-200)',
    300: 'var(--color-coral-300)',
    400: 'var(--color-coral-400)',
    500: 'var(--color-coral-500)',
    600: 'var(--color-coral-600)',
    700: 'var(--color-coral-700)',
    800: 'var(--color-coral-800)',
    900: 'var(--color-coral-900)',
  },
  
  // Secondary - Soft Peach (#ffd9c0)
  secondary: {
    50: 'var(--color-secondary-50)',
    100: 'var(--color-secondary-100)',
    200: 'var(--color-secondary-200)',
    300: 'var(--color-secondary-300)',
    400: 'var(--color-secondary-400)', // Base peach
    500: 'var(--color-secondary-500)', // Hover state
    600: 'var(--color-secondary-600)',
    700: 'var(--color-secondary-700)',
    800: 'var(--color-secondary-800)',
    900: 'var(--color-secondary-900)',
  },
  
  // Peach alias (same as secondary)
  peach: {
    50: 'var(--color-peach-50)',
    100: 'var(--color-peach-100)',
    200: 'var(--color-peach-200)',
    300: 'var(--color-peach-300)',
    400: 'var(--color-peach-400)',
    500: 'var(--color-peach-500)',
    600: 'var(--color-peach-600)',
    700: 'var(--color-peach-700)',
    800: 'var(--color-peach-800)',
    900: 'var(--color-peach-900)',
  },
  
  // Accent - Deep Teal (#2d7d7d)
  accent: {
    50: 'var(--color-accent-50)',
    100: 'var(--color-accent-100)',
    200: 'var(--color-accent-200)',
    300: 'var(--color-accent-300)',
    400: 'var(--color-accent-400)',
    500: 'var(--color-accent-500)',
    600: 'var(--color-accent-600)', // Base teal
    700: 'var(--color-accent-700)', // Hover state
    800: 'var(--color-accent-800)',
    900: 'var(--color-accent-900)',
  },
  
  // Teal alias (same as accent)
  teal: {
    50: 'var(--color-teal-50)',
    100: 'var(--color-teal-100)',
    200: 'var(--color-teal-200)',
    300: 'var(--color-teal-300)',
    400: 'var(--color-teal-400)',
    500: 'var(--color-teal-500)',
    600: 'var(--color-teal-600)',
    700: 'var(--color-teal-700)',
    800: 'var(--color-teal-800)',
    900: 'var(--color-teal-900)',
  },
  
  // Neutrals - Gray scale
  gray: {
    50: 'var(--color-gray-50)',
    100: 'var(--color-gray-100)', // Page backgrounds
    200: 'var(--color-gray-200)',
    300: 'var(--color-gray-300)',
    400: 'var(--color-gray-400)',
    500: 'var(--color-gray-500)',
    600: 'var(--color-gray-600)',
    700: 'var(--color-gray-700)',
    800: 'var(--color-gray-800)', // Body text
    900: 'var(--color-gray-900)',
  },
  
  // Semantic colors
  success: {
    50: 'var(--color-success-50)',
    500: 'var(--color-success-500)',
    700: 'var(--color-success-700)',
  },
  error: {
    50: 'var(--color-error-50)',
    500: 'var(--color-error-500)',
    700: 'var(--color-error-700)',
  },
  warning: {
    50: 'var(--color-warning-50)',
    500: 'var(--color-warning-500)',
    700: 'var(--color-warning-700)',
  },
  
  // Utility colors
  white: 'var(--color-white)',
  black: 'var(--color-black)',
} as const;

// ================================================================
// TYPOGRAPHY SYSTEM
// ================================================================

export const typography = {
  // Font families
  fontFamily: {
    sans: 'var(--font-sans)', // Geist Sans
    mono: 'var(--font-mono)', // Geist Mono
  },
  
  // Text scales with responsive sizing
  textSize: {
    xs: '0.75rem',      // 12px
    sm: '0.875rem',     // 14px
    base: '1rem',       // 16px - Body default
    lg: '1.125rem',     // 18px
    xl: '1.25rem',      // 20px
    '2xl': '1.5rem',    // 24px - Headings
    '3xl': '1.875rem',  // 30px
    '4xl': '2.25rem',   // 36px
    '5xl': '3rem',      // 48px
    '6xl': '3.75rem',   // 60px
    '7xl': '4.5rem',    // 72px
  },
  
  // Font weights
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  
  // Line heights
  lineHeight: {
    tight: '1.2',
    snug: '1.4',
    normal: '1.5',
    relaxed: '1.7',
    loose: '2',
  },
  
  // Letter spacing
  letterSpacing: {
    tighter: '-0.05em',
    tight: '-0.025em',
    normal: '0',
    wide: '0.025em',
    wider: '0.05em',
    widest: '0.1em',
  },
} as const;

// ================================================================
// SPACING SYSTEM
// ================================================================

/**
 * Spacing scale based on 4px base (0.25rem increments)
 * Custom values for mobile optimization
 */
export const spacing = {
  // Standard Tailwind scale (0-96)
  0: '0',
  0.5: '0.125rem',  // 2px
  1: '0.25rem',     // 4px
  1.5: '0.375rem',  // 6px
  2: '0.5rem',      // 8px
  2.5: '0.625rem',  // 10px
  3: '0.75rem',     // 12px
  3.5: '0.875rem',  // 14px
  4: '1rem',        // 16px
  5: '1.25rem',     // 20px
  6: '1.5rem',      // 24px
  7: '1.75rem',     // 28px
  8: '2rem',        // 32px
  9: '2.25rem',     // 36px
  10: '2.5rem',     // 40px
  11: '2.75rem',    // 44px
  12: '3rem',       // 48px
  14: '3.5rem',     // 56px
  16: '4rem',       // 64px
  20: '5rem',       // 80px
  24: '6rem',       // 96px
  
  // Custom RelationFlips spacing
  18: '4.5rem',     // 72px
  88: '22rem',      // 352px
  128: '32rem',     // 512px
} as const;

// ================================================================
// LAYOUT SYSTEM
// ================================================================

export const layout = {
  // Border radius
  borderRadius: {
    none: '0',
    sm: '0.375rem',   // 6px
    DEFAULT: '0.5rem', // 8px
    md: '0.75rem',    // 12px - Small components
    lg: '1rem',       // 16px - Medium components
    xl: '1.5rem',     // 24px - Large components
    '2xl': '2rem',    // 32px - Hero sections
    full: '9999px',   // Pill shape
    
    // Semantic names
    card: '1rem',     // 16px - Standard cards
    button: '0.5rem', // 8px - Buttons
    input: '0.5rem',  // 8px - Form inputs
  },
  
  // Shadows
  shadow: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    DEFAULT: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    
    // Coral-tinted shadows
    coralSm: '0 2px 8px rgba(255, 111, 97, 0.15)',
    coralMd: '0 4px 16px rgba(255, 111, 97, 0.2)',
    coralLg: '0 12px 24px rgba(255, 111, 97, 0.25)',
  },
  
  // Container max widths
  container: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
  
  // Z-index layers
  zIndex: {
    base: '0',
    dropdown: '1000',
    sticky: '1020',
    fixed: '1030',
    modalBackdrop: '1040',
    modal: '1050',
    popover: '1060',
    tooltip: '1070',
  },
} as const;

// ================================================================
// ANIMATION SYSTEM
// ================================================================

export const animation = {
  // Timing functions
  timing: {
    // Standard easings
    linear: 'linear',
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    
    // Custom card flip timing
    cardFlip: 'cubic-bezier(0.4, 0.0, 0.2, 1)',
    
    // Emotional animations
    bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    smooth: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  },
  
  // Duration scales
  duration: {
    instant: '50ms',
    fast: '200ms',      // Quick interactions
    DEFAULT: '300ms',   // Standard transitions
    slow: '500ms',      // Deliberate movements
    slower: '700ms',
    slowest: '1000ms',
  },
  
  // Animation presets
  transition: {
    // Button hover
    buttonHover: {
      property: 'all',
      duration: '200ms',
      timing: 'cubic-bezier(0, 0, 0.2, 1)',
    },
    
    // Card elevation
    cardElevation: {
      property: 'transform, box-shadow',
      duration: '300ms',
      timing: 'cubic-bezier(0.4, 0, 0.2, 1)',
    },
    
    // Card flip
    cardFlip: {
      property: 'transform',
      duration: '600ms',
      timing: 'cubic-bezier(0.4, 0.0, 0.2, 1)',
      preserve3d: true,
    },
    
    // Fade in
    fadeIn: {
      property: 'opacity',
      duration: '300ms',
      timing: 'cubic-bezier(0, 0, 0.2, 1)',
    },
  },
} as const;

// ================================================================
// CARD SYSTEM - Your Creative Moat
// ================================================================

/**
 * UNIVERSAL CARD ANIMATIONS
 * Single source of truth for flip cards across entire site
 * Used in: Hero, Session App, Marketing, FAQ
 */

// Premium easing curves
export const EASING = {
  outExpo: [0.16, 1, 0.3, 1],      // Elegant deceleration
  outQuart: [0.25, 1, 0.5, 1],     // Smooth deceleration
  outCubic: [0.33, 1, 0.68, 1],    // Buttery smooth
  flip: [0.23, 1, 0.32, 1],        // Smooth flip
} as const;

export const CARD_ANIMATIONS = {
  entry: {
    duration: 1.4,              // Elegant descent
    distance: -120,             // Pixels from top
    ease: EASING.outExpo,
    settleDelay: 0.1,           // Pause before flip
  },
  exit: {
    duration: 0.6,              // Quick drop
    distance: 12,               // Minimal drop for depth
    scale: 0.92,                // Slight shrink
    ease: EASING.outQuart,
    delayBeforeNext: 0.15,      // Pause for pile settle
  },
  flip: {
    duration: 0.7,              // Snappy flip
    ease: EASING.flip,
  },
  pile: {
    duration: 0.4,              // Fast settle
    ease: EASING.outCubic,
    stagger: 0.02,              // Subtle stagger for depth
  },
  rest: 2500,                   // 2.5 seconds showing question
} as const;

export const CARD_STYLES = {
  borderRadius: 'rounded-2xl',
  shadow: 'shadow-2xl',
  size: {
    mobile: { width: 'max-w-[260px]', height: 'h-[380px]' },
    desktop: { width: 'max-w-[360px]', height: 'h-[480px]' },
  },
  padding: { sm: 'p-6', md: 'p-8', lg: 'p-10' },
  colorBar: { height: 'h-3 sm:h-4' },
  perspective: '1500px',
} as const;

export const CARD_TYPOGRAPHY = {
  question: {
    mobile: 'text-xl',
    tablet: 'sm:text-2xl',
    desktop: 'md:text-3xl',
    weight: 'font-bold',
    color: 'text-gray-900',
    leading: 'leading-tight',
  },
  foundation: {
    mobile: 'text-xl',
    tablet: 'sm:text-2xl',
    desktop: 'md:text-3xl',
    weight: 'font-extrabold',
    transform: 'uppercase tracking-wider',
    shadow: 'drop-shadow-lg',
  },
  vibe: {
    mobile: 'text-2xl',
    tablet: 'sm:text-3xl',
    desktop: 'md:text-4xl',
    weight: 'font-normal',
  },
  small: {
    size: 'text-xs sm:text-sm',
    transform: 'uppercase tracking-wide',
  },
} as const;

export type CardAnimationState = 
  | 'idle' | 'entering' | 'flipping' | 'exiting' | 'discarded';

export const CARD_BEHAVIORS = {
  hero: {
    autoPlay: true,
    autoFlip: true,
    clickToFlip: false,
    showDiscardPile: true,
    maxDiscardVisible: 3,
  },
  session: {
    autoPlay: false,
    autoFlip: false,
    clickToFlip: true,
    showDiscardPile: true,
    maxDiscardVisible: 5,
    enableVoice: true,
    enableInsights: true,
  },
  marketing: {
    autoPlay: true,
    autoFlip: true,
    clickToFlip: true,
    showDiscardPile: false,
  },
  static: {
    autoPlay: false,
    autoFlip: false,
    clickToFlip: true,
    showDiscardPile: false,
  },
} as const;

export const DISCARD_PILE_CONFIG = {
  maxVisible: 5,
  offsetX: 2,
  offsetY: 3,
  rotation: 1.5,
  scale: 0.98,
  baseZIndex: 1,
  opacityReduction: 0.15,
} as const;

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

export function getFoundationColor(foundation: string): string {
  return FOUNDATION_COLORS[foundation] || '#ff6f61';
}

export const REDUCED_MOTION_ANIMATIONS = {
  entry: { duration: 0.3, distance: 0 },
  exit: { duration: 0.3, distance: 0, scale: 1 },
  flip: { duration: 0.3 },
  pile: { duration: 0.2, stagger: 0 },
} as const;

// ================================================================
// COMPONENT PATTERNS
// ================================================================

/**
 * Common component patterns extracted from actual components
 * Based on components/ui/Button.tsx and other production code
 */
export const components = {
  // Button variants (from Button.tsx)
  button: {
    base: 'inline-flex justify-center rounded-lg font-semibold transition-colors',
    
    variants: {
      solid: {
        coral: 'relative overflow-hidden bg-coral-500 text-white hover:bg-coral-600 active:bg-coral-600 active:text-white/80',
        white: 'bg-white text-coral-900 hover:bg-white/90 active:bg-white/90 active:text-coral-900/70',
        gray: 'bg-gray-800 text-white hover:bg-gray-900 active:bg-gray-800 active:text-white/80',
        teal: 'bg-teal-600 text-white hover:bg-teal-700 active:bg-teal-700 active:text-white/80',
      },
      outline: {
        gray: 'border border-gray-300 text-gray-700 hover:border-gray-400 active:bg-gray-100',
        coral: 'border border-coral-500 text-coral-500 hover:border-coral-600 active:bg-coral-50',
      },
    },
    
    sizes: {
      sm: 'py-1.5 px-3 text-sm',
      md: 'py-2 px-4 text-base',
      lg: 'py-3 px-6 text-lg',
    },
  },
  
  // Card patterns
  card: {
    base: 'rounded-xl p-6 shadow-md',
    
    variants: {
      white: 'bg-white border border-gray-200',
      peach: 'bg-secondary-400',
      coral: 'bg-primary-50',
      elevated: 'bg-white shadow-lg hover:shadow-xl transition-shadow',
    },
  },
  
  // Input patterns
  input: {
    base: 'w-full rounded-lg border px-4 py-2 text-base transition-colors',
    
    variants: {
      default: 'border-gray-300 focus:border-coral-500 focus:outline-none focus:ring-2 focus:ring-coral-500/20',
      error: 'border-error-500 focus:border-error-600 focus:ring-error-500/20',
    },
  },
} as const;

// ================================================================
// FOUNDATION INTEGRATION
// ================================================================

/**
 * Helper to get foundation design tokens
 * Integrates with config/foundations.ts
 */
export const foundations = {
  /**
   * Get all foundation colors as CSS variables
   */
  getColors: () => {
    const colors: Record<string, string> = {};
    Object.entries(foundationConfig).forEach(([key, config]) => {
      colors[key] = config.color;
    });
    return colors;
  },
  
  /**
   * Get foundation gradient classes
   */
  getGradients: () => {
    const gradients: Record<string, string> = {};
    Object.entries(foundationConfig).forEach(([key, config]) => {
      gradients[key] = config.bgGradient;
    });
    return gradients;
  },
  
  /**
   * Get a specific foundation's design tokens
   */
  getFoundation: (key: FoundationKey) => ({
    color: foundationConfig[key].color,
    gradient: foundationConfig[key].gradient,
    bgGradient: foundationConfig[key].bgGradient,
    icon: foundationConfig[key].icon,
    name: foundationConfig[key].name,
  }),
} as const;

// ================================================================
// BREAKPOINTS
// ================================================================

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

// ================================================================
// UTILITY FUNCTIONS
// ================================================================

/**
 * Generate CSS custom properties for inline styles
 */
export const cssVar = (name: string, value: string) => ({
  [`--${name}`]: value,
});

/**
 * Create responsive value object
 */
export const responsive = <T>(config: {
  base: T;
  sm?: T;
  md?: T;
  lg?: T;
  xl?: T;
  '2xl'?: T;
}) => config;

/**
 * Common gradient patterns
 */
export const gradients = {
  coralPeach: 'linear-gradient(-45deg, #ff6f61, #ffd9c0, #fff5f4, #fffcf9)',
  coralToTeal: 'linear-gradient(135deg, #ff6f61 0%, #2d7d7d 100%)',
  peachFade: 'linear-gradient(to bottom, #fffcf9, #f5f5f5)',
  heroGradient: 'linear-gradient(to right, #ff6f61, #ffd9c0)',
} as const;

// ================================================================
// EXPORT UNIFIED SYSTEM
// ================================================================

export const tokens = {
  colors,
  typography,
  spacing,
  layout,
  animation,
  components,
  foundations,
  breakpoints,
  gradients,
  
  // Card system (your creative moat)
  cards: {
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
  },
} as const;

export default tokens;
