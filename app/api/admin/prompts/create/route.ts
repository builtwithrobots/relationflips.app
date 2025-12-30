// File: app/api/admin/prompts/create/route.ts
// Created: 2024-12-30
// Version: 1.0.0
// Last Version: N/A (new file)
// RelationFlips™ - Create Prompt Starter API

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden - Admin access required' }, { status: 403 });
    }

    const body = await request.json();

    if (!body.category || !body.label || !body.prompt) {
      return NextResponse.json(
        { error: 'Missing required fields: category, label, prompt' },
        { status: 400 }
      );
    }

    if (!['Search', 'Analyze', 'Database'].includes(body.category)) {
      return NextResponse.json(
        { error: 'Invalid category. Must be: Search, Analyze, or Database' },
        { status: 400 }
      );
    }

    // Get max sort_order for category
    const { data: maxData } = await supabase
      .from('prompt_starters')
      .select('sort_order')
      .eq('category', body.category)
      .order('sort_order', { ascending: false })
      .limit(1)
      .single();

    const nextSortOrder = maxData ? maxData.sort_order + 1 : 0;

    const { data, error } = await supabase
      .from('prompt_starters')
      .insert({
        category: body.category,
        label: body.label,
        prompt: body.prompt,
        sort_order: body.sort_order ?? nextSortOrder
      })
      .select()
      .single();

    if (error) {
      console.error('[Create Prompt] Database error:', error);
      return NextResponse.json({ error: 'Failed to create prompt' }, { status: 500 });
    }

    console.log(`[Create Prompt] Created: ${data.label} (${data.category})`);
    return NextResponse.json({ success: true, prompt: data }, { status: 201 });

  } catch (error: any) {
    console.error('[Create Prompt] Error:', error);
    return NextResponse.json({ 
      error: 'Internal server error',
      message: error.message || 'Unknown error'
    }, { status: 500 });
  }
}
