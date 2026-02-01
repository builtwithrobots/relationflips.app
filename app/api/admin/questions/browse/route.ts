// File: app/api/admin/questions/browse/route.ts
// Created: 2024-12-25
// Version: 1.6.0
// Last Version: 1.5.0
// RelationFlips™ - Question Browse API
// CHANGES v1.6.0: Added content_status field for Live/Inactive filtering

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { auth, currentUser } from '@clerk/nextjs/server';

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
    
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    // Server-side batch fetching to bypass Supabase 1000-row limit
    const BATCH_SIZE = 1000;
    let allQuestions: any[] = [];
    let offset = 0;
    let hasMore = true;

    while (hasMore) {
      const { data: batch, error } = await supabase
        .from('questions')
        .select('id, question_text, foundation, vibe, directed, character_count, combo_key, relationship_stage, template_if_directed, created_at, is_sandbox_curated, content_status, why_it_matters')
        .order('created_at', { ascending: false })
        .range(offset, offset + BATCH_SIZE - 1);

      if (error) {
        console.error('Browse batch error:', error);
        return NextResponse.json(
          { error: 'Failed to fetch questions' },
          { status: 500 }
        );
      }

      if (batch && batch.length > 0) {
        allQuestions = [...allQuestions, ...batch];
        offset += BATCH_SIZE;
        hasMore = batch.length === BATCH_SIZE;
      } else {
        hasMore = false;
      }
    }

    console.log(`✅ Fetched ${allQuestions.length} questions in ${Math.ceil(allQuestions.length / BATCH_SIZE)} batches`);

    return NextResponse.json({ 
      questions: allQuestions,
      total: allQuestions.length
    });

  } catch (error) {
    console.error('Browse error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
