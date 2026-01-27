// File: data/hero-questions.ts
// Created: 2026-01-27
// Version: 1.0.0
// Last Version: N/A (Initial Release)
// RelationFlips™ - Hero Section Demo Questions
// 36 questions: 1 per foundation per vibe (12 × 3)

import type { VibeLevel } from '@/components/universal-flip-card/types';

export interface HeroQuestion {
  id: string;
  question: string;
  foundation: string;
  vibe: VibeLevel;
}

export const HERO_QUESTIONS: HeroQuestion[] = [
  // ================================================================
  // TRUST
  // ================================================================
  {
    id: 'trust-chill',
    question: 'What small thing can I do this week to show you I\'m reliable?',
    foundation: 'Trust',
    vibe: 'chill'
  },
  {
    id: 'trust-bold',
    question: 'When have you felt most confident in our relationship\'s future?',
    foundation: 'Trust',
    vibe: 'bold'
  },
  {
    id: 'trust-wild',
    question: 'What\'s one secret you\'ve never told anyone but would trust me with?',
    foundation: 'Trust',
    vibe: 'wild'
  },

  // ================================================================
  // SAFETY
  // ================================================================
  {
    id: 'safety-chill',
    question: 'When do you feel most protected and secure with me?',
    foundation: 'Safety',
    vibe: 'chill'
  },
  {
    id: 'safety-bold',
    question: 'What vulnerability are you most afraid to share with me?',
    foundation: 'Safety',
    vibe: 'bold'
  },
  {
    id: 'safety-wild',
    question: 'How can I create a space where you feel safe to be completely yourself?',
    foundation: 'Safety',
    vibe: 'wild'
  },

  // ================================================================
  // BOUNDARIES
  // ================================================================
  {
    id: 'boundaries-chill',
    question: 'What\'s one boundary you\'d like us to respect more consistently?',
    foundation: 'Boundaries',
    vibe: 'chill'
  },
  {
    id: 'boundaries-bold',
    question: 'When have I crossed a line without realizing it?',
    foundation: 'Boundaries',
    vibe: 'bold'
  },
  {
    id: 'boundaries-wild',
    question: 'What personal space or time do you need that you haven\'t asked for?',
    foundation: 'Boundaries',
    vibe: 'wild'
  },

  // ================================================================
  // COMMUNICATION
  // ================================================================
  {
    id: 'communication-chill',
    question: 'What\'s something small that happened today that you want to share?',
    foundation: 'Communication',
    vibe: 'chill'
  },
  {
    id: 'communication-bold',
    question: 'What conversation have we been avoiding that we need to have?',
    foundation: 'Communication',
    vibe: 'bold'
  },
  {
    id: 'communication-wild',
    question: 'How can I listen to you better when you\'re trying to tell me something important?',
    foundation: 'Communication',
    vibe: 'wild'
  },

  // ================================================================
  // RESPECT
  // ================================================================
  {
    id: 'respect-chill',
    question: 'What\'s one thing I do that makes you feel truly valued?',
    foundation: 'Respect',
    vibe: 'chill'
  },
  {
    id: 'respect-bold',
    question: 'When have you felt disrespected by me, even if I didn\'t mean it?',
    foundation: 'Respect',
    vibe: 'bold'
  },
  {
    id: 'respect-wild',
    question: 'What achievement of yours do you wish I celebrated more?',
    foundation: 'Respect',
    vibe: 'wild'
  },

  // ================================================================
  // INTIMACY
  // ================================================================
  {
    id: 'intimacy-chill',
    question: 'When do you feel most emotionally close to me?',
    foundation: 'Intimacy',
    vibe: 'chill'
  },
  {
    id: 'intimacy-bold',
    question: 'What\'s something you wish we did more often together?',
    foundation: 'Intimacy',
    vibe: 'bold'
  },
  {
    id: 'intimacy-wild',
    question: 'What does intimacy mean to you beyond the physical?',
    foundation: 'Intimacy',
    vibe: 'wild'
  },

  // ================================================================
  // PLAYFULNESS
  // ================================================================
  {
    id: 'playfulness-chill',
    question: 'What\'s the silliest thing that always makes you laugh?',
    foundation: 'Playfulness',
    vibe: 'chill'
  },
  {
    id: 'playfulness-bold',
    question: 'What spontaneous adventure should we go on this month?',
    foundation: 'Playfulness',
    vibe: 'bold'
  },
  {
    id: 'playfulness-wild',
    question: 'If we could be kids for a day, what would we do?',
    foundation: 'Playfulness',
    vibe: 'wild'
  },

  // ================================================================
  // HUMOR
  // ================================================================
  {
    id: 'humor-chill',
    question: 'What inside joke of ours never gets old?',
    foundation: 'Humor',
    vibe: 'chill'
  },
  {
    id: 'humor-bold',
    question: 'When was the last time we laughed until we cried together?',
    foundation: 'Humor',
    vibe: 'bold'
  },
  {
    id: 'humor-wild',
    question: 'What\'s the funniest memory you have of us being ridiculous together?',
    foundation: 'Humor',
    vibe: 'wild'
  },

  // ================================================================
  // VISION
  // ================================================================
  {
    id: 'vision-chill',
    question: 'What\'s one goal we should work toward together this year?',
    foundation: 'Vision',
    vibe: 'chill'
  },
  {
    id: 'vision-bold',
    question: 'Where do you see us in five years?',
    foundation: 'Vision',
    vibe: 'bold'
  },
  {
    id: 'vision-wild',
    question: 'What dream have you given up on that I could help you chase?',
    foundation: 'Vision',
    vibe: 'wild'
  },

  // ================================================================
  // HONESTY
  // ================================================================
  {
    id: 'honesty-chill',
    question: 'What\'s something small you\'ve been meaning to tell me?',
    foundation: 'Honesty',
    vibe: 'chill'
  },
  {
    id: 'honesty-bold',
    question: 'What truth about yourself have you been afraid to share with me?',
    foundation: 'Honesty',
    vibe: 'bold'
  },
  {
    id: 'honesty-wild',
    question: 'How can I make it easier for you to be completely honest with me?',
    foundation: 'Honesty',
    vibe: 'wild'
  },

  // ================================================================
  // EMOTIONAL INTELLIGENCE
  // ================================================================
  {
    id: 'ei-chill',
    question: 'How are you really feeling right now, beyond just "fine"?',
    foundation: 'Emotional Intelligence',
    vibe: 'chill'
  },
  {
    id: 'ei-bold',
    question: 'What emotion have you been carrying that you need help processing?',
    foundation: 'Emotional Intelligence',
    vibe: 'bold'
  },
  {
    id: 'ei-wild',
    question: 'When do I misread your emotions, and how can I do better?',
    foundation: 'Emotional Intelligence',
    vibe: 'wild'
  },

  // ================================================================
  // INTEGRITY
  // ================================================================
  {
    id: 'integrity-chill',
    question: 'What value is most important to you in our relationship?',
    foundation: 'Integrity',
    vibe: 'chill'
  },
  {
    id: 'integrity-bold',
    question: 'When have I done something that didn\'t align with my values?',
    foundation: 'Integrity',
    vibe: 'bold'
  },
  {
    id: 'integrity-wild',
    question: 'What promise have I made to you that I need to keep better?',
    foundation: 'Integrity',
    vibe: 'wild'
  }
];

/**
 * Shuffle array using Fisher-Yates algorithm
 * Returns a new shuffled array without modifying the original
 */
export function shuffleQuestions(questions: HeroQuestion[]): HeroQuestion[] {
  const shuffled = [...questions];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Get questions filtered by vibe
 */
export function getQuestionsByVibe(vibe: VibeLevel): HeroQuestion[] {
  return HERO_QUESTIONS.filter(q => q.vibe === vibe);
}
