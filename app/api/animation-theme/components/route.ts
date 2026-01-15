// File: app/api/animation-theme/components/route.ts
// Created: 2025-01-15
// Version: 1.0.0
// RelationFlips™ - Get Component Animation Registry (Public)

import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// GET - Fetch all registered components
export async function GET() {
  try {
    const { data: components, error } = await supabase
      .from('component_animation_registry')
      .select('*')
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
