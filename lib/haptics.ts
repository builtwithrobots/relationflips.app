// File: lib/haptics.ts
// Created: 2026-05-26
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Haptic feedback helper for app-feel taps
// Purpose: Wraps navigator.vibrate() with feature detection + prefers-reduced-motion
//   gating so consumers don't have to repeat the same guards on every interaction.
//   Single source of truth for the vibration "language" used in the FlipSession
//   active screen (and anywhere else we want native-app tactility).

const isClient = (): boolean => typeof window !== 'undefined';

const reducedMotion = (): boolean => {
  if (!isClient() || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

const canVibrate = (): boolean =>
  isClient() && typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function';

function buzz(pattern: number | number[]): void {
  if (reducedMotion()) return;
  if (!canVibrate()) return;
  try {
    navigator.vibrate(pattern);
  } catch {
    // Some browsers throw if invoked from an unsupported context; never let
    // a haptic call surface as a runtime error.
  }
}

// Light single-tap pulse. Use on any minor button press where you'd want a
// physical click — vote selection, footer navigation, etc.
export const tap = (): void => buzz(10);

// Subtle success acknowledgement. Use after a state has been committed.
export const success = (): void => buzz([12, 30, 12]);

// Two-beat rhythm for "context switched" moments — vibe change, foundation swap.
export const change = (): void => buzz([8, 40, 8]);

// Celebratory pattern reserved for session completion / milestone moments.
export const celebrate = (): void => buzz([12, 60, 12, 60, 30]);

const haptics = { tap, success, change, celebrate };
export default haptics;
