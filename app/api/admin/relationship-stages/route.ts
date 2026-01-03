// File: app/api/admin/relationship-stages/route.ts
// Created: 2026-01-03
// Version: 1.0.2
// Last Version: 1.0.1
// RelationFlips™ - Relationship Stages CRUD API
// CHANGES v1.0.2: Added Clerk admin authentication to all handlers (GET, POST, PUT, DELETE)

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';

// GET - List all relationship stages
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
    // 2. FETCH RELATIONSHIP STAGES
    // ============================================================================
    
    const supabase = await createServerSupabaseClient();
    const { searchParams } = new URL(request.url);
    const includeInactive = searchParams.get('include_inactive') === 'true';

    let query = supabase
      .from('relationship_stages')
      .select('*')
      .order('sort_order');

    if (!includeInactive) {
      query = query.eq('is_active', true);
    }

    const { data, error } = await query;

    if (error) throw error;

    return NextResponse.json({ stages: data || [] });
  } catch (error) {
    console.error('Failed to fetch relationship stages:', error);
    return NextResponse.json(
      { error: 'Failed to fetch relationship stages' },
      { status: 500 }
    );
  }
}

// POST - Create new relationship stage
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
      return NextResponse.json({ error: 'Forbidden - Admin access required' }, { status: 403 });
    }

    // ============================================================================
    // 2. CREATE RELATIONSHIP STAGE
    // ============================================================================
    
    const supabase = await createServerSupabaseClient();
    const body = await request.json();

    const { data, error } = await supabase
      .from('relationship_stages')
      .insert([{
        id: body.id,
        display_name: body.display_name,
        description: body.description,
        sort_order: body.sort_order,
        icon: body.icon,
        color: body.color,
        is_active: body.is_active
      }])
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ stage: data });
  } catch (error: any) {
    console.error('Failed to create relationship stage:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create relationship stage' },
      { status: 500 }
    );
  }
}

// PUT - Update existing relationship stage
export async function PUT(request: NextRequest) {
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
    // 2. UPDATE RELATIONSHIP STAGE
    // ============================================================================
    
    const supabase = await createServerSupabaseClient();
    const body = await request.json();

    const { data, error } = await supabase
      .from('relationship_stages')
      .update({
        display_name: body.display_name,
        description: body.description,
        sort_order: body.sort_order,
        icon: body.icon,
        color: body.color,
        is_active: body.is_active,
        updated_at: new Date().toISOString()
      })
      .eq('id', body.id)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ stage: data });
  } catch (error: any) {
    console.error('Failed to update relationship stage:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to update relationship stage' },
      { status: 500 }
    );
  }
}

// DELETE - Remove relationship stage (only if not in use)
export async function DELETE(request: NextRequest) {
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
    // 2. DELETE RELATIONSHIP STAGE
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

    // Check usage before deletion
    const { data: usageData } = await supabase
      .rpc('check_relationship_stage_usage', { stage_id: stageId });

    if (usageData && usageData[0] && !usageData[0].can_delete) {
      return NextResponse.json(
        { error: 'Cannot delete stage - it is currently in use' },
        { status: 400 }
      );
    }

    const { error } = await supabase
      .from('relationship_stages')
      .delete()
      .eq('id', stageId);

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Failed to delete relationship stage:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to delete relationship stage' },
      { status: 500 }
    );
  }
}
