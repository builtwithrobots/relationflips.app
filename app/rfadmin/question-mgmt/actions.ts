// File: app/rfadmin/question-mgmt/actions.ts
// Created: 2024-12-23
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Server Actions for Question Management

'use server';

import { createServerSupabaseClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

interface Question {
  id: string;
  question_text: string;
  foundation: string;
  vibe: string;
  directed: string | null;
  character_count: number;
  combo_key: string | null;
  life_stage: string | null;
  question_type: string;
  created_at: string;
  template_if_directed: string | null;
}

/**
 * Fetch all questions from database
 * Server action for Browse tab data loading
 */
export async function getQuestions(): Promise<Question[]> {
  try {
    const supabase = await createServerSupabaseClient();

    const { data, error } = await supabase
      .from('questions')
      .select(`
        id,
        question_text,
        foundation,
        vibe,
        directed,
        character_count,
        combo_key,
        life_stage,
        question_type,
        created_at,
        template_if_directed
      `)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('❌ Failed to fetch questions:', error);
      throw new Error(`Database query failed: ${error.message}`);
    }

    console.log(`✅ Fetched ${data.length} questions from database`);
    return data as Question[];
  } catch (error) {
    console.error('❌ Server action error:', error);
    throw error;
  }
}

/**
 * Update a single question
 * Server action for question editing
 */
export async function updateQuestion(
  questionId: string,
  updates: Partial<Question>
): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createServerSupabaseClient();

    const { error } = await supabase
      .from('questions')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', questionId);

    if (error) {
      console.error('❌ Failed to update question:', error);
      return { success: false, error: error.message };
    }

    console.log(`✅ Updated question ${questionId}`);
    revalidatePath('/rfadmin/question-mgmt');
    return { success: true };
  } catch (error) {
    console.error('❌ Server action error:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
}

/**
 * Delete a single question
 * Server action for question deletion
 */
export async function deleteQuestion(
  questionId: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createServerSupabaseClient();

    const { error } = await supabase
      .from('questions')
      .delete()
      .eq('id', questionId);

    if (error) {
      console.error('❌ Failed to delete question:', error);
      return { success: false, error: error.message };
    }

    console.log(`✅ Deleted question ${questionId}`);
    revalidatePath('/rfadmin/question-mgmt');
    return { success: true };
  } catch (error) {
    console.error('❌ Server action error:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
}

/**
 * Delete multiple questions
 * Server action for bulk deletion
 */
export async function deleteQuestions(
  questionIds: string[]
): Promise<{ success: boolean; error?: string; deletedCount?: number }> {
  try {
    const supabase = await createServerSupabaseClient();

    const { error, count } = await supabase
      .from('questions')
      .delete({ count: 'exact' })
      .in('id', questionIds);

    if (error) {
      console.error('❌ Failed to bulk delete questions:', error);
      return { success: false, error: error.message };
    }

    console.log(`✅ Deleted ${count} questions`);
    revalidatePath('/rfadmin/question-mgmt');
    return { success: true, deletedCount: count || 0 };
  } catch (error) {
    console.error('❌ Server action error:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
}

/**
 * Get question statistics
 * Server action for stats header
 */
export async function getQuestionStats(): Promise<{
  totalCount: number;
  missingComboKeyCount: number;
  foundationDistribution: Record<string, number>;
  vibeDistribution: Record<string, number>;
}> {
  try {
    const supabase = await createServerSupabaseClient();

    // Total count
    const { count: totalCount } = await supabase
      .from('questions')
      .select('*', { count: 'exact', head: true });

    // Missing combo_key count
    const { count: missingComboKeyCount } = await supabase
      .from('questions')
      .select('*', { count: 'exact', head: true })
      .is('combo_key', null);

    // Foundation distribution
    const { data: foundationData } = await supabase
      .from('questions')
      .select('foundation');

    const foundationDistribution: Record<string, number> = {};
    foundationData?.forEach(q => {
      foundationDistribution[q.foundation] = (foundationDistribution[q.foundation] || 0) + 1;
    });

    // Vibe distribution
    const { data: vibeData } = await supabase
      .from('questions')
      .select('vibe');

    const vibeDistribution: Record<string, number> = {};
    vibeData?.forEach(q => {
      vibeDistribution[q.vibe] = (vibeDistribution[q.vibe] || 0) + 1;
    });

    return {
      totalCount: totalCount || 0,
      missingComboKeyCount: missingComboKeyCount || 0,
      foundationDistribution,
      vibeDistribution
    };
  } catch (error) {
    console.error('❌ Failed to fetch stats:', error);
    return {
      totalCount: 0,
      missingComboKeyCount: 0,
      foundationDistribution: {},
      vibeDistribution: {}
    };
  }
}
