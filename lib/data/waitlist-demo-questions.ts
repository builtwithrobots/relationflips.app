// File: lib/data/waitlist-demo-questions.ts
// Created: 2026-01-27
// Version: 1.0.0
// RelationFlips™ - Hardcoded Questions for Waitlist Hero Demo
// Purpose: 36 curated questions (12 foundations × 3 vibes) for deck animation

import type { VibeLevel } from '@/components/universal-flip-card/types';

export interface DemoQuestion {
  id: string;
  question: string;
  foundation: string;
  vibe: VibeLevel;
}

/**
 * Hardcoded questions for waitlist hero demo
 * 12 foundations × 3 vibes (chill, bold, wild) = 36 questions
 */
export const WAITLIST_DEMO_QUESTIONS: DemoQuestion[] = [
  // Trust (3 questions)
  {
    id: 'trust-chill',
    question: 'What helps you feel safe in our relationship?',
    foundation: 'Trust',
    vibe: 'chill',
  },
  {
    id: 'trust-bold',
    question: 'When have I broken your trust, and how can I rebuild it?',
    foundation: 'Trust',
    vibe: 'bold',
  },
  {
    id: 'trust-wild',
    question: "What's the most vulnerable secret you've ever shared with me?",
    foundation: 'Trust',
    vibe: 'wild',
  },

  // Communication (3 questions)
  {
    id: 'communication-chill',
    question: "What's one thing that made you smile today?",
    foundation: 'Communication',
    vibe: 'chill',
  },
  {
    id: 'communication-bold',
    question: "What's something I do that makes you feel unheard?",
    foundation: 'Communication',
    vibe: 'bold',
  },
  {
    id: 'communication-wild',
    question: "What's a thought you've been too scared to tell me?",
    foundation: 'Communication',
    vibe: 'wild',
  },

  // Intimacy (3 questions)
  {
    id: 'intimacy-chill',
    question: "What's your favorite way to be close with me?",
    foundation: 'Intimacy',
    vibe: 'chill',
  },
  {
    id: 'intimacy-bold',
    question: 'What would make our physical connection more fulfilling?',
    foundation: 'Intimacy',
    vibe: 'bold',
  },
  {
    id: 'intimacy-wild',
    question: "What's your deepest fantasy about our relationship?",
    foundation: 'Intimacy',
    vibe: 'wild',
  },

  // Safety (3 questions)
  {
    id: 'safety-chill',
    question: 'When do you feel most comfortable around me?',
    foundation: 'Safety',
    vibe: 'chill',
  },
  {
    id: 'safety-bold',
    question: 'What behavior of mine makes you feel unsafe?',
    foundation: 'Safety',
    vibe: 'bold',
  },
  {
    id: 'safety-wild',
    question: "What's your biggest fear about our future together?",
    foundation: 'Safety',
    vibe: 'wild',
  },

  // Boundaries (3 questions)
  {
    id: 'boundaries-chill',
    question: "What's a boundary that's important to you in our relationship?",
    foundation: 'Boundaries',
    vibe: 'chill',
  },
  {
    id: 'boundaries-bold',
    question: 'When have I crossed a line with you?',
    foundation: 'Boundaries',
    vibe: 'bold',
  },
  {
    id: 'boundaries-wild',
    question: "What's a dealbreaker you haven't told me about?",
    foundation: 'Boundaries',
    vibe: 'wild',
  },

  // Respect (3 questions)
  {
    id: 'respect-chill',
    question: "What's something you admire about me?",
    foundation: 'Respect',
    vibe: 'chill',
  },
  {
    id: 'respect-bold',
    question: 'When have you felt disrespected by me?',
    foundation: 'Respect',
    vibe: 'bold',
  },
  {
    id: 'respect-wild',
    question: 'What part of yourself do you hide from me out of fear of judgment?',
    foundation: 'Respect',
    vibe: 'wild',
  },

  // Playfulness (3 questions)
  {
    id: 'playfulness-chill',
    question: "What's your favorite silly thing we do together?",
    foundation: 'Playfulness',
    vibe: 'chill',
  },
  {
    id: 'playfulness-bold',
    question: 'How can we bring more spontaneity into our daily routine?',
    foundation: 'Playfulness',
    vibe: 'bold',
  },
  {
    id: 'playfulness-wild',
    question: "What's the wildest adventure you'd want us to go on?",
    foundation: 'Playfulness',
    vibe: 'wild',
  },

  // Vision (3 questions)
  {
    id: 'vision-chill',
    question: 'Where do you see us in five years?',
    foundation: 'Vision',
    vibe: 'chill',
  },
  {
    id: 'vision-bold',
    question: 'What dreams of yours am I not supporting enough?',
    foundation: 'Vision',
    vibe: 'bold',
  },
  {
    id: 'vision-wild',
    question: 'If we could do anything together with unlimited resources, what would it be?',
    foundation: 'Vision',
    vibe: 'wild',
  },

  // Honesty (3 questions)
  {
    id: 'honesty-chill',
    question: "What's something true about you that most people don't know?",
    foundation: 'Honesty',
    vibe: 'chill',
  },
  {
    id: 'honesty-bold',
    question: "What's a lie you've told me, even a small one?",
    foundation: 'Honesty',
    vibe: 'bold',
  },
  {
    id: 'honesty-wild',
    question: 'What truth about us are you avoiding?',
    foundation: 'Honesty',
    vibe: 'wild',
  },

  // Humor (3 questions)
  {
    id: 'humor-chill',
    question: "What's your funniest memory of us?",
    foundation: 'Humor',
    vibe: 'chill',
  },
  {
    id: 'humor-bold',
    question: 'What joke or comment of mine has actually hurt you?',
    foundation: 'Humor',
    vibe: 'bold',
  },
  {
    id: 'humor-wild',
    question: "What's the most embarrassing thing that's happened to you with me?",
    foundation: 'Humor',
    vibe: 'wild',
  },

  // Emotional Intelligence (3 questions)
  {
    id: 'emotional-intelligence-chill',
    question: "How do you like me to support you when you're stressed?",
    foundation: 'Emotional Intelligence',
    vibe: 'chill',
  },
  {
    id: 'emotional-intelligence-bold',
    question: 'What emotion of mine do you struggle to handle?',
    foundation: 'Emotional Intelligence',
    vibe: 'bold',
  },
  {
    id: 'emotional-intelligence-wild',
    question: 'What feeling do you have about us that terrifies you?',
    foundation: 'Emotional Intelligence',
    vibe: 'wild',
  },

  // Integrity (3 questions)
  {
    id: 'integrity-chill',
    question: 'What values are most important to you in relationships?',
    foundation: 'Integrity',
    vibe: 'chill',
  },
  {
    id: 'integrity-bold',
    question: 'When have I acted against my own values in our relationship?',
    foundation: 'Integrity',
    vibe: 'bold',
  },
  {
    id: 'integrity-wild',
    question: 'What compromise have you made that goes against who you are?',
    foundation: 'Integrity',
    vibe: 'wild',
  },
];
