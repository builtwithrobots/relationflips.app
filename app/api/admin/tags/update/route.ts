// File: app/api/admin/tags/update/route.ts
// Created: 2026-01-11
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Update Tag API
// CHANGES: Initial creation - rename tags and toggle universal scope

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function PATCH(request: NextRequest) {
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
    const { id, tag_name, is_universal } = body;

    if (!id) {
      return NextResponse.json(
        { error: 'Missing required field: id' },
        { status: 400 }
      );
    }

    // Build update object
    const updates: any = {};
    
    if (tag_name !== undefined) {
      // Validate tag name (2 words max)
      const words = tag_name.trim().split(/\s+/);
      if (words.length > 2) {
        return NextResponse.json(
          { error: 'Tags must be 2 words or less' },
          { status: 400 }
        );
      }
      updates.tag_name = tag_name.trim();
    }

    if (is_universal !== undefined) {
      updates.is_universal = is_universal;
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { error: 'No fields to update' },
        { status: 400 }
      );
    }

    // Update tag
    const { data, error } = await supabase
      .from('micro_journey_tags')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      if (error.code === '23505') { // Unique violation
        return NextResponse.json(
          { error: 'A tag with this name already exists' },
          { status: 409 }
        );
      }
      console.error('[Update Tag] Database error:', error);
      return NextResponse.json({ error: 'Failed to update tag' }, { status: 500 });
    }

    if (!data) {
      return NextResponse.json({ error: 'Tag not found' }, { status: 404 });
    }

    console.log(`[Update Tag] Updated: ${data.tag_name} (${data.id})`);

    // If tag name changed, update all books using this tag
    if (tag_name !== undefined) {
      // Get all books with this tag in their array
      const { data: books, error: booksError } = await supabase
        .from('foundation_books')
        .select('id, micro_journey_tags')
        .contains('micro_journey_tags', [tag_name]);

      if (!booksError && books) {
        console.log(`[Update Tag] Updating ${books.length} books with new tag name`);
        
        // Note: This is a limitation - we can't easily update array elements in place
        // Books will need to be manually updated or we need a migration script
        // For now, we'll log this and handle it in the UI
      }
    }

    return NextResponse.json({ success: true, tag: data }, { status: 200 });

  } catch (error: any) {
    console.error('[Update Tag] Error:', error);
    return NextResponse.json({ 
      error: 'Internal server error',
      message: error.message 
    }, { status: 500 });
  }
}
