// File: app/(features)/flip-session/types.ts
// Created: 2024-12-03
// Version: 1.0.0
// RelationFlips™ - Core Types for Flip Sessions and Cards

export type VibeLevel = 'chill' | 'bold' | 'wild';

export interface DisplayCard {
  id: string;
  question: string;
  foundation: string;
  vibe: VibeLevel;
  category?: string;
  intensity?: number;
}

export type CardAnimationState = 
  | 'idle' 
  | 'entering' 
  | 'flipping' 
  | 'exiting' 
  | 'discarded';
