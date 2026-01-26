// File: lib/constants/sample-questions.ts
// Created: 2026-01-26
// Version: 1.0.0
// RelationFlips™ - Sample Questions & Default Configs for Public Pages
// Purpose: Hardcoded data for hero/demo components that don't require database access

import type { VibeLevel } from '@/components/universal-flip-card/types';
import type { AnimationConfig } from '@/hooks/useAnimationConfig';

export interface SampleQuestion {
  id: string;
  question: string;
  foundation: string;
  vibe: VibeLevel;
}

/**
 * Curated sample questions for the waitlist hero component
 * These span all 12 foundations with a mix of vibe levels
 *
 * IMPORTANT: Foundation names must match UniversalFlipCard's foundationColors:
 * - Use Title Case: 'Trust', 'Communication', 'Emotional Intelligence'
 * - NOT lowercase: 'trust', 'emotional_intelligence'
 *
 * Note: These can be replaced with database queries by modifying the
 * component to call /api/questions/landing instead
 */
export const WAITLIST_HERO_QUESTIONS: SampleQuestion[] = [
  // Trust Foundation
  {
    id: 'sample-trust-1',
    question: 'What does trust look like to you in a relationship?',
    foundation: 'Trust',
    vibe: 'chill'
  },
  {
    id: 'sample-trust-2',
    question: 'When have you felt most trusted by someone close to you?',
    foundation: 'Trust',
    vibe: 'chill'
  },

  // Communication Foundation
  {
    id: 'sample-communication-1',
    question: 'How do you prefer to receive difficult feedback?',
    foundation: 'Communication',
    vibe: 'bold'
  },
  {
    id: 'sample-communication-2',
    question: 'What topic do you wish we talked about more often?',
    foundation: 'Communication',
    vibe: 'chill'
  },

  // Intimacy Foundation
  {
    id: 'sample-intimacy-1',
    question: 'What makes you feel most connected to someone?',
    foundation: 'Intimacy',
    vibe: 'chill'
  },
  {
    id: 'sample-intimacy-2',
    question: 'What\'s your ideal way to spend quality time together?',
    foundation: 'Intimacy',
    vibe: 'chill'
  },

  // Safety Foundation
  {
    id: 'sample-safety-1',
    question: 'What helps you feel emotionally safe with someone?',
    foundation: 'Safety',
    vibe: 'chill'
  },
  {
    id: 'sample-safety-2',
    question: 'How can I better support you when you\'re stressed?',
    foundation: 'Safety',
    vibe: 'bold'
  },

  // Boundaries Foundation
  {
    id: 'sample-boundaries-1',
    question: 'What boundaries are most important to you?',
    foundation: 'Boundaries',
    vibe: 'bold'
  },
  {
    id: 'sample-boundaries-2',
    question: 'How do you prefer to spend alone time?',
    foundation: 'Boundaries',
    vibe: 'chill'
  },

  // Respect Foundation
  {
    id: 'sample-respect-1',
    question: 'What actions make you feel most respected?',
    foundation: 'Respect',
    vibe: 'chill'
  },
  {
    id: 'sample-respect-2',
    question: 'How do you show respect to people you care about?',
    foundation: 'Respect',
    vibe: 'chill'
  },

  // Playfulness Foundation
  {
    id: 'sample-playfulness-1',
    question: 'What\'s something silly that always makes you laugh?',
    foundation: 'Playfulness',
    vibe: 'chill'
  },
  {
    id: 'sample-playfulness-2',
    question: 'If we could do anything spontaneous right now, what would it be?',
    foundation: 'Playfulness',
    vibe: 'chill'
  },

  // Vision Foundation
  {
    id: 'sample-vision-1',
    question: 'Where do you see yourself in 5 years?',
    foundation: 'Vision',
    vibe: 'bold'
  },
  {
    id: 'sample-vision-2',
    question: 'What shared goals are most important to you?',
    foundation: 'Vision',
    vibe: 'bold'
  },

  // Honesty Foundation
  {
    id: 'sample-honesty-1',
    question: 'What\'s something you\'ve been thinking about but haven\'t shared?',
    foundation: 'Honesty',
    vibe: 'bold'
  },
  {
    id: 'sample-honesty-2',
    question: 'How do you feel about our relationship right now?',
    foundation: 'Honesty',
    vibe: 'wild'
  },

  // Humor Foundation
  {
    id: 'sample-humor-1',
    question: 'What\'s your favorite inside joke we have?',
    foundation: 'Humor',
    vibe: 'chill'
  },
  {
    id: 'sample-humor-2',
    question: 'What\'s the funniest memory we\'ve shared together?',
    foundation: 'Humor',
    vibe: 'chill'
  },

  // Emotional Intelligence Foundation
  {
    id: 'sample-emotional-intelligence-1',
    question: 'How do you typically process difficult emotions?',
    foundation: 'Emotional Intelligence',
    vibe: 'bold'
  },
  {
    id: 'sample-emotional-intelligence-2',
    question: 'What emotion have you been feeling most lately?',
    foundation: 'Emotional Intelligence',
    vibe: 'chill'
  },

  // Integrity Foundation
  {
    id: 'sample-integrity-1',
    question: 'What values are you most committed to?',
    foundation: 'Integrity',
    vibe: 'chill'
  },
  {
    id: 'sample-integrity-2',
    question: 'What\'s a principle you\'d never compromise on?',
    foundation: 'Integrity',
    vibe: 'bold'
  }
];

/**
 * Get a shuffled subset of sample questions
 * Useful for creating variety in demo components
 */
export function getShuffledSampleQuestions(count: number = 12): SampleQuestion[] {
  const shuffled = [...WAITLIST_HERO_QUESTIONS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

/**
 * Get sample questions filtered by foundation
 */
export function getSampleQuestionsByFoundation(foundation: string): SampleQuestion[] {
  return WAITLIST_HERO_QUESTIONS.filter(q => q.foundation === foundation);
}

/**
 * Get sample questions filtered by vibe level
 */
export function getSampleQuestionsByVibe(vibe: VibeLevel): SampleQuestion[] {
  return WAITLIST_HERO_QUESTIONS.filter(q => q.vibe === vibe);
}

/**
 * Default animation configuration (fallback when API fails)
 * Matches the brand default preset values
 */
export const DEFAULT_ANIMATION_CONFIG: AnimationConfig = {
  flip: {
    duration: 0.6
  },
  entry: {
    duration: 0.4,
    distance: 100
  },
  exit: {
    duration: 0.3,
    distance: 100
  },
  rest: 3000, // 3 seconds between flips
  pile: {
    maxVisible: 3,
    spacing: 8,
    yOffset: 8,
    stagger: 0.1,
    maxSkew: 2.5,
    maxRotation: 2.0
  },
  easingCurve: [0.42, 0, 0.58, 1] // Ease in-out
};
