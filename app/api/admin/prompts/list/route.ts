// File: app/api/admin/prompts/list/route.ts
// Created: 2024-12-30
// Version: 1.0.0
// Last Version: N/A (new file)
// RelationFlips™ - List Prompt Starters API

import { NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden - Admin access required' }, { status: 403 });
    }

    const { data, error } = await supabase
      .from('prompt_starters')
      .select('*')
      .order('sort_order', { ascending: true });

    if (error) {
      console.error('[List Prompts] Database error:', error);
      return NextResponse.json({ error: 'Failed to fetch prompts' }, { status: 500 });
    }

    return NextResponse.json({ prompts: data || [] }, { status: 200 });

  } catch (error: any) {
    console.error('[List Prompts] Error:', error);
    return NextResponse.json({ 
      error: 'Internal server error',
      message: error.message || 'Unknown error'
    }, { status: 500 });
  }
}
