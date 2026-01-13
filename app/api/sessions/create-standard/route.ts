// File: app/api/sessions/create-standard/route.ts
// Created: 2026-01-13
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - Standard Session Creation API
// CHANGES: Added selected_foundations, tracking fields, matched actual schema

import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, participantNames, participantCount, foundations, initialVibe } = body;

    if (!userId) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const supabase = await createServerSupabaseClient();
    
    const { data: session, error } = await supabase
      .from('user_sessions')
      .insert({
        user_id: userId,
        session_name: `${participantNames.join(', ')} FlipSession`,
        context_type: 'standard',
        group_size: participantCount,
        participants: { names: participantNames },
        selected_foundations: foundations,
        current_vibe_level: initialVibe,
        questions_answered: 0,
        questions_loved: 0,
        questions_skipped: 0,
        completed: false,
        session_status: 'active',
        session_start: new Date().toISOString()
      })
      .select()
      .single();

    if (error || !session) {
      console.error('DB Error:', error);
      return NextResponse.json({ error: error?.message || 'Creation failed' }, { status: 500 });
    }

    return NextResponse.json({ sessionId: session.id });
  } catch (err: any) {
    console.error('API Error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
