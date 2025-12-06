// File: components/universal-flip-card/hooks/useReducedMotion.ts
// Created: 2024-12-05
// Version: 1.0.0
// Last Version: N/A (Initial Release)
// RelationFlips™ - Reduced Motion Hook
// PURPOSE: Accessibility support for users who prefer reduced motion

import { useState, useEffect } from 'react';

/**
 * Detects if user has requested reduced motion via system preferences
 * Respects prefers-reduced-motion media query for WCAG AAA compliance
 */
export function useReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Check if running in browser
    if (typeof window === 'undefined') return;

    // Create media query
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    // Set initial value
    setPrefersReducedMotion(mediaQuery.matches);

    // Listen for changes
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    // Modern browsers
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    } 
    // Legacy browsers
    else if (mediaQuery.addListener) {
      mediaQuery.addListener(handleChange);
      return () => mediaQuery.removeListener(handleChange);
    }
  }, []);

  return prefersReducedMotion;
}

/**
 * Returns animation duration based on reduced motion preference
 * If reduced motion is preferred, returns near-instant duration
 */
export function useAccessibleDuration(
  normalDuration: number,
  reducedDuration: number = 0.01
): number {
  const prefersReducedMotion = useReducedMotion();
  return prefersReducedMotion ? reducedDuration : normalDuration;
}

/**
 * Returns modified animation config respecting reduced motion
 */
export function useAccessibleAnimationConfig<T extends Record<string, any>>(
  config: T
): T {
  const prefersReducedMotion = useReducedMotion();
  
  if (!prefersReducedMotion) return config;
  
  // Reduce all duration values to near-instant
  const reducedConfig = { ...config };
  
  Object.keys(reducedConfig).forEach(key => {
    if (typeof reducedConfig[key] === 'object' && reducedConfig[key] !== null) {
      if ('duration' in reducedConfig[key]) {
        reducedConfig[key] = {
          ...reducedConfig[key],
          duration: 0.01
        };
      }
    }
  });
  
  return reducedConfig;
}
