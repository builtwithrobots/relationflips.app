// File: data/hero-questions.ts
// Created: 2026-01-27
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Hero Section Demo Questions
// CHANGE v2.0.0: Sourced from curated beta collection by DB ID
// 36 questions: 1 per foundation per vibe (12 × 3)
// NOTE: trust×chill and emotional_intelligence×wild have no beta candidates yet — using placeholders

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
    // PLACEHOLDER — no trust×chill candidates in beta yet
    id: 'trust-chill',
    question: 'What small thing can I do this week to show you I\'m reliable?',
    foundation: 'Trust',
    vibe: 'chill'
  },
  {
    id: '0b851cf7-8d83-4fc2-8b81-d09ad084aeeb',
    question: 'You\'re having a rough week and someone you barely know does something unexpectedly kind. Why does that feel so big?',
    foundation: 'Trust',
    vibe: 'bold'
  },
  {
    id: '4f896f32-1489-4712-b39c-51151b6a0602',
    question: 'You share something big with someone important and they barely react. What does that feel like for you?',
    foundation: 'Trust',
    vibe: 'wild'
  },

  // ================================================================
  // SAFETY
  // ================================================================
  {
    id: 'a2bec95b-59c5-4257-a900-155ccb6b2cb7',
    question: 'Who in your life makes you feel the most relaxed just by being around?',
    foundation: 'Safety',
    vibe: 'chill'
  },
  {
    id: '4cd43dce-0c75-4f40-bf83-da7566ee9661',
    question: 'What\'s something someone did that instantly made you feel safe around them?',
    foundation: 'Safety',
    vibe: 'bold'
  },
  {
    id: '54c8b91f-df74-4c8b-a51a-6d44134ae64a',
    question: 'What made you feel safe as a kid — and what makes you feel safe now?',
    foundation: 'Safety',
    vibe: 'wild'
  },

  // ================================================================
  // BOUNDARIES
  // ================================================================
  {
    id: '2d8197af-c3e2-4a62-add4-3774aa113f95',
    question: 'What\'s something you used to say yes to all the time that you\'ve finally learned to say no to?',
    foundation: 'Boundaries',
    vibe: 'chill'
  },
  {
    id: '6ace25c3-c837-4b04-849a-efb646eb7162',
    question: 'Your friend is venting and you can see the problem clear as day. Do you listen… or solve?',
    foundation: 'Boundaries',
    vibe: 'bold'
  },
  {
    id: 'e1f87424-0367-44a7-97fb-0965cfc28024',
    question: 'What would your life look like if you stopped feeling guilty for putting yourself first?',
    foundation: 'Boundaries',
    vibe: 'wild'
  },

  // ================================================================
  // COMMUNICATION
  // ================================================================
  {
    id: '7cc85017-5e58-4bc4-a3bd-ed4fae864a58',
    question: 'What\'s a compliment someone gave you years ago that you still think about?',
    foundation: 'Communication',
    vibe: 'chill'
  },
  {
    id: '7abd0c90-0ee3-4843-b16a-bb6db864310b',
    question: 'What\'s something nobody ever asks you that you wish someone would?',
    foundation: 'Communication',
    vibe: 'bold'
  },
  {
    id: '6cb21912-d3df-446f-84fc-4c19626b62e8',
    question: 'What do you wish you\'d said to someone when you had the chance?',
    foundation: 'Communication',
    vibe: 'wild'
  },

  // ================================================================
  // RESPECT
  // ================================================================
  {
    id: '90066820-4d01-49b7-b025-0f131b3bdf25',
    question: 'Who in your life showed you what real respect looks like before you even had the word for it?',
    foundation: 'Respect',
    vibe: 'chill'
  },
  {
    id: '0809a0c1-dc5c-447e-b9b3-a3a8fd2cdb03',
    question: 'Have you ever lost respect for someone you really looked up to? How did you make peace with that?',
    foundation: 'Respect',
    vibe: 'bold'
  },
  {
    id: 'be8ae37e-3096-417e-82d8-7246e3da457c',
    question: 'What do you respect most in a person that has absolutely nothing to do with what they\'ve accomplished?',
    foundation: 'Respect',
    vibe: 'wild'
  },

  // ================================================================
  // INTIMACY
  // ================================================================
  {
    id: '3f2aa8db-8f78-420a-a7a9-1fbd83b80e36',
    question: 'When do you feel closest to someone — talking, doing something together, or just sitting there?',
    foundation: 'Intimacy',
    vibe: 'chill'
  },
  {
    id: '7308a833-8149-4238-b3ad-f84ec3f04fd1',
    question: 'What\'s something you only share with people once you really feel comfortable with them?',
    foundation: 'Intimacy',
    vibe: 'bold'
  },
  {
    id: 'eb4ef03b-64f0-42a0-897a-93644a73b519',
    question: 'What do you wish people just knew about how you need to be loved?',
    foundation: 'Intimacy',
    vibe: 'wild'
  },

  // ================================================================
  // PLAYFULNESS
  // ================================================================
  {
    id: '2e37d371-5619-4ca5-8e68-ef46adc9baf8',
    question: 'What did you love as a kid that you\'d still enjoy if no one judged you?',
    foundation: 'Playfulness',
    vibe: 'chill'
  },
  {
    id: '4bb5fedb-aa72-4aaa-9ac3-9b5a5c4d3b51',
    question: 'When\'s the last time you laughed so hard it hurt? What started it?',
    foundation: 'Playfulness',
    vibe: 'bold'
  },
  {
    id: 'ed05f344-f3f9-48b3-9ee3-226ff1acfd7d',
    question: 'If your carefree kid self could give you advice right now, what would they say?',
    foundation: 'Playfulness',
    vibe: 'wild'
  },

  // ================================================================
  // HUMOR
  // ================================================================
  {
    id: '684991d8-6539-4b9e-b207-1d97c6646f6c',
    question: 'In your friend group, are you the one cracking jokes or the one laughing the hardest?',
    foundation: 'Humor',
    vibe: 'chill'
  },
  {
    id: '9cc1812d-b5d0-4322-8383-6275e38dcf2e',
    question: 'Your friend group is roasting each other and someone takes a shot at you that lands a little too close to the truth. How does that land for you?',
    foundation: 'Humor',
    vibe: 'bold'
  },
  {
    id: '311af2da-fc91-4180-9e36-a59376ce88e3',
    question: 'You\'re having a terrible day and someone makes you laugh anyway. What kind of humor does that?',
    foundation: 'Humor',
    vibe: 'wild'
  },

  // ================================================================
  // VISION
  // ================================================================
  {
    id: '09332c8b-f979-4bf6-a874-dfbefaf690c0',
    question: 'If money and time weren\'t a factor, how would you spend a random Tuesday?',
    foundation: 'Vision',
    vibe: 'chill'
  },
  {
    id: 'e2b41a08-9b2e-4c51-97e9-2b8d0b4d8be0',
    question: 'What\'s a dream you used to talk about that you\'ve gone quiet on?',
    foundation: 'Vision',
    vibe: 'bold'
  },
  {
    id: '912fc2ed-188d-4829-9f3f-1bea570fd692',
    question: 'What version of your life do you keep saying "someday" about?',
    foundation: 'Vision',
    vibe: 'wild'
  },

  // ================================================================
  // HONESTY
  // ================================================================
  {
    id: 'dcd1e8ba-84b9-4e56-be4c-ba1682d36b4c',
    question: 'Are you the person people come to when they want the real truth or when they want to feel better about something?',
    foundation: 'Honesty',
    vibe: 'chill'
  },
  {
    id: 'fa15d169-544d-4d05-9d5d-baa2c9f4320a',
    question: 'What\'s something someone told you that you didn\'t want to hear… but needed to?',
    foundation: 'Honesty',
    vibe: 'bold'
  },
  {
    id: 'c48ddb15-ba61-4048-b79a-85b64201d742',
    question: 'What\'s a truth about you that felt heavy until you finally said it out loud?',
    foundation: 'Honesty',
    vibe: 'wild'
  },

  // ================================================================
  // EMOTIONAL INTELLIGENCE
  // ================================================================
  {
    id: 'ec40346a-0cd4-4d26-9376-b278696fb5d7',
    question: 'When you\'ve had a rough day, do you want to vent or be left alone for a bit?',
    foundation: 'Emotional Intelligence',
    vibe: 'chill'
  },
  {
    id: 'e15060ce-1299-4b61-ac2d-0288621cf6f9',
    question: 'Your best friend calls you crying but won\'t say why. How long before you push?',
    foundation: 'Emotional Intelligence',
    vibe: 'bold'
  },
  {
    // PLACEHOLDER — no emotional_intelligence×wild candidates in beta yet
    id: 'ei-wild',
    question: 'When do I misread your emotions, and how can I do better?',
    foundation: 'Emotional Intelligence',
    vibe: 'wild'
  },

  // ================================================================
  // INTEGRITY
  // ================================================================
  {
    id: '03828d27-a30d-440b-a185-ccac0eeb4300',
    question: 'What\'s a personal rule you live by?',
    foundation: 'Integrity',
    vibe: 'chill'
  },
  {
    id: '49fe6f15-26b4-4e67-9264-6be8ef9130a1',
    question: 'You see someone being treated unfairly and no one steps in. Do you say something or move on?',
    foundation: 'Integrity',
    vibe: 'bold'
  },
  {
    id: '3048a6a3-3f15-4947-acbe-b793f6124d28',
    question: 'When you\'re not in the room, what do you hope the people closest to you say about you?',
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
