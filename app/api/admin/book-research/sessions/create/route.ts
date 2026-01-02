// File: app/api/admin/book-research/sessions/create/route.ts
// Created: 2026-01-02
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Create Book Research Session
// CHANGES v1.0.0: Initial creation - session persistence for token optimization

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

interface CreateSessionRequest {
  sessionName?: string;
  initialMessage?: {
    role: 'user' | 'assistant';
    content: string;
  };
}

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

    const body: CreateSessionRequest = await request.json();

    const initialMessages = body.initialMessage ? [body.initialMessage] : [];

    const { data, error } = await supabase
      .from('book_research_sessions')
      .insert({
        admin_user_id: userId,
        session_name: body.sessionName || `Research ${new Date().toLocaleDateString()}`,
        messages: initialMessages,
        metadata: {
          foundations_researched: [],
          vibes_targeted: [],
          books_found: [],
          books_added_asins: [],
          message_count: initialMessages.length,
          total_tokens_used: 0
        },
        is_active: true
      })
      .select()
      .single();

    if (error) {
      console.error('[Create Session] Error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ session: data });

  } catch (error: any) {
    console.error('[Create Session] Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
