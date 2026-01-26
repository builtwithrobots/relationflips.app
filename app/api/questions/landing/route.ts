// File: app/api/questions/landing/route.ts
// Created: 2026-01-26
// Version: 1.0.0
// RelationFlips™ - Landing Page Questions API Route
// Purpose: Fetch showcase questions for /waitlist hero component

import { NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';

const FOUNDATIONS = [
  'Trust', 'Communication', 'Intimacy', 'Safety', 'Boundaries',
  'Respect', 'Playfulness', 'Vision', 'Honesty', 'Humor',
  'Emotional Intelligence', 'Integrity'
];

export async function GET() {
  try {
    const supabase = await createServerSupabaseClient();

    // Fetch one random question from each foundation with mixed vibes
    // For now: random selection. Later: refactor to use specific question IDs
    const questions = [];

    for (const foundation of FOUNDATIONS) {
      const { data, error } = await supabase
        .from('questions')
        .select('id, question_text, foundation, vibe_level, participant_count')
        .eq('foundation', foundation.toLowerCase())
        .eq('participant_count', 2) // Standard couple questions
        .eq('tier', 'standard') // Only standard tier
        .limit(1)
        .order('created_at', { ascending: false }); // Get recent questions

      if (error) {
        console.error(`Error fetching question for ${foundation}:`, error);
        continue;
      }

      if (data && data.length > 0) {
        questions.push({
          id: data[0].id,
          question: data[0].question_text,
          foundation: foundation, // Use Title Case
          vibe: data[0].vibe_level
        });
      }
    }

    if (questions.length === 0) {
      return NextResponse.json(
        { error: 'No questions found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      questions,
      count: questions.length
    });

  } catch (error) {
    console.error('Error in landing questions API:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
