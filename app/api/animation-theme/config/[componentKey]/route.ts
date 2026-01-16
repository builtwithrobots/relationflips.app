// File: app/api/animation-theme/config/[componentKey]/route.ts
// Created: 2025-01-16
// Version: 1.0.0
// RelationFlips™ - Get Component Animation Config (Public)
// Returns a component's settings merged with its assigned preset

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// GET - Fetch component config with preset by component key
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ componentKey: string }> }
) {
  try {
    const { componentKey } = await params;

    // Fetch component registration with its assigned preset
    const { data: component, error: componentError } = await supabase
      .from('component_animation_registry')
      .select(`
        id,
        component_key,
        display_name,
        category,
        scale_factor,
        is_enabled,
        assigned_preset_id
      `)
      .eq('component_key', componentKey)
      .single();

    if (componentError) {
      if (componentError.code === 'PGRST116') {
        // Component not found - return default preset
        const { data: defaultPreset } = await supabase
          .from('animation_presets')
          .select('*')
          .eq('is_default', true)
          .single();

        return NextResponse.json({
          component: null,
          preset: defaultPreset || null,
          config: defaultPreset ? buildConfig(defaultPreset, 1.0) : null
        });
      }
      console.error('Database error:', componentError);
      return NextResponse.json({ error: 'Failed to fetch component' }, { status: 500 });
    }

    // If component is disabled, return null config
    if (!component.is_enabled) {
      return NextResponse.json({
        component,
        preset: null,
        config: null,
        disabled: true
      });
    }

    // Fetch the assigned preset, or default if none assigned
    let preset = null;
    if (component.assigned_preset_id) {
      const { data } = await supabase
        .from('animation_presets')
        .select('*')
        .eq('id', component.assigned_preset_id)
        .single();
      preset = data;
    }

    // Fall back to default preset if no specific preset assigned
    if (!preset) {
      const { data: defaultPreset } = await supabase
        .from('animation_presets')
        .select('*')
        .eq('is_default', true)
        .single();
      preset = defaultPreset;
    }

    // Build the final config with scale factor applied
    const config = preset ? buildConfig(preset, component.scale_factor) : null;

    return NextResponse.json({
      component,
      preset,
      config
    });
  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// Build animation config from preset with scale factor applied
function buildConfig(preset: any, scaleFactor: number = 1.0) {
  return {
    flip: {
      duration: Number(preset.flip_duration) * scaleFactor
    },
    entry: {
      duration: Number(preset.entry_duration) * scaleFactor,
      distance: preset.entry_distance
    },
    exit: {
      duration: Number(preset.exit_duration) * scaleFactor,
      distance: preset.exit_distance
    },
    rest: Number(preset.rest_duration) * scaleFactor * 1000, // Convert to ms
    pile: {
      maxVisible: preset.pile_max_visible,
      spacing: preset.pile_spacing,
      yOffset: preset.pile_y_offset,
      stagger: Number(preset.stagger_delay) * scaleFactor,
      maxSkew: Number(preset.pile_max_skew) || 2.5,
      maxRotation: Number(preset.pile_max_rotation) || 2.0
    },
    easingCurve: preset.easing_curve
  };
}
