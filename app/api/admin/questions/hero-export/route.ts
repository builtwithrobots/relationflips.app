// File: app/api/admin/questions/hero-export/route.ts
// Created: 2026-02-16
// Version: 1.0.0
// RelationFlips™ - Hero Questions Export API
// Purpose: Given selected question IDs, generate hero-questions.ts content

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { auth, currentUser } from '@clerk/nextjs/server';

const FOUNDATION_DISPLAY: Record<string, string> = {
  trust: 'Trust',
  communication: 'Communication',
  intimacy: 'Intimacy',
  safety: 'Safety',
  boundaries: 'Boundaries',
  respect: 'Respect',
  playfulness: 'Playfulness',
  vision: 'Vision',
  honesty: 'Honesty',
  humor: 'Humor',
  emotional_intelligence: 'Emotional Intelligence',
  integrity: 'Integrity'
};

export async function POST(request: NextRequest) {
  try {
    // Admin auth check
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const { questionIds } = body;

    if (!Array.isArray(questionIds) || questionIds.length === 0) {
      return NextResponse.json({ error: 'questionIds array required' }, { status: 400 });
    }

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    // Fetch selected questions
    const { data, error } = await supabase
      .from('questions')
      .select('id, question_text, foundation, vibe')
      .in('id', questionIds);

    if (error) {
      console.error('Hero export fetch error:', error);
      return NextResponse.json({ error: 'Failed to fetch questions' }, { status: 500 });
    }

    if (!data || data.length === 0) {
      return NextResponse.json({ error: 'No questions found for given IDs' }, { status: 404 });
    }

    // Sort by foundation then vibe order for clean output
    const FOUNDATION_ORDER = [
      'trust', 'safety', 'boundaries', 'communication', 'respect',
      'intimacy', 'playfulness', 'humor', 'vision', 'honesty',
      'emotional_intelligence', 'integrity'
    ];
    const VIBE_ORDER = ['chill', 'bold', 'wild'];

    data.sort((a, b) => {
      const fA = FOUNDATION_ORDER.indexOf(a.foundation?.toLowerCase());
      const fB = FOUNDATION_ORDER.indexOf(b.foundation?.toLowerCase());
      if (fA !== fB) return fA - fB;
      return VIBE_ORDER.indexOf(a.vibe?.toLowerCase()) - VIBE_ORDER.indexOf(b.vibe?.toLowerCase());
    });

    // Build hero questions array
    const heroQuestions = data.map(q => ({
      id: q.id,
      question: q.question_text,
      foundation: FOUNDATION_DISPLAY[q.foundation?.toLowerCase()] || q.foundation,
      vibe: q.vibe?.toLowerCase()
    }));

    // Validate coverage
    const foundationVibeSet = new Set(heroQuestions.map(q =>
      `${q.foundation.toLowerCase()}-${q.vibe}`
    ));

    const missing: string[] = [];
    for (const f of FOUNDATION_ORDER) {
      for (const v of VIBE_ORDER) {
        const display = FOUNDATION_DISPLAY[f] || f;
        if (!foundationVibeSet.has(`${display.toLowerCase()}-${v}`)) {
          missing.push(`${display} × ${v}`);
        }
      }
    }

    // Generate the file content
    const escapeQuote = (s: string) => s.replace(/'/g, "\\'");

    let fileContent = `// File: data/hero-questions.ts
// Created: 2026-01-27
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Hero Section Demo Questions
// CHANGE v2.0.0: Sourced from curated beta collection by DB ID
// ${heroQuestions.length} questions sourced from sandbox-curated beta collection

import type { VibeLevel } from '@/components/universal-flip-card/types';

export interface HeroQuestion {
  id: string;
  question: string;
  foundation: string;
  vibe: VibeLevel;
}

export const HERO_QUESTIONS: HeroQuestion[] = [\n`;

    let currentFoundation = '';
    for (const q of heroQuestions) {
      if (q.foundation !== currentFoundation) {
        currentFoundation = q.foundation;
        fileContent += `\n  // ================================================================\n`;
        fileContent += `  // ${currentFoundation.toUpperCase()}\n`;
        fileContent += `  // ================================================================\n`;
      }
      fileContent += `  {\n`;
      fileContent += `    id: '${q.id}',\n`;
      fileContent += `    question: '${escapeQuote(q.question)}',\n`;
      fileContent += `    foundation: '${q.foundation}',\n`;
      fileContent += `    vibe: '${q.vibe}'\n`;
      fileContent += `  },\n`;
    }

    fileContent += `];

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
`;

    return NextResponse.json({
      heroQuestions,
      fileContent,
      stats: {
        total: heroQuestions.length,
        requested: questionIds.length,
        found: data.length,
        notFound: questionIds.filter(id => !data.find(d => d.id === id)),
        missingSlots: missing
      }
    });

  } catch (error) {
    console.error('Hero export error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
