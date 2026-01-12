// File: app/api/admin/tags/list/route.ts
// Created: 2026-01-02
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - List Micro-Journey Tags API
// CHANGES v1.1.0: Returns foundation-specific + universal tags

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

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
    const foundation = searchParams.get('foundation');

    let query = supabase
      .from('micro_journey_tags')
      .select('*')
      .order('tag_name', { ascending: true });

    if (foundation) {
      // Return foundation-specific tags + universal tags
      query = query.or(`foundation.eq.${foundation},is_universal.eq.true`);
    }

    const { data, error } = await query;

    if (error) {
      console.error('[List Tags] Database error:', error);
      return NextResponse.json({ error: 'Failed to fetch tags' }, { status: 500 });
    }

    return NextResponse.json({ tags: data || [] }, { status: 200 });

  } catch (error: any) {
    console.error('[List Tags] Error:', error);
    return NextResponse.json({ 
      error: 'Internal server error',
      message: error.message 
    }, { status: 500 });
  }
}
