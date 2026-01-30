// File: app/api/questions/sandbox/route.ts
// Created: 2026-01-30
// Version: 1.0.0
// RelationFlips™ - Sandbox Questions API Route (FlipSession Beta)
// Purpose: Serve sandbox-curated questions for Early Adopter testing

import { NextRequest, NextResponse } from 'next/server';
import { getSandboxSessionQuestions, DatabaseQuestion } from '@/lib/supabase/questions';
import { getBooksForQuestions } from '@/lib/books/booksService';
import type { FoundationBook } from '@/lib/books/types';

// Extended question type with assigned book
export interface QuestionWithBook extends DatabaseQuestion {
  assignedBook: FoundationBook | null;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { foundations, vibe, participantCount, count, userId, allVibes } = body;

    // For VibeCheck: fetch questions for ALL vibes at once
    if (allVibes) {
      if (!count) {
        return NextResponse.json(
          { error: 'Missing required parameter: count' },
          { status: 400 }
        );
      }

      console.log('[Sandbox API] Fetching questions for all vibes...', { count, foundations });

      // Fetch sandbox questions for each vibe in parallel
      const [chillQuestions, boldQuestions, wildQuestions] = await Promise.all([
        getSandboxSessionQuestions(
          foundations && foundations.length > 0 ? foundations : null,
          'chill',
          participantCount || 2,
          count,
          userId
        ),
        getSandboxSessionQuestions(
          foundations && foundations.length > 0 ? foundations : null,
          'bold',
          participantCount || 2,
          count,
          userId
        ),
        getSandboxSessionQuestions(
          foundations && foundations.length > 0 ? foundations : null,
          'wild',
          participantCount || 2,
          count,
          userId
        )
      ]);

      console.log('[Sandbox API] Questions fetched:', {
        chill: chillQuestions.length,
        bold: boldQuestions.length,
        wild: wildQuestions.length
      });

      // Collect all questions for book assignment
      const allQuestions = [
        ...chillQuestions.map(q => ({ questionId: q.id, foundation: q.foundation, vibe: 'chill' as const })),
        ...boldQuestions.map(q => ({ questionId: q.id, foundation: q.foundation, vibe: 'bold' as const })),
        ...wildQuestions.map(q => ({ questionId: q.id, foundation: q.foundation, vibe: 'wild' as const }))
      ];

      // Fetch books for all questions in one batch
      const bookMap = await getBooksForQuestions(allQuestions);

      // Attach books to questions
      const attachBooks = (questions: DatabaseQuestion[], vibe: 'chill' | 'bold' | 'wild'): QuestionWithBook[] => {
        return questions.map(q => ({
          ...q,
          assignedBook: bookMap.get(q.id) || null
        }));
      };

      return NextResponse.json({
        questions: {
          chill: attachBooks(chillQuestions, 'chill'),
          bold: attachBooks(boldQuestions, 'bold'),
          wild: attachBooks(wildQuestions, 'wild')
        },
        totalCount: chillQuestions.length + boldQuestions.length + wildQuestions.length
      });
    }

    // Standard single-vibe fetch
    if (!vibe || !count) {
      return NextResponse.json(
        { error: 'Missing required parameters: vibe, count' },
        { status: 400 }
      );
    }

    console.log('[Sandbox API] Fetching questions for single vibe:', { vibe, count, foundations });

    const questions = await getSandboxSessionQuestions(
      foundations && foundations.length > 0 ? foundations : null,
      vibe,
      participantCount || 2,
      count,
      userId // Pass userId for anti-stale filtering
    );

    if (questions.length === 0) {
      return NextResponse.json(
        { error: 'No sandbox questions found for criteria. Please mark some questions as sandbox-curated in the database.' },
        { status: 404 }
      );
    }

    console.log('[Sandbox API] Questions fetched:', questions.length);

    // Fetch books for single-vibe questions
    const questionData = questions.map(q => ({
      questionId: q.id,
      foundation: q.foundation,
      vibe: vibe as 'chill' | 'bold' | 'wild'
    }));
    const bookMap = await getBooksForQuestions(questionData);

    // Attach books to questions
    const questionsWithBooks: QuestionWithBook[] = questions.map(q => ({
      ...q,
      assignedBook: bookMap.get(q.id) || null
    }));

    return NextResponse.json({ questions: questionsWithBooks });
  } catch (err: any) {
    console.error('❌ Sandbox API Error:', err);
    return NextResponse.json(
      { error: err.message || 'Failed to fetch sandbox questions' },
      { status: 500 }
    );
  }
}
