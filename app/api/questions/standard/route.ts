// File: app/api/questions/standard/route.ts
// Created: 2026-01-13
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Standard Questions API Route

import { NextRequest, NextResponse } from 'next/server';
import { getStandardSessionQuestions } from '@/lib/supabase/questions';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { foundations, vibe, participantCount, count } = body;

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
      count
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
