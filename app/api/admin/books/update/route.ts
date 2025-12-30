// File: app/api/admin/books/update/route.ts
// Created: 2024-12-30
// Version: 1.0.1
// Last Version: 1.0.0
// RelationFlips™ - Update Book API
// CHANGES v1.0.1: Added micro_journey_tags support

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

export async function PUT(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden - Admin access required' }, { status: 403 });
    }

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const body = await request.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json({ error: 'Book ID required' }, { status: 400 });
    }

    // Build update object with only provided fields
    const updateData: any = {};
    
    if (updates.foundation !== undefined) updateData.foundation = updates.foundation;
    if (updates.vibe_level !== undefined) updateData.vibe_level = updates.vibe_level;
    if (updates.priority_level !== undefined) updateData.priority_level = updates.priority_level;
    if (updates.title !== undefined) updateData.title = updates.title;
    if (updates.author !== undefined) updateData.author = updates.author;
    if (updates.asin !== undefined) updateData.asin = updates.asin;
    if (updates.cover_image_url !== undefined) updateData.cover_image_url = updates.cover_image_url;
    if (updates.rating !== undefined) updateData.rating = updates.rating;
    if (updates.review_count !== undefined) updateData.review_count = updates.review_count;
    if (updates.summary !== undefined) updateData.summary = updates.summary;
    if (updates.audible_available !== undefined) updateData.audible_available = updates.audible_available;
    if (updates.audible_asin !== undefined) updateData.audible_asin = updates.audible_asin;
    if (updates.content_badges !== undefined) updateData.content_badges = updates.content_badges;
    if (updates.why_it_matters !== undefined) updateData.why_it_matters = updates.why_it_matters;
    if (updates.review_summary !== undefined) updateData.review_summary = updates.review_summary;
    if (updates.positioning_notes !== undefined) updateData.positioning_notes = updates.positioning_notes;
    if (updates.availability_status !== undefined) updateData.availability_status = updates.availability_status;
    if (updates.micro_journey_tags !== undefined) updateData.micro_journey_tags = updates.micro_journey_tags;

    updateData.updated_at = new Date().toISOString();

    const { data, error } = await supabase
      .from('foundation_books')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json({ error: 'Failed to update book' }, { status: 500 });
    }

    console.log(`[Books] Updated book: ${data.title} (${id})`);

    return NextResponse.json({ success: true, book: data });

  } catch (error: any) {
    console.error('Server error:', error);
    return NextResponse.json({ 
      error: 'Internal server error',
      message: error.message 
    }, { status: 500 });
  }
}
