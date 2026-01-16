// File: app/api/admin/animation-theme/presets/route.ts
// Created: 2025-01-15
// Version: 1.0.0
// RelationFlips™ - Admin Animation Presets CRUD API

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// Helper to check admin status
async function checkAdmin() {
  const { userId } = await auth();
  if (!userId) return { error: 'Unauthorized', status: 401 };

  const user = await currentUser();
  if (user?.publicMetadata?.role !== 'admin') {
    return { error: 'Forbidden', status: 403 };
  }

  return { userId, user };
}

// GET - Fetch all presets
export async function GET() {
  try {
    const adminCheck = await checkAdmin();
    if ('error' in adminCheck) {
      return NextResponse.json({ error: adminCheck.error }, { status: adminCheck.status });
    }

    const { data: presets, error } = await supabase
      .from('animation_presets')
      .select('*')
      .order('is_default', { ascending: false })
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json({ error: 'Failed to fetch presets' }, { status: 500 });
    }

    return NextResponse.json({ presets: presets || [] });
  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST - Create new preset
export async function POST(request: NextRequest) {
  try {
    const adminCheck = await checkAdmin();
    if ('error' in adminCheck) {
      return NextResponse.json({ error: adminCheck.error }, { status: adminCheck.status });
    }

    const body = await request.json();
    const {
      name,
      description,
      flip_duration,
      entry_duration,
      entry_distance,
      exit_duration,
      exit_distance,
      rest_duration,
      stagger_delay,
      pile_max_visible,
      pile_spacing,
      pile_y_offset,
      pile_max_skew,
      pile_max_rotation,
      easing_curve,
    } = body;

    if (!name) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 });
    }

    const { data: preset, error } = await supabase
      .from('animation_presets')
      .insert({
        name,
        description: description || null,
        flip_duration: flip_duration ?? 0.6,
        entry_duration: entry_duration ?? 0.5,
        entry_distance: entry_distance ?? 100,
        exit_duration: exit_duration ?? 0.4,
        exit_distance: exit_distance ?? -150,
        rest_duration: rest_duration ?? 1.5,
        stagger_delay: stagger_delay ?? 0.03,
        pile_max_visible: pile_max_visible ?? 5,
        pile_spacing: pile_spacing ?? 3,
        pile_y_offset: pile_y_offset ?? 2,
        pile_max_skew: pile_max_skew ?? 2.5,
        pile_max_rotation: pile_max_rotation ?? 2.0,
        easing_curve: easing_curve ?? [0.16, 1, 0.3, 1],
        is_default: false,
        is_published: false,
        created_by: adminCheck.userId,
      })
      .select()
      .single();

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json({ error: 'Failed to create preset' }, { status: 500 });
    }

    console.log(`[Animation Theme] Preset "${name}" created by admin: ${adminCheck.userId}`);
    return NextResponse.json({ preset }, { status: 201 });
  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// PUT - Update existing preset
export async function PUT(request: NextRequest) {
  try {
    const adminCheck = await checkAdmin();
    if ('error' in adminCheck) {
      return NextResponse.json({ error: adminCheck.error }, { status: adminCheck.status });
    }

    const body = await request.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json({ error: 'Preset ID is required' }, { status: 400 });
    }

    // Remove fields that shouldn't be updated directly
    delete updates.is_default;
    delete updates.is_published;
    delete updates.published_at;
    delete updates.created_at;
    delete updates.created_by;

    const { data: preset, error } = await supabase
      .from('animation_presets')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json({ error: 'Failed to update preset' }, { status: 500 });
    }

    console.log(`[Animation Theme] Preset "${preset.name}" updated by admin: ${adminCheck.userId}`);
    return NextResponse.json({ preset });
  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// DELETE - Delete a preset
export async function DELETE(request: NextRequest) {
  try {
    const adminCheck = await checkAdmin();
    if ('error' in adminCheck) {
      return NextResponse.json({ error: adminCheck.error }, { status: adminCheck.status });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Preset ID is required' }, { status: 400 });
    }

    // Check if this is the default preset
    const { data: preset } = await supabase
      .from('animation_presets')
      .select('is_default, name')
      .eq('id', id)
      .single();

    if (preset?.is_default) {
      return NextResponse.json(
        { error: 'Cannot delete the default preset' },
        { status: 400 }
      );
    }

    // First, unassign any components using this preset
    await supabase
      .from('component_animation_registry')
      .update({ assigned_preset_id: null })
      .eq('assigned_preset_id', id);

    // Then delete the preset
    const { error } = await supabase
      .from('animation_presets')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json({ error: 'Failed to delete preset' }, { status: 500 });
    }

    console.log(`[Animation Theme] Preset "${preset?.name}" deleted by admin: ${adminCheck.userId}`);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
