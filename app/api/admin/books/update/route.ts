// File: app/api/admin/books/update/route.ts
// Created: 2024-12-30
// Version: 1.0.5
// Last Version: 1.0.4
// RelationFlips™ - Update Book API with Tag Usage Tracking
// CHANGES v1.0.5: Added related_foundations array support for multi-foundation books

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';
import { mapBookFieldsForUpdate } from '../utils/bookFieldMapper';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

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

    const body = await request.json();
    
    if (!body.id) {
      return NextResponse.json({ error: 'Book ID required' }, { status: 400 });
    }

    // Get current book data to compare tags
    const { data: currentBook } = await supabase
      .from('foundation_books')
      .select('micro_journey_tags')
      .eq('id', body.id)
      .single();

    // Map only provided fields for update
    const updateData = mapBookFieldsForUpdate(body);
    
    // Add related_foundations if provided
    if (body.related_foundations !== undefined) {
      updateData.related_foundations = body.related_foundations;
    }

    // Update book
    const { data, error } = await supabase
      .from('foundation_books')
      .update(updateData)
      .eq('id', body.id)
      .select()
      .single();

    if (error) {
      console.error('[Update Book] Database error:', error);
      return NextResponse.json(
        { error: 'Failed to update book', details: error.message },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json({ error: 'Book not found' }, { status: 404 });
    }

    // Update tag usage counts if tags changed
    if (body.micro_journey_tags && currentBook) {
      const oldTags = currentBook.micro_journey_tags || [];
      const newTags = body.micro_journey_tags || [];
      
      // Decrement removed tags
      const removedTags = oldTags.filter((tag: string) => !newTags.includes(tag));
      for (const tagName of removedTags) {
        await supabase.rpc('decrement_tag_usage', { tag_name_param: tagName });
      }
      
      // Increment added tags
      const addedTags = newTags.filter((tag: string) => !oldTags.includes(tag));
      for (const tagName of addedTags) {
        await supabase.rpc('increment_tag_usage', { tag_name_param: tagName });
      }
    }

    console.log(`[Update Book] Updated: ${data.title} (ID: ${data.id})`);
    
    return NextResponse.json({ success: true, book: data }, { status: 200 });

  } catch (error: any) {
    console.error('[Update Book] Error:', error);
    return NextResponse.json({
      error: 'Internal server error',
      message: error.message || 'Unknown error'
    }, { status: 500 });
  }
}
