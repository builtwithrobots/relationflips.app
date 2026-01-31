// File: app/api/admin/questions/update/route.ts
// Created: 2026-01-31
// Version: 1.0.0
// RelationFlips™ - Update Question API
// PURPOSE: Update question fields including status (Live/Beta/Inactive)

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

/**
 * Generate combo_key for duplicate detection
 * Format: md5 hash of foundation + vibe + normalized question text
 */
function generateComboKey(foundation: string, vibe: string, questionText: string): string {
  const normalized = questionText.toLowerCase().trim().replace(/\s+/g, ' ');
  const combined = `${foundation}_${vibe}_${normalized}`;
  return crypto.createHash('md5').update(combined).digest('hex');
}

export async function POST(request: NextRequest) {
  try {
    // Authentication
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

    const body = await request.json();
    const { question_id, updates } = body;

    if (!question_id) {
      return NextResponse.json(
        { error: 'question_id is required' },
        { status: 400 }
      );
    }

    if (!updates || typeof updates !== 'object') {
      return NextResponse.json(
        { error: 'updates object is required' },
        { status: 400 }
      );
    }

    // Build update object with only valid fields
    const updateData: Record<string, any> = {};

    // Core question fields
    if (updates.question_text !== undefined) updateData.question_text = updates.question_text;
    if (updates.template_if_directed !== undefined) updateData.template_if_directed = updates.template_if_directed;
    if (updates.directed !== undefined) updateData.directed = updates.directed;
    if (updates.foundation !== undefined) updateData.foundation = updates.foundation;
    if (updates.vibe !== undefined) updateData.vibe = updates.vibe;
    if (updates.character_count !== undefined) updateData.character_count = updates.character_count;
    if (updates.relationship_stage !== undefined) updateData.relationship_stage = updates.relationship_stage;

    // Content fields
    if (updates.why_it_matters !== undefined) updateData.why_it_matters = updates.why_it_matters;
    if (updates.book_recommendation !== undefined) updateData.book_recommendation = updates.book_recommendation;

    // Status fields
    if (updates.content_status !== undefined) updateData.content_status = updates.content_status;
    if (updates.is_sandbox_curated !== undefined) updateData.is_sandbox_curated = updates.is_sandbox_curated;

    // Regenerate combo_key if foundation, vibe, or question text changed
    if (updates.foundation !== undefined || updates.vibe !== undefined ||
        updates.question_text !== undefined || updates.template_if_directed !== undefined) {

      // Fetch current question to get all needed fields
      const { data: currentQuestion, error: fetchError } = await supabase
        .from('questions')
        .select('foundation, vibe, question_text, template_if_directed, directed')
        .eq('id', question_id)
        .single();

      if (fetchError) {
        return NextResponse.json(
          { error: 'Failed to fetch question', details: fetchError.message },
          { status: 500 }
        );
      }

      // Use updated values or fall back to current values
      const foundation = updates.foundation ?? currentQuestion.foundation;
      const vibe = updates.vibe ?? currentQuestion.vibe;
      const directed = updates.directed ?? currentQuestion.directed;
      const template = updates.template_if_directed ?? currentQuestion.template_if_directed;
      const questionText = updates.question_text ?? currentQuestion.question_text;

      // Determine which text to use for combo_key
      const textForComboKey = (directed === 'true' && template) ? template : questionText;

      updateData.combo_key = generateComboKey(foundation, vibe, textForComboKey);
    }

    // Perform update
    const { data, error } = await supabase
      .from('questions')
      .update(updateData)
      .eq('id', question_id)
      .select()
      .single();

    if (error) {
      console.error('[Update Question] Error:', error);
      return NextResponse.json(
        { error: 'Failed to update question', details: error.message },
        { status: 500 }
      );
    }

    console.log(`[Update Question] Successfully updated question ${question_id}`);

    return NextResponse.json({
      success: true,
      question: data
    });

  } catch (error: any) {
    console.error('[Update Question] Error:', error);
    return NextResponse.json(
      { error: 'Internal server error', message: error.message },
      { status: 500 }
    );
  }
}
