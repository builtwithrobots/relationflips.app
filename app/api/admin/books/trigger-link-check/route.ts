// File: app/api/admin/books/trigger-link-check/route.ts
// Created: 2026-01-02
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Trigger link check from admin UI
// CHANGES v1.0.0: Initial creation - admin proxy for cron job

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function checkLink(url: string): Promise<'active' | 'broken' | 'unavailable'> {
  try {
    const response = await fetch(url, {
      method: 'HEAD',
      headers: { 'User-Agent': 'Mozilla/5.0' }
    });
    
    if (response.status === 200) return 'active';
    if (response.status === 404) return 'unavailable';
    return 'broken';
  } catch {
    return 'broken';
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { data: books } = await supabase
      .from('foundation_books')
      .select('id, asin, audible_asin, audible_available, title');

    if (!books) {
      return NextResponse.json({ error: 'No books found' }, { status: 404 });
    }

    const results = { active: 0, broken: 0, unavailable: 0 };

    for (const book of books) {
      // Check Amazon link
      const amazonStatus = await checkLink(`https://www.amazon.com/dp/${book.asin}`);
      
      // Check Audible link if available
      let audibleStatus: string | null = null;
      if (book.audible_available && book.audible_asin) {
        audibleStatus = await checkLink(`https://www.audible.com/pd/${book.audible_asin}`);
      }

      // Overall status: broken if either link is broken
      const overallStatus = (amazonStatus === 'broken' || audibleStatus === 'broken') 
        ? 'broken' 
        : (amazonStatus === 'unavailable' || audibleStatus === 'unavailable')
        ? 'unavailable'
        : 'active';

      results[overallStatus]++;

      await supabase
        .from('foundation_books')
        .update({ 
          link_status: overallStatus, 
          last_checked: new Date().toISOString() 
        })
        .eq('id', book.id);
      
      // Rate limit: wait 100ms between requests
      await new Promise(resolve => setTimeout(resolve, 100));
    }

    return NextResponse.json({ 
      success: true,
      checked: books.length, 
      results,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Failed to run link check:', error);
    return NextResponse.json({ 
      error: 'Internal server error',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
