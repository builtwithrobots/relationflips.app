// File: app/api/admin/animation-theme/publish/route.ts
// Created: 2025-01-15
// Version: 1.0.0
// RelationFlips™ - Publish Animation Preset API

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// POST - Publish a preset (set as default and published)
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

    const body = await request.json();
    const { presetId } = body;

    if (!presetId) {
      return NextResponse.json({ error: 'Preset ID is required' }, { status: 400 });
    }

    // Start a transaction-like operation
    // 1. Unset current default
    const { error: unsetError } = await supabase
      .from('animation_presets')
      .update({ is_default: false })
      .eq('is_default', true);

    if (unsetError) {
      console.error('Failed to unset current default:', unsetError);
      return NextResponse.json({ error: 'Failed to publish preset' }, { status: 500 });
    }

    // 2. Set new preset as default and published
    const { data: preset, error: setError } = await supabase
      .from('animation_presets')
      .update({
        is_default: true,
        is_published: true,
        published_at: new Date().toISOString(),
      })
      .eq('id', presetId)
      .select()
      .single();

    if (setError) {
      console.error('Failed to set new default:', setError);
      return NextResponse.json({ error: 'Failed to publish preset' }, { status: 500 });
    }

    // 3. Update all components without a preset to use this one
    await supabase
      .from('component_animation_registry')
      .update({ assigned_preset_id: presetId })
      .is('assigned_preset_id', null);

    console.log(`[Animation Theme] Preset "${preset.name}" published by admin: ${userId}`);

    return NextResponse.json({
      success: true,
      preset,
      message: `"${preset.name}" is now the active animation preset`,
    });
  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
