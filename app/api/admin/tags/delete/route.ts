// File: app/api/admin/tags/delete/route.ts
// Created: 2026-01-02
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Delete Custom Micro-Journey Tag API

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
    const tagName = searchParams.get('tag_name');

    if (!tagName) {
      return NextResponse.json(
        { error: 'Missing required parameter: tag_name' },
        { status: 400 }
      );
    }

    // Check if tag is custom (only allow deleting custom tags)
    const { data: tag, error: fetchError } = await supabase
      .from('micro_journey_tags')
      .select('is_custom, usage_count')
      .eq('tag_name', tagName)
      .single();

    if (fetchError || !tag) {
      return NextResponse.json({ error: 'Tag not found' }, { status: 404 });
    }

    if (!tag.is_custom) {
      return NextResponse.json(
        { error: 'Cannot delete predefined tags' },
        { status: 403 }
      );
    }

    if (tag.usage_count > 0) {
      return NextResponse.json(
        { error: `Cannot delete tag in use by ${tag.usage_count} book(s)` },
        { status: 409 }
      );
    }

    // Delete tag
    const { error: deleteError } = await supabase
      .from('micro_journey_tags')
      .delete()
      .eq('tag_name', tagName);

    if (deleteError) {
      console.error('[Delete Tag] Database error:', deleteError);
      return NextResponse.json({ error: 'Failed to delete tag' }, { status: 500 });
    }

    console.log(`[Delete Tag] Deleted: ${tagName}`);

    return NextResponse.json({ success: true }, { status: 200 });

  } catch (error: any) {
    console.error('[Delete Tag] Error:', error);
    return NextResponse.json({ 
      error: 'Internal server error',
      message: error.message 
    }, { status: 500 });
  }
}
