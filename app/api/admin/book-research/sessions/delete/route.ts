// File: app/api/admin/book-research/sessions/delete/route.ts
// Created: 2026-01-02
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Delete Book Research Session
// CHANGES v1.0.0: Initial creation - remove session history

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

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
    const sessionId = searchParams.get('id');

    if (!sessionId) {
      return NextResponse.json({ error: 'Session ID required' }, { status: 400 });
    }

    // Verify ownership before deletion
    const { data: existing } = await supabase
      .from('book_research_sessions')
      .select('admin_user_id')
      .eq('id', sessionId)
      .single();

    if (!existing || existing.admin_user_id !== userId) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 });
    }

    const { error } = await supabase
      .from('book_research_sessions')
      .delete()
      .eq('id', sessionId);

    if (error) {
      console.error('[Delete Session] Error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });

  } catch (error: any) {
    console.error('[Delete Session] Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
