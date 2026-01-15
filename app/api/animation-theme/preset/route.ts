// File: app/api/animation-theme/preset/route.ts
// Created: 2025-01-15
// Version: 1.0.0
// RelationFlips™ - Get Published Animation Preset (Public)

import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// GET - Fetch currently published (default) preset
export async function GET() {
  try {
    const { data: preset, error } = await supabase
      .from('animation_presets')
      .select('*')
      .eq('is_published', true)
      .eq('is_default', true)
      .single();

    if (error && error.code !== 'PGRST116') {
      // PGRST116 = no rows found, which is acceptable
      console.error('Database error:', error);
      return NextResponse.json({ error: 'Failed to fetch preset' }, { status: 500 });
    }

    return NextResponse.json({ preset: preset || null });
  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
