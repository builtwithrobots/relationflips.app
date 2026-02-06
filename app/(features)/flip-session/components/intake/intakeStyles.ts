// File: app/(features)/flip-session/components/intake/intakeStyles.ts
// Created: 2026-02-06
// RelationFlips™ - Shared styling constants for intake flow components
// Purpose: Ensure visual consistency and maintainability across all intake screens

/**
 * Centralized styling constants for the intake flow.
 * Use these constants to maintain consistency across all intake components.
 */
export const INTAKE_STYLES = {
  // ===================
  // PAGE CONTAINERS
  // ===================

  /** Standard page container without footer */
  pageContainer:
    'min-h-screen flex items-start sm:items-center justify-center pt-20 pb-6 sm:pt-24 sm:pb-12 px-4',

  /** Page container with fixed footer (needs extra bottom padding) */
  pageContainerWithFooter:
    'min-h-screen flex items-start sm:items-center justify-center pt-20 pb-28 sm:pt-24 sm:pb-32 px-4',

  /** Page container for DeckSelector (no flex centering) */
  pageContainerNoFlex:
    'pt-20 pb-28 sm:pt-24 sm:pb-32 px-4',

  // ===================
  // TYPOGRAPHY
  // ===================

  /** Main page title/heading */
  pageTitle:
    'text-2xl sm:text-4xl md:text-5xl font-black text-gray-900',

  /** Page title bottom margin */
  pageTitleMargin:
    'mb-2 sm:mb-4',

  /** Page subtitle/description */
  pageSubtitle:
    'text-sm sm:text-xl text-gray-600 max-w-3xl mx-auto',

  /** Header section wrapper */
  headerSection:
    'text-center mb-6 sm:mb-12',

  /** Smaller header margin for tighter layouts */
  headerSectionCompact:
    'text-center mb-4 sm:mb-12',

  // ===================
  // CARD STYLES
  // ===================

  /** Base card styling (non-interactive) */
  cardBase:
    'bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-xl',

  /** Interactive card styling (clickable/selectable) */
  cardInteractive:
    'bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-coral-500',

  /** Interactive card with group support */
  cardInteractiveGroup:
    'group cursor-pointer bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-coral-500',

  /** Card with colored border (for tier cards with specific colors) */
  cardWithBorder: (borderColor: string) =>
    `bg-white/95 backdrop-blur-sm p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-[${borderColor}] hover:border-[#ff6f61]`,

  // ===================
  // CARD PADDING
  // ===================

  /** Small card padding */
  paddingSmall:
    'p-4 sm:p-6',

  /** Medium card padding (most common) */
  paddingMedium:
    'p-5 sm:p-8',

  /** Large card padding */
  paddingLarge:
    'p-4 sm:p-6 lg:p-8',

  // ===================
  // ICON CONTAINERS
  // ===================

  /** Icon container with gradient background */
  iconContainer:
    'w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-coral-500 to-coral-600 rounded-xl sm:rounded-2xl flex items-center justify-center mb-3 sm:mb-6 shadow-md',

  /** Icon size inside container */
  iconSize:
    'w-6 h-6 sm:w-9 sm:h-9 text-white',

  // ===================
  // MOTION/ANIMATION
  // ===================

  /** Common framer-motion variants for cards */
  motionCard: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  },

  /** Motion variants for headers */
  motionHeader: {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  },

  /** Hover animation for interactive cards */
  motionHover: {
    whileHover: { y: -8 },
    whileTap: { scale: 0.98 }
  },

  // ===================
  // BUTTONS
  // ===================

  /** Primary button (gradient coral) */
  buttonPrimary:
    'w-full bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-600 hover:to-coral-700 text-white font-semibold py-3 sm:py-4 px-6 rounded-xl shadow-md hover:shadow-lg transition-all text-sm sm:text-base',

  /** Button motion effects */
  buttonMotion: {
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.95 }
  },

  // ===================
  // LAYOUT GRIDS
  // ===================

  /** Two column grid for options */
  gridTwoColumn:
    'grid lg:grid-cols-2 gap-4 sm:gap-8 lg:gap-10',

  /** Three column grid */
  gridThreeColumn:
    'grid md:grid-cols-3 gap-3 sm:gap-6',

  // ===================
  // ACCESSIBILITY
  // ===================

  /** Focus visible styles for keyboard navigation */
  focusVisible:
    'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-coral-500/40 focus-visible:border-coral-500',

  /** Combined interactive + accessible card */
  cardAccessible:
    'cursor-pointer bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-coral-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-coral-500/40 focus-visible:border-coral-500',

} as const;

/**
 * Helper function to combine multiple style strings
 * Usage: cn(INTAKE_STYLES.cardBase, INTAKE_STYLES.paddingMedium, 'custom-class')
 */
export const cn = (...classes: (string | undefined | null | false)[]) => {
  return classes.filter(Boolean).join(' ');
};
