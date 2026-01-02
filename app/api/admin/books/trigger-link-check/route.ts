// File: app/api/admin/books/trigger-link-check/route.ts
// Created: 2026-01-02
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - Trigger link check from admin UI
// CHANGES v1.2.0: Use GET requests, accept redirects, improve reliability

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function checkLink(url: string): Promise<'active' | 'broken' | 'unavailable'> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000); // 10s timeout

    const response = await fetch(url, {
      method: 'GET',
      headers: { 
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      },
      redirect: 'follow',
      signal: controller.signal
    });

    clearTimeout(timeout);
    
    // Accept 200, 301, 302 as active (redirects are normal for Amazon)
    if (response.status === 200 || response.status === 301 || response.status === 302) {
      return 'active';
    }
    if (response.status === 404 || response.status === 410) {
      return 'unavailable';
    }
    return 'broken';
  } catch (error: any) {
    // Network errors, timeouts, CORS issues = broken
    if (error.name === 'AbortError') {
      return 'broken'; // Timeout
    }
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
      console.log(`[Link Check] Checking: ${book.title}`);
      
      // Check Amazon link
      const amazonStatus = await checkLink(`https://www.amazon.com/dp/${book.asin}`);
      console.log(`[Link Check] Amazon: ${amazonStatus}`);
      
      // Check Audible link if available
      let audibleStatus: 'active' | 'broken' | 'unavailable' | 'not_applicable' = 'not_applicable';
      if (book.audible_available && book.audible_asin) {
        audibleStatus = await checkLink(`https://www.audible.com/pd/${book.audible_asin}`);
        console.log(`[Link Check] Audible: ${audibleStatus}`);
      }

      // Overall status: worst of both
      let overallStatus: 'active' | 'broken' | 'unavailable';
      if (amazonStatus === 'broken' || audibleStatus === 'broken') {
        overallStatus = 'broken';
      } else if (amazonStatus === 'unavailable' || audibleStatus === 'unavailable') {
        overallStatus = 'unavailable';
      } else {
        overallStatus = 'active';
      }

      results[overallStatus]++;

      await supabase
        .from('foundation_books')
        .update({ 
          link_status: overallStatus,
          amazon_link_status: amazonStatus,
          audible_link_status: audibleStatus,
          last_checked: new Date().toISOString() 
        })
        .eq('id', book.id);
      
      // Rate limit: wait 500ms between requests to avoid blocking
      await new Promise(resolve => setTimeout(resolve, 500));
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
