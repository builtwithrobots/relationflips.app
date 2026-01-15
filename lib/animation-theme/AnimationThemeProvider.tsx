// File: lib/animation-theme/AnimationThemeProvider.tsx
// Created: 2025-01-15
// Version: 1.0.0
// RelationFlips™ - Animation Theme Context Provider

'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  ReactNode,
} from 'react';
import type {
  AnimationThemeContextValue,
  AnimationPreset,
  ComponentAnimationEntry,
  AnimationConfig,
} from './types';
import { presetToConfig, DEFAULT_ANIMATION_CONFIG } from './types';

const AnimationThemeContext = createContext<AnimationThemeContextValue | null>(null);

interface AnimationThemeProviderProps {
  children: ReactNode;
}

export function AnimationThemeProvider({ children }: AnimationThemeProviderProps) {
  const [activePreset, setActivePreset] = useState<AnimationPreset | null>(null);
  const [components, setComponents] = useState<ComponentAnimationEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      setIsLoading(true);

      // Fetch published preset and component registry in parallel
      const [presetRes, componentsRes] = await Promise.all([
        fetch('/api/animation-theme/preset'),
        fetch('/api/animation-theme/components'),
      ]);

      if (presetRes.ok) {
        const presetData = await presetRes.json();
        setActivePreset(presetData.preset || null);
      }

      if (componentsRes.ok) {
        const componentsData = await componentsRes.json();
        setComponents(componentsData.components || []);
      }
    } catch (error) {
      console.error('Failed to fetch animation theme data:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const getComponentConfig = useCallback(
    (componentKey: string): AnimationConfig | null => {
      const component = components.find((c) => c.component_key === componentKey);

      if (!component || !component.is_enabled) {
        return null;
      }

      if (!activePreset) {
        return DEFAULT_ANIMATION_CONFIG;
      }

      return presetToConfig(activePreset, component.scale_factor);
    },
    [activePreset, components]
  );

  const isComponentEnabled = useCallback(
    (componentKey: string): boolean => {
      const component = components.find((c) => c.component_key === componentKey);
      return component?.is_enabled ?? true; // Default to enabled if not found
    },
    [components]
  );

  const value = useMemo<AnimationThemeContextValue>(
    () => ({
      activePreset,
      components,
      isLoading,
      getComponentConfig,
      isComponentEnabled,
      refresh: fetchData,
    }),
    [activePreset, components, isLoading, getComponentConfig, isComponentEnabled, fetchData]
  );

  return (
    <AnimationThemeContext.Provider value={value}>
      {children}
    </AnimationThemeContext.Provider>
  );
}

/**
 * Hook to access animation theme context
 * Use this in components that need animation settings
 */
export function useAnimationThemeContext(): AnimationThemeContextValue {
  const context = useContext(AnimationThemeContext);

  if (!context) {
    throw new Error(
      'useAnimationThemeContext must be used within an AnimationThemeProvider'
    );
  }

  return context;
}

/**
 * Hook to get animation config for a specific component
 * Returns the config with scale factor applied, or default config if component not found
 *
 * @param componentKey - The unique key for the component (e.g., 'universal-flip-card')
 * @returns Animation config for the component
 */
export function useAnimationTheme(componentKey: string): {
  config: AnimationConfig;
  isEnabled: boolean;
  isLoading: boolean;
} {
  const context = useContext(AnimationThemeContext);

  // If no provider, return defaults (allows components to work standalone)
  if (!context) {
    return {
      config: DEFAULT_ANIMATION_CONFIG,
      isEnabled: true,
      isLoading: false,
    };
  }

  const config = context.getComponentConfig(componentKey);
  const isEnabled = context.isComponentEnabled(componentKey);

  return {
    config: config || DEFAULT_ANIMATION_CONFIG,
    isEnabled,
    isLoading: context.isLoading,
  };
}
