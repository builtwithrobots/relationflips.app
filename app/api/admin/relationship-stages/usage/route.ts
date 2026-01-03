// File: app/api/admin/relationship-stages/usage/route.ts
// Created: 2026-01-03
// Version: 1.0.3
// Last Version: 1.0.2
// RelationFlips™ - Relationship Stage Usage Tracking API
// CHANGES v1.0.3: Use sessionClaims.user_role instead of currentUser() to avoid external API call

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';

// GET - Check usage of a specific relationship stage
export async function GET(request: NextRequest) {
  try {
    // ============================================================================
    // 1. AUTHENTICATION
    // ============================================================================
    
    const { userId, sessionClaims } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (sessionClaims?.user_role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden - Admin access required' }, { status: 403 });
    }

    // ============================================================================
    // 2. CHECK USAGE
    // ============================================================================
    
    const supabase = await createServerSupabaseClient();
    const { searchParams } = new URL(request.url);
    const stageId = searchParams.get('stage_id');

    if (!stageId) {
      return NextResponse.json(
        { error: 'stage_id is required' },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .rpc('check_relationship_stage_usage', { stage_id: stageId });

    if (error) throw error;

    return NextResponse.json({ 
      usage: data && data[0] ? data[0] : {
        in_questions: 0,
        in_books: 0,
        total_usage: 0,
        can_delete: true
      }
    });
  } catch (error) {
    console.error('Failed to check relationship stage usage:', error);
    return NextResponse.json(
      { error: 'Failed to check usage' },
      { status: 500 }
    );
  }
}
