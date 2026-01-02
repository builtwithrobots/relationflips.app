// File: app/api/admin/book-research/sessions/list/route.ts
// Created: 2026-01-02
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - List Book Research Sessions
// CHANGES v1.0.0: Initial creation - retrieve user's session history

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
    const activeOnly = searchParams.get('active_only') === 'true';
    const limit = parseInt(searchParams.get('limit') || '10');

    let query = supabase
      .from('book_research_sessions')
      .select('*')
      .eq('admin_user_id', userId)
      .order('last_message_at', { ascending: false })
      .limit(limit);

    if (activeOnly) {
      query = query.eq('is_active', true);
    }

    const { data, error } = await query;

    if (error) {
      console.error('[List Sessions] Error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Get context summary from recent sessions for token optimization
    const recentContext = data?.slice(0, 3).map(session => ({
      foundations: session.metadata?.foundations_researched || [],
      vibes: session.metadata?.vibes_targeted || [],
      booksAdded: (session.metadata?.books_added_asins || []).length,
      messageCount: session.metadata?.message_count || 0
    })) || [];

    return NextResponse.json({ 
      sessions: data,
      recentContext 
    });

  } catch (error: any) {
    console.error('[List Sessions] Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
