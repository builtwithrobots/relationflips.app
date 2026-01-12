// File: app/api/admin/tags/create/route.ts
// Created: 2026-01-02
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Create Custom Micro-Journey Tag API
// CHANGES v1.1.0: Added is_universal support for cross-foundation tags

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
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const { tag_name, foundation, is_universal = false } = body;

    if (!tag_name || !foundation) {
      return NextResponse.json(
        { error: 'Missing required fields: tag_name, foundation' },
        { status: 400 }
      );
    }

    // Validate tag (2 words max)
    const words = tag_name.trim().split(/\s+/);
    if (words.length > 2) {
      return NextResponse.json(
        { error: 'Tags must be 2 words or less' },
        { status: 400 }
      );
    }

    // Insert tag
    const { data, error } = await supabase
      .from('micro_journey_tags')
      .insert({
        tag_name: tag_name.trim(),
        foundation: foundation.toLowerCase(),
        usage_count: 0,
        is_custom: true,
        is_universal: is_universal,
        created_by: userId
      })
      .select()
      .single();

    if (error) {
      if (error.code === '23505') { // Unique violation
        return NextResponse.json(
          { error: 'Tag already exists' },
          { status: 409 }
        );
      }
      console.error('[Create Tag] Database error:', error);
      return NextResponse.json({ error: 'Failed to create tag' }, { status: 500 });
    }

    console.log(`[Create Tag] Created: ${data.tag_name} (${data.foundation}) - Universal: ${data.is_universal}`);

    return NextResponse.json({ success: true, tag: data }, { status: 201 });

  } catch (error: any) {
    console.error('[Create Tag] Error:', error);
    return NextResponse.json({ 
      error: 'Internal server error',
      message: error.message 
    }, { status: 500 });
  }
}
