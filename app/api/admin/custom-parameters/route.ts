// File: app/api/admin/custom-parameters/route.ts
// Created: 2024-12-26
// Version: 1.0.0
// RelationFlips™ - Custom Parameters API
// PURPOSE: Save and retrieve user-created custom foundations, life stages, and audiences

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

interface CreateCustomParameterRequest {
  parameter_type: 'foundation' | 'life_stage' | 'target_audience';
  value: string;
  description?: string;
}

// ============================================================================
// GET - Fetch custom parameters
// ============================================================================

export async function GET(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const parameterType = searchParams.get('parameter_type');
    const status = searchParams.get('status') || 'approved'; // Default to approved only

    let query = supabase
      .from('custom_parameters')
      .select('*')
      .order('times_used', { ascending: false });

    // Filter by parameter type if specified
    if (parameterType) {
      query = query.eq('parameter_type', parameterType);
    }

    // Filter by status
    if (status !== 'all') {
      query = query.eq('status', status);
    }

    const { data: parameters, error } = await query;

    if (error) {
      console.error('Error fetching custom parameters:', error);
      return NextResponse.json(
        { error: 'Failed to fetch custom parameters' },
        { status: 500 }
      );
    }

    return NextResponse.json({ parameters: parameters || [] });

  } catch (error) {
    console.error('GET custom parameters error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// ============================================================================
// POST - Create new custom parameter
// ============================================================================

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const {
      parameter_type,
      value,
      description
    }: CreateCustomParameterRequest = await request.json();

    // Validate required fields
    if (!parameter_type || !value) {
      return NextResponse.json(
        { error: 'Missing required fields: parameter_type, value' },
        { status: 400 }
      );
    }

    // Validate parameter_type
    if (!['foundation', 'life_stage', 'target_audience'].includes(parameter_type)) {
      return NextResponse.json(
        { error: 'Invalid parameter_type. Must be foundation, life_stage, or target_audience' },
        { status: 400 }
      );
    }

    // Validate value length
    if (value.length < 2 || value.length > 50) {
      return NextResponse.json(
        { error: 'Value must be between 2 and 50 characters' },
        { status: 400 }
      );
    }

    // Validate description length if provided
    if (description && description.length > 500) {
      return NextResponse.json(
        { error: 'Description must be 500 characters or less' },
        { status: 400 }
      );
    }

    console.log(`[Custom Parameters] Creating: ${parameter_type} = "${value}"`);

    // Check if this parameter already exists
    const { data: existing } = await supabase
      .from('custom_parameters')
      .select('id, times_used')
      .eq('parameter_type', parameter_type)
      .eq('value', value)
      .single();

    if (existing) {
      // Parameter exists - increment usage count
      console.log(`[Custom Parameters] Already exists, incrementing usage count`);
      
      const { data: updated, error: updateError } = await supabase
        .from('custom_parameters')
        .update({
          times_used: existing.times_used + 1,
          updated_at: new Date().toISOString()
        })
        .eq('id', existing.id)
        .select()
        .single();

      if (updateError) {
        console.error('[Custom Parameters] Update error:', updateError);
        return NextResponse.json(
          { error: 'Failed to update parameter usage' },
          { status: 500 }
        );
      }

      return NextResponse.json({ 
        parameter: updated,
        message: 'Parameter already exists, usage count incremented'
      });
    }

    // Create new parameter
    const { data: newParameter, error } = await supabase
      .from('custom_parameters')
      .insert({
        parameter_type,
        value,
        description: description || null,
        created_by: userId,
        status: 'approved', // Auto-approve for admin users
        times_used: 1
      })
      .select()
      .single();

    if (error) {
      console.error('[Custom Parameters] Insert error:', error);
      return NextResponse.json(
        { error: 'Failed to create custom parameter' },
        { status: 500 }
      );
    }

    console.log(`[Custom Parameters] Created successfully: ${newParameter.id}`);

    return NextResponse.json({ 
      parameter: newParameter,
      message: 'Custom parameter created successfully'
    }, { status: 201 });

  } catch (error: any) {
    console.error('[Custom Parameters] POST error:', error);
    return NextResponse.json(
      { error: 'Internal server error', message: error.message },
      { status: 500 }
    );
  }
}

// ============================================================================
// PUT - Update custom parameter (for admin approval workflow)
// ============================================================================

export async function PUT(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { id, status, avg_quality_score } = await request.json();

    if (!id) {
      return NextResponse.json(
        { error: 'Missing required field: id' },
        { status: 400 }
      );
    }

    const updates: any = { updated_at: new Date().toISOString() };
    if (status) updates.status = status;
    if (avg_quality_score !== undefined) updates.avg_quality_score = avg_quality_score;

    const { data: updated, error } = await supabase
      .from('custom_parameters')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('[Custom Parameters] Update error:', error);
      return NextResponse.json(
        { error: 'Failed to update custom parameter' },
        { status: 500 }
      );
    }

    return NextResponse.json({ parameter: updated });

  } catch (error) {
    console.error('[Custom Parameters] PUT error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// ============================================================================
// DELETE - Remove custom parameter
// ============================================================================

export async function DELETE(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Missing required parameter: id' },
        { status: 400 }
      );
    }

    const { error } = await supabase
      .from('custom_parameters')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('[Custom Parameters] Delete error:', error);
      return NextResponse.json(
        { error: 'Failed to delete custom parameter' },
        { status: 500 }
      );
    }

    return NextResponse.json({ 
      success: true,
      message: 'Custom parameter deleted successfully'
    });

  } catch (error) {
    console.error('[Custom Parameters] DELETE error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
