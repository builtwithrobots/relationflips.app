// File: app/api/admin/books/update/route.ts
// Created: 2024-12-30
// Version: 1.0.2
// Last Version: 1.0.1
// RelationFlips™ - Update Book API
// CHANGES v1.0.2: Use shared bookFieldMapper utility, eliminates field duplication

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';
import { mapBookFieldsForUpdate } from './utils/bookFieldMapper';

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

    // Map fields using shared utility
    const updateData = mapBookFieldsForUpdate(updates);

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
