// File: app/api/admin/relationship-stages/usage/route.ts
// Created: 2026-01-03
// Version: 1.0.5
// Last Version: 1.0.4
// RelationFlips™ - Relationship Stage Usage Tracking API
// CHANGES v1.0.5: Use direct Supabase client with SERVICE_ROLE_KEY (matches working admin routes pattern)

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// GET - Check usage of a specific relationship stage
export async function GET(request: NextRequest) {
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
      return NextResponse.json({ error: 'Forbidden - Admin access required' }, { status: 403 });
    }

    // ============================================================================
    // 2. CHECK USAGE
    // ============================================================================
    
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
