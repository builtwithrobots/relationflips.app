// File: app/api/questions/standard/route.ts
// Created: 2026-01-13
// Version: 3.0.0
// Last Version: 2.0.0
// RelationFlips™ - Standard Questions API Route
// CHANGES: Added dynamic book recommendations per question (foundation + vibe lookup)

import { NextRequest, NextResponse } from 'next/server';
import { getStandardSessionQuestions, DatabaseQuestion } from '@/lib/supabase/questions';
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

      // Fetch questions for each vibe in parallel
      const [chillQuestions, boldQuestions, wildQuestions] = await Promise.all([
        getStandardSessionQuestions(
          foundations && foundations.length > 0 ? foundations : null,
          'chill',
          participantCount || 2,
          count,
          userId
        ),
        getStandardSessionQuestions(
          foundations && foundations.length > 0 ? foundations : null,
          'bold',
          participantCount || 2,
          count,
          userId
        ),
        getStandardSessionQuestions(
          foundations && foundations.length > 0 ? foundations : null,
          'wild',
          participantCount || 2,
          count,
          userId
        )
      ]);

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

    const questions = await getStandardSessionQuestions(
      foundations && foundations.length > 0 ? foundations : null,
      vibe,
      participantCount || 2,
      count,
      userId // Pass userId for anti-stale filtering
    );

    if (questions.length === 0) {
      return NextResponse.json(
        { error: 'No questions found for criteria' },
        { status: 404 }
      );
    }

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
    console.error('❌ API Error:', err);
    return NextResponse.json(
      { error: err.message || 'Failed to fetch questions' },
      { status: 500 }
    );
  }
}
