// File: hooks/useAnimationConfig.ts
// Created: 2025-01-16
// Version: 1.0.0
// RelationFlips™ - Hook to fetch animation config for a component
// Fetches from the component registry and applies preset + scale factor

import { useState, useEffect } from 'react';
import type { AnimationOverrides } from '@/components/universal-flip-card/types';

export interface AnimationConfig {
  flip: {
    duration: number;
  };
  entry: {
    duration: number;
    distance: number;
  };
  exit: {
    duration: number;
    distance: number;
  };
  rest: number; // in ms
  pile: {
    maxVisible: number;
    spacing: number;
    yOffset: number;
    stagger: number;
    maxSkew: number;      // Max skewY angle for pile cards
    maxRotation: number;  // Max rotation angle for pile cards
  };
  easingCurve: number[];
}

export interface UseAnimationConfigResult {
  config: AnimationConfig | null;
  animationOverrides: AnimationOverrides | null;
  isLoading: boolean;
  isDisabled: boolean;
  error: string | null;
}

/**
 * Fetches animation configuration for a registered component
 *
 * @param componentKey - The component's registry key (e.g., 'universal-flip-card')
 * @returns Animation config, loading state, and error
 *
 * @example
 * ```tsx
 * const { config, animationOverrides, isLoading } = useAnimationConfig('universal-flip-card');
 *
 * if (isLoading) return <Loading />;
 *
 * return (
 *   <UniversalFlipCard
 *     animationOverrides={animationOverrides}
 *     {...otherProps}
 *   />
 * );
 * ```
 */
export function useAnimationConfig(componentKey: string): UseAnimationConfigResult {
  const [config, setConfig] = useState<AnimationConfig | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDisabled, setIsDisabled] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!componentKey) {
      setIsLoading(false);
      return;
    }

    const fetchConfig = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch(`/api/animation-theme/config/${componentKey}`);

        if (!response.ok) {
          throw new Error('Failed to fetch animation config');
        }

        const data = await response.json();

        // Debug logging - remove in production
        console.log(`[AnimationConfig] Fetched config for "${componentKey}":`, data);

        if (data.disabled) {
          setIsDisabled(true);
          setConfig(null);
        } else {
          setConfig(data.config);
          setIsDisabled(false);
          console.log(`[AnimationConfig] Applied config:`, data.config);
        }
      } catch (err) {
        console.error('Error fetching animation config:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setIsLoading(false);
      }
    };

    fetchConfig();
  }, [componentKey]);

  // Convert config to AnimationOverrides format for UniversalFlipCard
  const animationOverrides: AnimationOverrides | null = config ? {
    flip: { duration: config.flip.duration },
    entry: { duration: config.entry.duration },
    exit: { duration: config.exit.duration },
    rest: config.rest,
    pile: {
      stagger: config.pile.stagger,
      randomness: {
        skewY: config.pile.maxSkew,
        rotation: config.pile.maxRotation
      }
    }
  } : null;

  return {
    config,
    animationOverrides,
    isLoading,
    isDisabled,
    error
  };
}

/**
 * Fetches the default/active animation preset (not component-specific)
 * Use this when you don't need component registry features
 */
export function useDefaultAnimationPreset() {
  const [preset, setPreset] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPreset = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('/api/animation-theme/preset');

        if (!response.ok) {
          throw new Error('Failed to fetch preset');
        }

        const data = await response.json();
        setPreset(data.preset);
      } catch (err) {
        console.error('Error fetching preset:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setIsLoading(false);
      }
    };

    fetchPreset();
  }, []);

  return { preset, isLoading, error };
}
