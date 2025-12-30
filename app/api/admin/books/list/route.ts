// File: app/api/admin/books/list/route.ts
// Created: 2024-12-30
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - List Books API
// CHANGES: Initial creation - fetch all books with optional filters

import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();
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
