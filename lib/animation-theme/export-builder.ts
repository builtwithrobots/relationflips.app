// File: lib/animation-theme/export-builder.ts
// Created: 2026-01-26
// Version: 1.0.0
// RelationFlips™ - Export Builder
// Converts database preset + hardcoded values into comprehensive export

import type { DeckAnimationExport } from './export-schema';
import { DEFAULT_EXPORT_CONFIG } from './export-schema';

/**
 * Database preset structure (from animation_presets table)
 */
export interface AnimationPreset {
  id: string;
  name: string;
  description: string | null;
  flip_duration: number;
  entry_duration: number;
  entry_distance: number;
  exit_duration: number;
  exit_distance: number;
  rest_duration: number;
  stagger_delay: number;
  pile_max_visible: number;
  pile_spacing: number;
  pile_y_offset: number;
  pile_max_skew: number;
  pile_max_rotation: number;
  easing_curve: number[];
  is_default: boolean;
  is_published: boolean;
  published_at: string | null;
  created_by?: string;
  created_at?: string;
  updated_at?: string;
}

/**
 * Options for building export
 */
export interface ExportBuilderOptions {
  author?: string;
  useCase?: 'landing-page-demo' | 'active-session' | 'product-showcase' | 'testing' | 'custom';
  includeMetadata?: boolean;
}

/**
 * Build comprehensive export from database preset
 *
 * Takes animation timing from the database preset and combines it with
 * hardcoded styling/layout values from the codebase to create a complete
 * export configuration.
 */
export function buildExportFromPreset(
  preset: AnimationPreset,
  options: ExportBuilderOptions = {}
): DeckAnimationExport {
  const {
    author = 'Admin',
    useCase = 'custom',
    includeMetadata = true
  } = options;

  // Start with default config
  const exportConfig: DeckAnimationExport = {
    ...DEFAULT_EXPORT_CONFIG,

    // Override metadata
    meta: {
      name: preset.name,
      description: preset.description || `Animation preset: ${preset.name}`,
      author,
      createdAt: preset.created_at || new Date().toISOString(),
      version: '1.0.0',
      useCase
    },

    // Override animation values from database
    animation: {
      entry: {
        duration: preset.entry_duration,
        distance: preset.entry_distance,
        ease: preset.easing_curve,
        settleDelay: 0.1 // Not in DB yet, use default
      },
      exit: {
        duration: preset.exit_duration,
        distance: preset.exit_distance,
        ease: [0.25, 1, 0.5, 1], // EASE_OUT_QUART, not in DB yet
        delayBeforeNext: 0.15 // Not in DB yet, use default
      },
      flip: {
        duration: preset.flip_duration,
        ease: [0.23, 1, 0.32, 1] // Not in DB yet, use default
      },
      pile: {
        duration: 0.4, // Not in DB yet, use default
        ease: [0.33, 1, 0.68, 1], // EASE_OUT_CUBIC, not in DB yet
        stagger: preset.stagger_delay,
        maxVisible: preset.pile_max_visible,
        spacing: preset.pile_spacing,
        yOffset: preset.pile_y_offset,
        randomness: {
          maxSkew: preset.pile_max_skew,
          maxRotation: preset.pile_max_rotation
        }
      },
      rest: preset.rest_duration,
      autoPlay: true,
      respectReducedMotion: true
    },

    // Layout, styling, foundations, colors, interactive, dependencies
    // all use DEFAULT_EXPORT_CONFIG values (already spread above)
  };

  return exportConfig;
}

/**
 * Build minimal export (animation only)
 * Useful for quick exports that just need timing values
 */
export function buildMinimalExport(preset: AnimationPreset): Partial<DeckAnimationExport> {
  return {
    meta: {
      name: preset.name,
      description: preset.description || '',
      author: 'Admin',
      createdAt: new Date().toISOString(),
      version: '1.0.0',
      useCase: 'custom'
    },
    animation: {
      entry: {
        duration: preset.entry_duration,
        distance: preset.entry_distance,
        ease: preset.easing_curve,
        settleDelay: 0.1
      },
      exit: {
        duration: preset.exit_duration,
        distance: preset.exit_distance,
        ease: [0.25, 1, 0.5, 1],
        delayBeforeNext: 0.15
      },
      flip: {
        duration: preset.flip_duration,
        ease: [0.23, 1, 0.32, 1]
      },
      pile: {
        duration: 0.4,
        ease: [0.33, 1, 0.68, 1],
        stagger: preset.stagger_delay,
        maxVisible: preset.pile_max_visible,
        spacing: preset.pile_spacing,
        yOffset: preset.pile_y_offset,
        randomness: {
          maxSkew: preset.pile_max_skew,
          maxRotation: preset.pile_max_rotation
        }
      },
      rest: preset.rest_duration,
      autoPlay: true,
      respectReducedMotion: true
    }
  };
}

/**
 * Convert export animation config to AnimationOverrides format
 * (for backward compatibility with current components)
 */
export function exportToAnimationOverrides(exportConfig: DeckAnimationExport) {
  return {
    entry: {
      duration: exportConfig.animation.entry.duration,
      distance: exportConfig.animation.entry.distance,
      ease: exportConfig.animation.entry.ease,
      settleDelay: exportConfig.animation.entry.settleDelay
    },
    exit: {
      duration: exportConfig.animation.exit.duration,
      distance: exportConfig.animation.exit.distance,
      ease: exportConfig.animation.exit.ease,
      delayBeforeNext: exportConfig.animation.exit.delayBeforeNext
    },
    flip: {
      duration: exportConfig.animation.flip.duration,
      ease: exportConfig.animation.flip.ease
    },
    pile: {
      duration: exportConfig.animation.pile.duration,
      ease: exportConfig.animation.pile.ease,
      stagger: exportConfig.animation.pile.stagger,
      randomness: {
        skewY: exportConfig.animation.pile.randomness.maxSkew,
        rotation: exportConfig.animation.pile.randomness.maxRotation
      }
    },
    rest: exportConfig.animation.rest
  };
}

/**
 * Merge custom styling into export
 * Allows partial overrides of styling properties
 */
export function mergeCustomStyling(
  baseExport: DeckAnimationExport,
  customStyling: Partial<DeckAnimationExport['styling']>
): DeckAnimationExport {
  return {
    ...baseExport,
    styling: {
      ...baseExport.styling,
      ...customStyling,
      // Deep merge typography if provided
      typography: customStyling.typography ? {
        ...baseExport.styling.typography,
        ...customStyling.typography
      } : baseExport.styling.typography,
      // Deep merge icons if provided
      icons: customStyling.icons ? {
        ...baseExport.styling.icons,
        ...customStyling.icons
      } : baseExport.styling.icons
    }
  };
}

/**
 * Update foundation colors in export
 */
export function updateFoundationColors(
  baseExport: DeckAnimationExport,
  foundations: DeckAnimationExport['foundations']
): DeckAnimationExport {
  return {
    ...baseExport,
    foundations
  };
}

/**
 * Clone export with new metadata
 */
export function cloneExport(
  exportConfig: DeckAnimationExport,
  newName: string,
  newDescription?: string
): DeckAnimationExport {
  return {
    ...exportConfig,
    meta: {
      ...exportConfig.meta,
      name: newName,
      description: newDescription || exportConfig.meta.description,
      createdAt: new Date().toISOString()
    }
  };
}
