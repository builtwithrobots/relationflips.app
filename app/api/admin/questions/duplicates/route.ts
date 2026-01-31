// File: app/api/admin/questions/duplicates/route.ts
// Created: 2026-01-31
// Version: 1.0.0
// RelationFlips™ - Duplicate Detection API
// PURPOSE: Scan for duplicate questions using combo_key and exact text matching

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

interface DuplicateSet {
  strategy: 'combo_key' | 'exact_text';
  key: string;
  questions: Array<{
    id: string;
    question_text: string;
    foundation: string;
    vibe: string;
    combo_key: string | null;
    created_at: string;
  }>;
}

export async function GET(request: NextRequest) {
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

    console.log('[Duplicates] Starting duplicate scan...');

    // Fetch all questions
    const { data: questions, error } = await supabase
      .from('questions')
      .select('id, question_text, foundation, vibe, combo_key, created_at')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('[Duplicates] Fetch error:', error);
      return NextResponse.json(
        { error: 'Failed to fetch questions', details: error.message },
        { status: 500 }
      );
    }

    const duplicateSets: DuplicateSet[] = [];

    // ============================================================================
    // STRATEGY 1: combo_key matching
    // ============================================================================

    const comboKeyGroups = new Map<string, typeof questions>();

    questions?.forEach(q => {
      if (q.combo_key) {
        if (!comboKeyGroups.has(q.combo_key)) {
          comboKeyGroups.set(q.combo_key, []);
        }
        comboKeyGroups.get(q.combo_key)!.push(q);
      }
    });

    // Add groups with 2+ questions as duplicates
    comboKeyGroups.forEach((group, key) => {
      if (group.length > 1) {
        duplicateSets.push({
          strategy: 'combo_key',
          key,
          questions: group
        });
      }
    });

    // ============================================================================
    // STRATEGY 2: exact_text matching
    // ============================================================================

    const textGroups = new Map<string, typeof questions>();

    questions?.forEach(q => {
      const normalizedText = q.question_text.toLowerCase().trim();
      if (!textGroups.has(normalizedText)) {
        textGroups.set(normalizedText, []);
      }
      textGroups.get(normalizedText)!.push(q);
    });

    // Add groups with 2+ questions as duplicates (only if not already caught by combo_key)
    textGroups.forEach((group, text) => {
      if (group.length > 1) {
        // Check if this group is already in duplicateSets via combo_key
        const alreadyCaught = duplicateSets.some(set =>
          set.questions.some(q => group.some(gq => gq.id === q.id))
        );

        if (!alreadyCaught) {
          duplicateSets.push({
            strategy: 'exact_text',
            key: text.substring(0, 50), // Truncate for display
            questions: group
          });
        }
      }
    });

    console.log(`[Duplicates] Found ${duplicateSets.length} duplicate sets`);

    return NextResponse.json({
      success: true,
      duplicates: duplicateSets,
      total_questions_scanned: questions?.length || 0,
      duplicate_sets_found: duplicateSets.length
    });

  } catch (error: any) {
    console.error('[Duplicates] Error:', error);
    return NextResponse.json(
      { error: 'Internal server error', message: error.message },
      { status: 500 }
    );
  }
}
