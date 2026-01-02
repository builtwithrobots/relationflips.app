// File: app/api/admin/books/link-health/route.ts
// Created: 2026-01-02
// Version: 1.1.0
// Last Version: 1.0.1
// RelationFlips™ - Get link health stats and all books list
// CHANGES v1.1.0: Return separate Amazon/Audible link statuses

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

    // Get all books with link status
    const { data: allBooks } = await supabase
      .from('foundation_books')
      .select('id, title, author, asin, audible_asin, audible_available, foundation, vibe_level, link_status, amazon_link_status, audible_link_status, last_checked')
      .order('title', { ascending: true });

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
    const brokenBooks = allBooks?.filter(b => 
      b.link_status === 'broken' || b.link_status === 'unavailable'
    ) || [];

    return NextResponse.json({
      stats: {
        total,
        active,
        broken,
        unavailable,
        lastCheckDate: lastChecked
      },
      brokenBooks,
      allBooks: allBooks || []
    });

  } catch (error) {
    console.error('Failed to get link health:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
