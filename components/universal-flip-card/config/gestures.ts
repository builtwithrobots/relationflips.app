// File: components/universal-flip-card/config/gestures.ts
// Created: 2024-12-05
// Version: 1.0.0
// Last Version: N/A (Initial Release)
// RelationFlips™ - Gesture Configuration
// PURPOSE: Swipe and tap detection thresholds

// ================================================================
// GESTURE THRESHOLDS
// ================================================================

export const GESTURE_CONFIG = {
  // Swipe detection
  swipe: {
    minVelocity: 0.5,       // Minimum velocity to register as swipe
    minDistance: 50,        // Minimum distance in pixels
    maxDuration: 300,       // Maximum time for gesture (ms)
    directions: {
      left: true,           // Enable left swipe
      right: true,          // Enable right swipe
      up: false,            // Disable up swipe
      down: false           // Disable down swipe
    }
  },
  
  // Tap detection
  tap: {
    maxDistance: 10,        // Max movement before tap becomes drag
    maxDuration: 200,       // Max duration for tap (ms)
    doubleTapWindow: 300    // Time window for double tap (ms)
  },
  
  // Hold/press detection
  press: {
    minDuration: 500,       // Minimum hold time (ms)
    maxDistance: 10         // Max movement during hold
  },
  
  // Drag thresholds
  drag: {
    minDistance: 20,        // Min distance to start drag
    snapBackThreshold: 0.3  // Velocity threshold to snap back
  }
};

// ================================================================
// GESTURE TYPES
// ================================================================

export type GestureType = 
  | 'tap' 
  | 'doubleTap' 
  | 'press' 
  | 'swipeLeft' 
  | 'swipeRight' 
  | 'swipeUp' 
  | 'swipeDown'
  | 'drag';

export interface GestureEvent {
  type: GestureType;
  position: { x: number; y: number };
  velocity?: { x: number; y: number };
  distance?: number;
  duration?: number;
}

// ================================================================
// GESTURE HELPERS
// ================================================================

export function isSwipe(
  distance: number, 
  velocity: number, 
  duration: number
): boolean {
  return (
    distance >= GESTURE_CONFIG.swipe.minDistance &&
    velocity >= GESTURE_CONFIG.swipe.minVelocity &&
    duration <= GESTURE_CONFIG.swipe.maxDuration
  );
}

export function isTap(
  distance: number, 
  duration: number
): boolean {
  return (
    distance <= GESTURE_CONFIG.tap.maxDistance &&
    duration <= GESTURE_CONFIG.tap.maxDuration
  );
}

export function isPress(
  distance: number, 
  duration: number
): boolean {
  return (
    distance <= GESTURE_CONFIG.press.maxDistance &&
    duration >= GESTURE_CONFIG.press.minDuration
  );
}
