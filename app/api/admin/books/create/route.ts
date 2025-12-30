// File: app/api/admin/books/create/route.ts
// Created: 2024-12-29
// Version: 1.0.2
// Last Version: 1.0.1
// RelationFlips™ - Create Book API
// CHANGES v1.0.2: Use why_it_matters (requires DB column rename)

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: NextRequest) {
  try {
    // Auth check
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden - Admin access required' }, { status: 403 });
    }

    // Parse request
    const body = await request.json();

    // Validate required fields
    if (!body.foundation || !body.vibe_level || !body.title || !body.author || !body.asin) {
      return NextResponse.json(
        { error: 'Missing required fields: foundation, vibe_level, title, author, asin' },
        { status: 400 }
      );
    }

    // Insert book
    const { data, error } = await supabase
      .from('foundation_books')
      .insert({
        foundation: body.foundation,
        vibe_level: body.vibe_level,
        priority_level: body.priority_level || 'primary',
        title: body.title,
        author: body.author,
        asin: body.asin,
        cover_image_url: body.cover_image_url || null,
        rating: body.rating || null,
        review_count: body.review_count || null,
        summary: body.summary || null,
        audible_available: body.audible_available || false,
        audible_asin: body.audible_asin || null,
        content_badges: body.content_badges || [],
        why_it_matters: body.why_it_matters || null,
        review_summary: body.review_summary || null,
        positioning_notes: body.positioning_notes || null,
        availability_status: body.availability_status || 'available'
      })
      .select()
      .single();

    if (error) {
      console.error('[Create Book] Database error:', error);
      return NextResponse.json({ error: 'Failed to create book', details: error.message }, { status: 500 });
    }

    console.log(`[Create Book] Created: ${data.title} (${data.foundation} × ${data.vibe_level})`);

    return NextResponse.json({ success: true, book: data }, { status: 201 });

  } catch (error: any) {
    console.error('[Create Book] Error:', error);
    return NextResponse.json({ 
      error: 'Internal server error',
      message: error.message || 'Unknown error'
    }, { status: 500 });
  }
}
