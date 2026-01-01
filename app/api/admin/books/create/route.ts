// File: app/api/admin/books/create/route.ts
// Created: 2024-12-29
// Version: 1.0.3
// Last Version: 1.0.2
// RelationFlips™ - Create Book API
// CHANGES v1.0.3: Use shared bookFieldMapper utility, fixes micro_journey_tags persistence bug

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';
import { 
  mapBookFieldsForInsert, 
  validateRequiredBookFields 
} from './utils/bookFieldMapper';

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

    // Validate required fields using shared utility
    const validationError = validateRequiredBookFields(body);
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    // Map fields using shared utility (includes micro_journey_tags)
    const bookData = mapBookFieldsForInsert(body);

    // Insert book
    const { data, error } = await supabase
      .from('foundation_books')
      .insert(bookData)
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
