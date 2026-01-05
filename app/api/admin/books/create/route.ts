// File: app/api/admin/books/create/route.ts
// Created: 2024-12-29
// Version: 1.1.0
// Last Version: 1.0.7
// RelationFlips™ - Create Book API
// CHANGES v1.1.0: Allow null vibe_level for flexible book library

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';
import { mapBookFieldsForInsert } from '../utils/bookFieldMapper';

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
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    
    // Validate required fields (vibe_level now optional)
    if (!body.foundation || !body.title || !body.author || !body.asin) {
      return NextResponse.json(
        { error: 'Missing required fields: foundation, title, author, asin' },
        { status: 400 }
      );
    }

    // Map fields for insert
    const insertData = mapBookFieldsForInsert(body);

    // Insert book
    const { data, error } = await supabase
      .from('foundation_books')
      .insert(insertData)
      .select()
      .single();

    if (error) {
      console.error('[Create Book] Database error:', error);
      return NextResponse.json(
        { error: 'Failed to create book', details: error.message }, 
        { status: 500 }
      );
    }

    // Increment usage_count for selected tags
    if (data.micro_journey_tags && data.micro_journey_tags.length > 0) {
      for (const tagName of data.micro_journey_tags) {
        await supabase.rpc('increment_tag_usage', { tag_name_param: tagName });
      }
    }

    console.log(`[Create Book] Created: ${data.title} (${data.foundation}${data.vibe_level ? ' × ' + data.vibe_level : ''})`);
    
    return NextResponse.json({ success: true, book: data }, { status: 201 });

  } catch (error: any) {
    console.error('[Create Book] Error:', error);
    return NextResponse.json({ 
      error: 'Internal server error',
      message: error.message || 'Unknown error'
    }, { status: 500 });
  }
}
