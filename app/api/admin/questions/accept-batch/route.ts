// File: app/api/admin/questions/accept-batch/route.ts
// Created: 2024-12-26
// Version: 1.0.0
// RelationFlips™ - Bulk Accept Generated Questions API
// PURPOSE: Save AI-generated questions to production database in bulk

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// ============================================================================
// TYPES
// ============================================================================

interface AcceptBatchRequest {
  questions: Array<{
    question_text: string;
    template_if_directed?: string | null;
    directed?: string | null;
    player_number: string;
    foundation: string;
    vibe: string;
    character_count: number;
    why_it_matters: string;
    book_recommendation: string;
    amazon_link?: string;
    life_stage: string;
    target_audience: string;
    formula_number?: number;
    formula_name?: string;
  }>;
  generation_log_id: string;
}

// ============================================================================
// MAIN API ROUTE
// ============================================================================

export async function POST(request: NextRequest) {
  const startTime = Date.now();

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
    // 2. VALIDATE REQUEST
    // ============================================================================

    const body: AcceptBatchRequest = await request.json();
    
    if (!body.questions || !Array.isArray(body.questions) || body.questions.length === 0) {
      return NextResponse.json(
        { error: 'Questions array is required and must not be empty' },
        { status: 400 }
      );
    }

    if (!body.generation_log_id) {
      return NextResponse.json(
        { error: 'generation_log_id is required' },
        { status: 400 }
      );
    }

    console.log(`[Accept Batch] Accepting ${body.questions.length} questions from generation ${body.generation_log_id}`);

    // ============================================================================
    // 3. PREPARE QUESTIONS FOR INSERT
    // ============================================================================

    const questionsToInsert = body.questions.map(q => ({
      question_text: q.question_text,
      template_if_directed: q.template_if_directed || null,
      directed: q.directed || null,
      player_number: q.player_number,
      foundation: q.foundation,
      vibe: q.vibe,
      character_count: q.character_count,
      why_it_matters: q.why_it_matters,
      book_recommendation: q.book_recommendation,
      amazon_link: q.amazon_link || null,
      life_stage: q.life_stage,
      target_audience: q.target_audience,
      formula_number: q.formula_number || null,
      formula_name: q.formula_name || null,
      generation_log_id: body.generation_log_id,
      generated_by: 'ai',
      claude_model_used: 'claude-sonnet-4-20250514',
      status: 'active',
      content_status: 'draft', // New questions default to Inactive - require review before Live/Beta
      is_sandbox_curated: false,
      creation_source: 'admin_build_tab',
      last_edited_by: userId,
      last_edited_at: new Date().toISOString()
    }));

    // ============================================================================
    // 4. BULK INSERT TO DATABASE
    // ============================================================================

    console.log('[Accept Batch] Inserting questions to database...');

    const { data: insertedQuestions, error: insertError } = await supabase
      .from('questions')
      .insert(questionsToInsert)
      .select('id');

    if (insertError) {
      console.error('[Accept Batch] Insert error:', insertError);
      return NextResponse.json(
        { error: 'Failed to insert questions', details: insertError.message },
        { status: 500 }
      );
    }

    console.log(`[Accept Batch] Successfully inserted ${insertedQuestions?.length || 0} questions`);

    // ============================================================================
    // 5. UPDATE GENERATION LOG
    // ============================================================================

    const acceptedCount = insertedQuestions?.length || 0;

    console.log('[Accept Batch] Updating generation log...');

    const { error: updateError } = await supabase
      .from('ai_generation_log')
      .update({
        questions_accepted: acceptedCount,
        updated_at: new Date().toISOString()
      })
      .eq('id', body.generation_log_id);

    if (updateError) {
      console.error('[Accept Batch] Update log error:', updateError);
      // Non-fatal - questions are saved, just log update failed
    }

    // ============================================================================
    // 6. RETURN SUCCESS
    // ============================================================================

    const responseTime = Date.now() - startTime;

    console.log(`[Accept Batch] Complete in ${responseTime}ms`);

    return NextResponse.json({
      success: true,
      saved_count: acceptedCount,
      question_ids: insertedQuestions?.map(q => q.id) || [],
      generation_log_id: body.generation_log_id,
      metadata: {
        response_time_ms: responseTime,
        accepted_by: userId
      }
    });

  } catch (error: any) {
    console.error('[Accept Batch] Error:', error);
    return NextResponse.json(
      { 
        error: 'Internal server error',
        message: error.message || 'Unknown error occurred'
      },
      { status: 500 }
    );
  }
}
