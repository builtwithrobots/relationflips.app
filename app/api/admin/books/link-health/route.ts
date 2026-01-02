// File: app/api/admin/books/link-health/route.ts
// Created: 2026-01-02
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Get link health stats and broken books list
// CHANGES v1.0.0: Initial creation

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Get all books
    const { data: allBooks } = await supabase
      .from('foundation_books')
      .select('id, link_status, last_checked');

    const total = allBooks?.length || 0;
    const active = allBooks?.filter(b => b.link_status === 'active').length || 0;
    const broken = allBooks?.filter(b => b.link_status === 'broken').length || 0;
    const unavailable = allBooks?.filter(b => b.link_status === 'unavailable').length || 0;

    // Get last check date
    const lastChecked = allBooks
      ?.map(b => b.last_checked)
      .filter(d => d)
      .sort()
      .reverse()[0] || null;

    // Get broken/unavailable books
    const { data: brokenBooks } = await supabase
      .from('foundation_books')
      .select('id, title, author, asin, audible_asin, audible_available, foundation, vibe_level, link_status, last_checked')
      .in('link_status', ['broken', 'unavailable'])
      .order('last_checked', { ascending: false });

    return NextResponse.json({
      stats: {
        total,
        active,
        broken,
        unavailable,
        lastCheckDate: lastChecked
      },
      brokenBooks: brokenBooks || []
    });

  } catch (error) {
    console.error('Failed to get link health:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
