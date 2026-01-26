// File: lib/animation-theme/types.ts
// Created: 2025-01-15
// Version: 1.0.0
// RelationFlips™ - Animation Theme System Types

export type ComponentCategory =
  | 'flip-card'
  | 'deck-pile'
  | 'selector-card'
  | 'product-card'
  | 'banner'
  | 'slideout'
  | 'uncategorized';

export interface AnimationPreset {
  id: string;
  name: string;
  description: string | null;

  // Timing values (in seconds)
  flip_duration: number;
  entry_duration: number;
  entry_distance: number;
  exit_duration: number;
  exit_distance: number;
  rest_duration: number;
  stagger_delay: number;

  // Pile settings
  pile_max_visible: number;
  pile_spacing: number;
  pile_y_offset: number;
  pile_max_skew: number | null;
  pile_max_rotation: number | null;

  // Easing curve (cubic-bezier values)
  easing_curve: number[];

  // Status
  is_default: boolean;
  is_published: boolean;

  // Timestamps
  created_at: string;
  updated_at: string;
  published_at: string | null;
  created_by: string | null;
}

export interface ComponentAnimationEntry {
  id: string;
  component_key: string;
  display_name: string;
  category: ComponentCategory;
  assigned_preset_id: string | null;
  scale_factor: number;
  is_enabled: boolean;
  auto_registered_at: string | null;
  first_seen_at: string;
  created_at: string;
  updated_at: string;
}

export interface AnimationConfig {
  // Converted from preset for component use
  entry: {
    duration: number;
    distance: number;
    ease: number[];
  };
  exit: {
    duration: number;
    distance: number;
  };
  flip: {
    duration: number;
    ease: number[];
  };
  pile: {
    maxVisible: number;
    spacing: number;
    yOffset: number;
    stagger: number;
    randomness: {
      maxSkew: number;
      maxRotation: number;
    };
  };
  rest: number;
}

export interface AnimationThemeContextValue {
  // Current published preset
  activePreset: AnimationPreset | null;

  // Component registry
  components: ComponentAnimationEntry[];

  // Loading state
  isLoading: boolean;

  // Get config for a specific component
  getComponentConfig: (componentKey: string) => AnimationConfig | null;

  // Check if component is enabled
  isComponentEnabled: (componentKey: string) => boolean;

  // Refresh data from server
  refresh: () => Promise<void>;
}

// Convert a preset to animation config
export function presetToConfig(
  preset: AnimationPreset,
  scaleFactor: number = 1.0
): AnimationConfig {
  return {
    entry: {
      duration: preset.entry_duration * scaleFactor,
      distance: preset.entry_distance * scaleFactor,
      ease: preset.easing_curve,
    },
    exit: {
      duration: preset.exit_duration * scaleFactor,
      distance: preset.exit_distance * scaleFactor,
    },
    flip: {
      duration: preset.flip_duration * scaleFactor,
      ease: preset.easing_curve,
    },
    pile: {
      maxVisible: preset.pile_max_visible,
      spacing: preset.pile_spacing,
      yOffset: preset.pile_y_offset,
      stagger: preset.stagger_delay * scaleFactor,
      randomness: {
        maxSkew: preset.pile_max_skew ?? 2.5,
        maxRotation: preset.pile_max_rotation ?? 2.0,
      },
    },
    rest: preset.rest_duration * 1000, // Convert to milliseconds
  };
}

// Default config when no preset is available (fallback)
export const DEFAULT_ANIMATION_CONFIG: AnimationConfig = {
  entry: {
    duration: 0.5,
    distance: 100,
    ease: [0.16, 1, 0.3, 1],
  },
  exit: {
    duration: 0.4,
    distance: -150,
  },
  flip: {
    duration: 0.6,
    ease: [0.16, 1, 0.3, 1],
  },
  pile: {
    maxVisible: 5,
    spacing: 3,
    yOffset: 2,
    stagger: 0.03,
    randomness: {
      maxSkew: 2.5,
      maxRotation: 2.0,
    },
  },
  rest: 1500,
};
