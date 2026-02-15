// File: app/api/admin/questions/batch-update/route.ts
// Created: 2026-02-15
// Version: 1.0.0
// RelationFlips™ - Batch Update Questions API
// PURPOSE: Apply the same field updates to multiple questions at once

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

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
    const { questionIds, updates } = body;

    if (!Array.isArray(questionIds) || questionIds.length === 0) {
      return NextResponse.json(
        { error: 'questionIds array is required and must not be empty' },
        { status: 400 }
      );
    }

    if (!updates || typeof updates !== 'object' || Object.keys(updates).length === 0) {
      return NextResponse.json(
        { error: 'updates object is required and must not be empty' },
        { status: 400 }
      );
    }

    // Build update object with only valid fields
    const updateData: Record<string, any> = {};

    if (updates.foundation !== undefined) updateData.foundation = updates.foundation;
    if (updates.vibe !== undefined) updateData.vibe = updates.vibe;
    if (updates.relationship_stage !== undefined) updateData.relationship_stage = updates.relationship_stage;
    if (updates.content_status !== undefined) updateData.content_status = updates.content_status;
    if (updates.is_sandbox_curated !== undefined) updateData.is_sandbox_curated = updates.is_sandbox_curated;

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json(
        { error: 'No valid fields to update' },
        { status: 400 }
      );
    }

    const needsComboKeyRegen = updates.foundation !== undefined || updates.vibe !== undefined;

    // If we need to regenerate combo_keys, we must update each question individually
    if (needsComboKeyRegen) {
      // Fetch all affected questions
      const { data: currentQuestions, error: fetchError } = await supabase
        .from('questions')
        .select('id, foundation, vibe, question_text, template_if_directed, directed')
        .in('id', questionIds);

      if (fetchError) {
        return NextResponse.json(
          { error: 'Failed to fetch questions', details: fetchError.message },
          { status: 500 }
        );
      }

      let successCount = 0;
      const failures: { id: string; error: string }[] = [];

      for (const question of currentQuestions || []) {
        const foundation = updates.foundation ?? question.foundation;
        const vibe = updates.vibe ?? question.vibe;
        const textForComboKey = (question.directed === 'true' && question.template_if_directed)
          ? question.template_if_directed
          : question.question_text;

        const questionUpdate = {
          ...updateData,
          combo_key: generateComboKey(foundation, vibe, textForComboKey),
        };

        const { error: updateError } = await supabase
          .from('questions')
          .update(questionUpdate)
          .eq('id', question.id);

        if (updateError) {
          failures.push({ id: question.id, error: updateError.message });
        } else {
          successCount++;
        }
      }

      console.log(`[Batch Update] Updated ${successCount}/${questionIds.length} questions (combo_key regen)`);

      return NextResponse.json({
        success: true,
        updated_count: successCount,
        failed_count: failures.length,
        failures: failures.length > 0 ? failures : undefined,
      });
    }

    // Simple batch update — no combo_key regeneration needed
    const { data, error } = await supabase
      .from('questions')
      .update(updateData)
      .in('id', questionIds)
      .select('id');

    if (error) {
      console.error('[Batch Update] Error:', error);
      return NextResponse.json(
        { error: 'Failed to batch update questions', details: error.message },
        { status: 500 }
      );
    }

    const updatedCount = data?.length || 0;
    console.log(`[Batch Update] Successfully updated ${updatedCount} questions`);

    return NextResponse.json({
      success: true,
      updated_count: updatedCount,
      failed_count: 0,
    });

  } catch (error: any) {
    console.error('[Batch Update] Error:', error);
    return NextResponse.json(
      { error: 'Internal server error', message: error.message },
      { status: 500 }
    );
  }
}
