// File: app/api/admin/animation-theme/components/route.ts
// Created: 2025-01-15
// Version: 1.0.0
// RelationFlips™ - Admin Component Animation Registry API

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

// GET - Fetch all components with their preset info
export async function GET() {
  try {
    const adminCheck = await checkAdmin();
    if ('error' in adminCheck) {
      return NextResponse.json({ error: adminCheck.error }, { status: adminCheck.status });
    }

    const { data: components, error } = await supabase
      .from('component_animation_registry')
      .select(`
        *,
        preset:animation_presets(id, name, is_default)
      `)
      .order('category')
      .order('display_name');

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json({ error: 'Failed to fetch components' }, { status: 500 });
    }

    return NextResponse.json({ components: components || [] });
  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// PUT - Update component settings (enable/disable, scale factor, preset assignment)
export async function PUT(request: NextRequest) {
  try {
    const adminCheck = await checkAdmin();
    if ('error' in adminCheck) {
      return NextResponse.json({ error: adminCheck.error }, { status: adminCheck.status });
    }

    const body = await request.json();
    const { id, is_enabled, scale_factor, assigned_preset_id, category } = body;

    if (!id) {
      return NextResponse.json({ error: 'Component ID is required' }, { status: 400 });
    }

    const updates: Record<string, any> = {};

    if (typeof is_enabled === 'boolean') {
      updates.is_enabled = is_enabled;
    }

    if (typeof scale_factor === 'number') {
      updates.scale_factor = Math.max(0.1, Math.min(3.0, scale_factor)); // Clamp between 0.1 and 3.0
    }

    if (assigned_preset_id !== undefined) {
      updates.assigned_preset_id = assigned_preset_id || null;
    }

    if (category) {
      updates.category = category;
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: 'No updates provided' }, { status: 400 });
    }

    const { data: component, error } = await supabase
      .from('component_animation_registry')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json({ error: 'Failed to update component' }, { status: 500 });
    }

    console.log(
      `[Animation Theme] Component "${component.display_name}" updated by admin: ${adminCheck.userId}`
    );
    return NextResponse.json({ component });
  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST - Create new component OR bulk update category preset assignment
export async function POST(request: NextRequest) {
  try {
    const adminCheck = await checkAdmin();
    if ('error' in adminCheck) {
      return NextResponse.json({ error: adminCheck.error }, { status: adminCheck.status });
    }

    const body = await request.json();

    // Check if this is a "create component" request
    if (body.action === 'create') {
      const { component_key, display_name, category, scale_factor } = body;

      if (!component_key || !display_name) {
        return NextResponse.json(
          { error: 'component_key and display_name are required' },
          { status: 400 }
        );
      }

      // Validate component_key format (kebab-case)
      if (!/^[a-z][a-z0-9-]*$/.test(component_key)) {
        return NextResponse.json(
          { error: 'component_key must be kebab-case (lowercase letters, numbers, hyphens)' },
          { status: 400 }
        );
      }

      // Check for duplicate
      const { data: existing } = await supabase
        .from('component_animation_registry')
        .select('id')
        .eq('component_key', component_key)
        .single();

      if (existing) {
        return NextResponse.json(
          { error: 'A component with this key already exists' },
          { status: 409 }
        );
      }

      // Get default preset to assign
      const { data: defaultPreset } = await supabase
        .from('animation_presets')
        .select('id')
        .eq('is_default', true)
        .single();

      // Create component
      const { data: component, error } = await supabase
        .from('component_animation_registry')
        .insert({
          component_key,
          display_name,
          category: category || 'uncategorized',
          scale_factor: scale_factor ?? 1.0,
          is_enabled: true,
          assigned_preset_id: defaultPreset?.id || null,
        })
        .select(`
          *,
          preset:animation_presets(id, name, is_default)
        `)
        .single();

      if (error) {
        console.error('Database error:', error);
        return NextResponse.json({ error: 'Failed to create component' }, { status: 500 });
      }

      console.log(
        `[Animation Theme] Component "${display_name}" created by admin: ${adminCheck.userId}`
      );
      return NextResponse.json({ component }, { status: 201 });
    }

    // Otherwise, handle bulk category update (existing behavior)
    const { category, preset_id } = body;

    if (!category) {
      return NextResponse.json({ error: 'Category is required' }, { status: 400 });
    }

    const { data, error } = await supabase
      .from('component_animation_registry')
      .update({ assigned_preset_id: preset_id || null })
      .eq('category', category)
      .select();

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json({ error: 'Failed to update category' }, { status: 500 });
    }

    console.log(
      `[Animation Theme] Category "${category}" updated to preset ${preset_id || 'none'} by admin: ${adminCheck.userId}`
    );
    return NextResponse.json({
      success: true,
      updated: data?.length || 0,
    });
  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// DELETE - Delete a component
export async function DELETE(request: NextRequest) {
  try {
    const adminCheck = await checkAdmin();
    if ('error' in adminCheck) {
      return NextResponse.json({ error: adminCheck.error }, { status: adminCheck.status });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Component ID is required' }, { status: 400 });
    }

    // Get component info for logging
    const { data: component } = await supabase
      .from('component_animation_registry')
      .select('display_name, component_key')
      .eq('id', id)
      .single();

    if (!component) {
      return NextResponse.json({ error: 'Component not found' }, { status: 404 });
    }

    // Delete the component
    const { error } = await supabase
      .from('component_animation_registry')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json({ error: 'Failed to delete component' }, { status: 500 });
    }

    console.log(
      `[Animation Theme] Component "${component.display_name}" (${component.component_key}) deleted by admin: ${adminCheck.userId}`
    );
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
