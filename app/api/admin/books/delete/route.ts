// File: app/api/admin/books/delete/route.ts
// Created: 2024-12-30
// Version: 1.0.0
// Last Version: N/A (new file)
// RelationFlips™ - Delete Book API

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function DELETE(request: NextRequest) {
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

    // Get book ID from query params
    const { searchParams } = new URL(request.url);
    const bookId = searchParams.get('id');

    if (!bookId) {
      return NextResponse.json(
        { error: 'Missing required parameter: id' },
        { status: 400 }
      );
    }

    // Delete book
    const { data, error } = await supabase
      .from('foundation_books')
      .delete()
      .eq('id', bookId)
      .select()
      .single();

    if (error) {
      console.error('[Delete Book] Database error:', error);
      return NextResponse.json({ 
        error: 'Failed to delete book', 
        details: error.message 
      }, { status: 500 });
    }

    if (!data) {
      return NextResponse.json({ 
        error: 'Book not found' 
      }, { status: 404 });
    }

    console.log(`[Delete Book] Deleted: ${data.title} (ID: ${bookId})`);
    
    return NextResponse.json({ 
      success: true, 
      message: 'Book deleted successfully',
      deletedBook: data 
    }, { status: 200 });

  } catch (error: any) {
    console.error('[Delete Book] Error:', error);
    return NextResponse.json({ 
      error: 'Internal server error',
      message: error.message || 'Unknown error'
    }, { status: 500 });
  }
}
