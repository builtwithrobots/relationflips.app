// File: app/api/admin/questions/accept-batch/route.ts
// Created: 2024-12-26
// Version: 1.0.0
// RelationFlips™ - Bulk Accept Generated Questions API
// PURPOSE: Save AI-generated questions to production database in bulk

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// ============================================================================
// UTILITIES
// ============================================================================

/**
 * Generate combo_key for duplicate detection
 * Format: md5 hash of foundation + vibe + normalized question text
 */
function generateComboKey(foundation: string, vibe: string, questionText: string): string {
  const normalized = questionText.toLowerCase().trim().replace(/\s+/g, ' ');
  const combined = `${foundation}_${vibe}_${normalized}`;
  return crypto.createHash('md5').update(combined).digest('hex');
}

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

    const questionsToInsert = body.questions.map(q => {
      // Use directed template or universal text for combo_key generation
      const textForComboKey = q.directed === 'true' && q.template_if_directed
        ? q.template_if_directed
        : q.question_text;

      return {
        question_text: q.question_text,
        template_if_directed: q.template_if_directed || null,
        directed: q.directed || null,
        foundation: q.foundation,
        vibe: q.vibe,
        character_count: q.character_count,
        why_it_matters: q.why_it_matters || null,
        book_recommendation: q.book_recommendation || null,
        combo_key: generateComboKey(q.foundation, q.vibe, textForComboKey),
        content_status: 'draft', // New questions default to Inactive - require review before Live/Beta
        is_sandbox_curated: false,
        relationship_stage: ['universal'] // Default to universal until manually set
      };
    });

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
