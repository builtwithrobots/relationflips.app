// File: app/api/admin/book-research/sessions/update/route.ts
// Created: 2026-01-02
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Update Book Research Session
// CHANGES v1.0.0: Initial creation - append messages and update metadata

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

interface UpdateSessionRequest {
  sessionId: string;
  messages?: any[];
  metadata?: {
    foundations_researched?: string[];
    vibes_targeted?: string[];
    books_found?: any[];
    books_added_asins?: string[];
    message_count?: number;
    total_tokens_used?: number;
  };
  isActive?: boolean;
  sessionName?: string;
}

export async function PUT(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body: UpdateSessionRequest = await request.json();

    if (!body.sessionId) {
      return NextResponse.json({ error: 'Session ID required' }, { status: 400 });
    }

    // Verify ownership
    const { data: existing } = await supabase
      .from('book_research_sessions')
      .select('admin_user_id')
      .eq('id', body.sessionId)
      .single();

    if (!existing || existing.admin_user_id !== userId) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 });
    }

    const updates: any = {};
    
    if (body.messages !== undefined) updates.messages = body.messages;
    if (body.metadata !== undefined) updates.metadata = body.metadata;
    if (body.isActive !== undefined) updates.is_active = body.isActive;
    if (body.sessionName !== undefined) updates.session_name = body.sessionName;

    const { data, error } = await supabase
      .from('book_research_sessions')
      .update(updates)
      .eq('id', body.sessionId)
      .select()
      .single();

    if (error) {
      console.error('[Update Session] Error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ session: data });

  } catch (error: any) {
    console.error('[Update Session] Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
