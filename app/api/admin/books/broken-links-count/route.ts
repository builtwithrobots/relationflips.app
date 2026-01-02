// File: app/api/admin/books/broken-links-count/route.ts
// Created: 2026-01-02
// Version: 1.0.1
// Last Version: 1.0.0
// RelationFlips™ - Get broken links count for sidebar badge
// CHANGES v1.0.1: Only count 'broken' status, not 'unavailable'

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

    const { count } = await supabase
      .from('foundation_books')
      .select('*', { count: 'exact', head: true })
      .eq('link_status', 'broken');

    return NextResponse.json({ count: count || 0 });

  } catch (error) {
    console.error('Failed to get broken links count:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
