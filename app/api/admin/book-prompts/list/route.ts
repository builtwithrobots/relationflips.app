// File: app/api/admin/book-prompts/list/route.ts
// Created: 2026-01-01
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - List Book Prompt Templates API
// CHANGES: Initial creation

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET(request: NextRequest) {
  try {
    // Admin auth check
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Parse query params
    const { searchParams } = new URL(request.url);
    const foundation = searchParams.get('foundation');
    const vibeLevel = searchParams.get('vibe_level');
    const isPublic = searchParams.get('is_public');

    // Build query
    let query = supabase
      .from('book_prompt_templates')
      .select('*')
      .order('created_at', { ascending: false });

    // Apply filters
    if (foundation) {
      query = query.eq('foundation', foundation);
    }

    if (vibeLevel) {
      query = query.eq('vibe_level', vibeLevel);
    }

    if (isPublic !== null) {
      query = query.eq('is_public', isPublic === 'true');
    }

    const { data: templates, error } = await query;

    if (error) {
      console.error('Error fetching book prompt templates:', error);
      return NextResponse.json(
        { error: 'Failed to fetch templates' },
        { status: 500 }
      );
    }

    return NextResponse.json({ templates: templates || [] });

  } catch (error) {
    console.error('GET book prompts error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
