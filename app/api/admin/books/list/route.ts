// File: app/api/admin/books/list/route.ts
// Created: 2024-12-30
// Version: 1.0.1
// Last Version: 1.0.0
// RelationFlips™ - List Books API
// CHANGES v1.0.1: Fixed auth - use Clerk instead of Supabase client

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

export async function GET(request: NextRequest) {
  try {
    // Clerk auth check
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden - Admin access required' }, { status: 403 });
    }

    // Direct Supabase client
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const { searchParams } = new URL(request.url);

    // Optional filters
    const foundation = searchParams.get('foundation');
    const vibe_level = searchParams.get('vibe_level');
    const priority_level = searchParams.get('priority_level');

    // Build query
    let query = supabase
      .from('foundation_books')
      .select('*')
      .order('foundation', { ascending: true })
      .order('vibe_level', { ascending: true })
      .order('priority_level', { ascending: true });

    // Apply filters if provided
    if (foundation && foundation !== 'all') {
      query = query.eq('foundation', foundation);
    }
    if (vibe_level && vibe_level !== 'all') {
      query = query.eq('vibe_level', vibe_level);
    }
    if (priority_level && priority_level !== 'all') {
      query = query.eq('priority_level', priority_level);
    }

    const { data: books, error } = await query;

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json(
        { error: 'Failed to fetch books' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      books: books || [],
      count: books?.length || 0
    });

  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
