// File: lib/animation-theme/styling-utils.ts
// Created: 2026-01-27
// Version: 1.0.0
// RelationFlips™ - Styling Utilities for Component Overrides

import type { StylingConfiguration, ResponsiveValue } from './export-schema';
import {
  resolveResponsiveValue,
  typographyStyleToInline,
  getIconSize
} from './export-schema';

/**
 * Helper to convert rem values to pixel approximations for width/height
 * (1rem ≈ 16px in most browsers)
 */
export function remToPx(rem: string): number {
  const value = parseFloat(rem.replace('rem', ''));
  return value * 16;
}

/**
 * Generate card front container styles from styling config
 */
export function getCardFrontContainerStyle(
  styling: StylingConfiguration,
  isMobile?: boolean
): React.CSSProperties {
  return {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    padding: resolveResponsiveValue(styling.cardFront.padding, isMobile),
    paddingTop: resolveResponsiveValue(styling.cardFront.paddingTop, isMobile),
    backgroundColor: styling.cardFront.background
  };
}

/**
 * Generate card back container styles from styling config
 */
export function getCardBackContainerStyle(
  styling: StylingConfiguration,
  isMobile?: boolean,
  foundationColor?: string
): React.CSSProperties {
  return {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: resolveResponsiveValue(styling.cardBack.padding, isMobile),
    backgroundColor: styling.cardBack.useFoundationColor ? foundationColor : undefined,
    position: 'relative'
  };
}

/**
 * Generate header bar styles from styling config
 */
export function getHeaderBarStyle(
  styling: StylingConfiguration,
  isMobile?: boolean,
  foundationColor?: string
): React.CSSProperties {
  return {
    height: resolveResponsiveValue(styling.cardFront.headerBar.height, isMobile),
    backgroundColor: foundationColor,
    width: '100%',
    flexShrink: 0
  };
}

/**
 * Generate question text styles from styling config
 */
export function getQuestionStyle(
  styling: StylingConfiguration,
  isMobile?: boolean
): React.CSSProperties {
  return typographyStyleToInline(styling.typography.question, isMobile);
}

/**
 * Generate foundation text styles (front) from styling config
 */
export function getFoundationFrontStyle(
  styling: StylingConfiguration,
  foundationColor?: string
): React.CSSProperties {
  return typographyStyleToInline(
    styling.typography.foundation.front,
    undefined,
    foundationColor
  );
}

/**
 * Generate foundation text styles (back) from styling config
 */
export function getFoundationBackStyle(
  styling: StylingConfiguration,
  isMobile?: boolean
): React.CSSProperties {
  return typographyStyleToInline(styling.typography.foundation.back, isMobile);
}

/**
 * Generate vibe text styles (front) from styling config
 */
export function getVibeFrontStyle(
  styling: StylingConfiguration
): React.CSSProperties {
  return typographyStyleToInline(styling.typography.vibe.front);
}

/**
 * Generate vibe text styles (back) from styling config
 */
export function getVibeBackStyle(
  styling: StylingConfiguration,
  isMobile?: boolean
): React.CSSProperties {
  return typographyStyleToInline(styling.typography.vibe.back, isMobile);
}

/**
 * Generate logo icon dimensions from styling config
 */
export function getLogoIconSize(
  styling: StylingConfiguration,
  isMobile?: boolean
): { width: string; height: string } {
  const size = getIconSize(styling.icons.logo, isMobile);
  return { width: size, height: size };
}

/**
 * Generate vibe icon dimensions from styling config
 */
export function getVibeIconSize(
  styling: StylingConfiguration,
  isMobile?: boolean
): { width: string; height: string } {
  const size = getIconSize(styling.icons.vibe, isMobile);
  return { width: size, height: size };
}

/**
 * Get logo icon styles including drop shadow
 */
export function getLogoIconStyle(
  styling: StylingConfiguration
): React.CSSProperties {
  return {
    filter: styling.icons.logo.dropShadow ? `drop-shadow(${styling.icons.logo.dropShadow})` : undefined
  };
}

/**
 * Check if component should use default Tailwind classes or inline styles
 * Returns true if styling matches defaults (can use Tailwind), false if custom (use inline)
 */
export function shouldUseTailwind(
  styling: StylingConfiguration,
  defaultStyling: StylingConfiguration
): boolean {
  // Simple deep equality check for styling configuration
  return JSON.stringify(styling) === JSON.stringify(defaultStyling);
}
