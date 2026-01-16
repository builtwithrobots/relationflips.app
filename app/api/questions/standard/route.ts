// File: app/api/questions/standard/route.ts
// Created: 2026-01-13
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Standard Questions API Route
// CHANGES: Added anti-stale support (userId param), support for fetching all vibes at once

import { NextRequest, NextResponse } from 'next/server';
import { getStandardSessionQuestions } from '@/lib/supabase/questions';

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

      return NextResponse.json({
        questions: {
          chill: chillQuestions,
          bold: boldQuestions,
          wild: wildQuestions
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

    return NextResponse.json({ questions });
  } catch (err: any) {
    console.error('❌ API Error:', err);
    return NextResponse.json(
      { error: err.message || 'Failed to fetch questions' },
      { status: 500 }
    );
  }
}
