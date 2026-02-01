// File: app/api/admin/questions/upload/route.ts
// Created: 2026-02-01
// Version: 1.0.0
// RelationFlips™ - CSV Upload API
// PURPOSE: Import bulk questions from CSV with validation

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

interface UploadQuestion {
  question_text: string;
  player_number: string;
  foundation: string;
  vibe: string;
  character_count: string;
  why_it_matters: string;
  target_audience: string;
  notes: string;
}

export async function POST(request: NextRequest) {
  try {
    // ============================================================================
    // 1. AUTHENTICATION
    // ============================================================================

    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json(
        { error: 'Forbidden - Admin access required' },
        { status: 403 }
      );
    }

    // ============================================================================
    // 2. PARSE REQUEST BODY
    // ============================================================================

    const body = await request.json();
    const { questions } = body;

    if (!questions || !Array.isArray(questions) || questions.length === 0) {
      return NextResponse.json(
        { error: 'Invalid request - questions array required' },
        { status: 400 }
      );
    }

    // ============================================================================
    // 3. TRANSFORM & VALIDATE QUESTIONS
    // ============================================================================

    const transformedQuestions = questions.map((q: UploadQuestion) => {
      // Generate combo_key (MD5 hash of question text)
      const combo_key = crypto.createHash('md5').update(q.question_text).digest('hex');

      // Parse relationship_stage from target_audience
      let relationship_stage: string[] = [];
      if (q.target_audience) {
        relationship_stage = [q.target_audience];
      }

      // Build question object for database
      return {
        // Question content (universal questions only)
        question_text: q.question_text,
        template_if_directed: null, // Not used in CSV uploads
        directed: false, // All CSV uploads are universal questions
        player_number: q.player_number || 'both',

        // Classification
        foundation: q.foundation,
        vibe: q.vibe,
        character_count: parseInt(q.character_count) || 0,

        // Metadata
        why_it_matters: q.why_it_matters,
        book_recommendation: null, // Managed separately in app
        amazon_link: null, // Managed separately in app

        // Target audience (stored as ARRAY in DB)
        relationship_stage: relationship_stage,

        // System fields
        combo_key: combo_key,
        content_status: 'draft', // All uploads start as draft
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        revision_notes: q.notes || null, // Store CSV notes in revision_notes

        // Optional fields (set defaults)
        short_question: false,
        intimacy_level: 1,
        game_type: 'both',
        emotional_intensity: 1,
        vulnerability_level: 1,
        playfulness_scale: 1,
        complexity_score: 1,
        target_gender: null,
        min_relationship_months: 0,
        max_relationship_months: null,
        avoid_topics: [],
        trigger_warnings: [],
        suggested_context: null,
        time_of_day_preference: null,
        mood_tags: [],
        follow_up_prompts: [],
        research_source: null,
        expert_reviewed: false,
        user_tested: false,
        engagement_score: null,
        skip_rate: null,
        completion_rate: null,
        avg_response_time: null,
        sentiment_score: null,
        relationship_impact_score: null,
        controversy_score: null,
        cultural_sensitivity_notes: null,
        translation_ready: false,
        seasonal_relevance: null,
        milestone_marker: null,
        conversation_starter: false,
        deep_dive_question: false,
        icebreaker: false,
        version_number: 1
      };
    });

    // ============================================================================
    // 4. BULK INSERT TO DATABASE
    // ============================================================================

    const { data, error } = await supabase
      .from('conversation_questions')
      .insert(transformedQuestions)
      .select('id, question_text, template_if_directed');

    if (error) {
      console.error('[Upload API] Database error:', error);

      // Check for duplicate combo_key error
      if (error.code === '23505' && error.message.includes('combo_key')) {
        return NextResponse.json(
          {
            error: 'Duplicate questions detected',
            message: 'One or more questions already exist in the database. Please check for duplicates.',
            details: error.message
          },
          { status: 409 }
        );
      }

      return NextResponse.json(
        {
          error: 'Database error',
          message: 'Failed to insert questions',
          details: error.message
        },
        { status: 500 }
      );
    }

    // ============================================================================
    // 5. RETURN SUCCESS RESPONSE
    // ============================================================================

    return NextResponse.json(
      {
        success: true,
        imported: data.length,
        message: `Successfully imported ${data.length} questions as drafts`,
        questions: data
      },
      { status: 201 }
    );

  } catch (error: any) {
    console.error('[Upload API] Error:', error);
    return NextResponse.json(
      {
        error: 'Internal server error',
        message: error.message || 'Failed to upload questions'
      },
      { status: 500 }
    );
  }
}
