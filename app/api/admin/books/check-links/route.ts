// File: app/api/admin/books/check-links/route.ts
// Created: 2026-01-08
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Automated Link Verification System
// CHANGES v1.0.0: Initial creation - automated HTTP checking of Amazon/Audible links with batch processing

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

interface LinkCheckResult {
  bookId: string;
  title: string;
  amazonStatus: 'active' | 'broken' | 'unavailable';
  audibleStatus: 'active' | 'broken' | 'unavailable' | 'not_applicable';
  overallStatus: 'active' | 'broken' | 'unavailable';
  error?: string;
}

// Check if a URL is accessible
async function checkUrl(url: string): Promise<'active' | 'broken' | 'unavailable'> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

    const response = await fetch(url, {
      method: 'HEAD',
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      }
    });

    clearTimeout(timeoutId);

    // Amazon/Audible return 200 for valid products
    if (response.ok) {
      return 'active';
    }

    // 404 = broken link
    if (response.status === 404) {
      return 'broken';
    }

    // 503, 403, etc = temporarily unavailable or blocked
    if (response.status >= 500 || response.status === 403) {
      return 'unavailable';
    }

    // Any other non-200 status = broken
    return 'broken';

  } catch (error: any) {
    // Timeout or network error = unavailable (might be temporary)
    if (error.name === 'AbortError' || error.code === 'ENOTFOUND') {
      return 'unavailable';
    }
    // Other errors = broken
    return 'broken';
  }
}

// Delay between requests to avoid rate limiting
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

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

    const body = await request.json();
    const { bookId } = body;

    // If bookId provided, check single book; otherwise check all
    const { data: books } = bookId
      ? await supabase
          .from('foundation_books')
          .select('id, title, asin, audible_asin, audible_available')
          .eq('id', bookId)
      : await supabase
          .from('foundation_books')
          .select('id, title, asin, audible_asin, audible_available')
          .order('title', { ascending: true });

    if (!books || books.length === 0) {
      return NextResponse.json({ error: 'No books found' }, { status: 404 });
    }

    const results: LinkCheckResult[] = [];
    let checkedCount = 0;

    // Process books with delay to avoid rate limiting
    for (const book of books) {
      try {
        // Check Amazon link
        const amazonUrl = `https://www.amazon.com/dp/${book.asin}`;
        const amazonStatus = await checkUrl(amazonUrl);

        // Check Audible link (if applicable)
        let audibleStatus: 'active' | 'broken' | 'unavailable' | 'not_applicable' = 'not_applicable';
        if (book.audible_available && book.audible_asin) {
          const audibleUrl = `https://www.audible.com/pd/${book.audible_asin}`;
          audibleStatus = await checkUrl(audibleUrl);
        }

        // Calculate overall status (worst case wins)
        let overallStatus: 'active' | 'broken' | 'unavailable' = 'active';
        if (amazonStatus === 'broken' || audibleStatus === 'broken') {
          overallStatus = 'broken';
        } else if (amazonStatus === 'unavailable' || audibleStatus === 'unavailable') {
          overallStatus = 'unavailable';
        }

        // Update database
        await supabase
          .from('foundation_books')
          .update({
            amazon_link_status: amazonStatus,
            audible_link_status: audibleStatus,
            link_status: overallStatus,
            last_checked: new Date().toISOString()
          })
          .eq('id', book.id);

        results.push({
          bookId: book.id,
          title: book.title,
          amazonStatus,
          audibleStatus,
          overallStatus
        });

        checkedCount++;

        // Add delay between requests (2 seconds) to avoid rate limiting
        if (checkedCount < books.length) {
          await delay(2000);
        }

      } catch (error: any) {
        console.error(`Error checking book ${book.id}:`, error);
        results.push({
          bookId: book.id,
          title: book.title,
          amazonStatus: 'unavailable',
          audibleStatus: 'not_applicable',
          overallStatus: 'unavailable',
          error: error.message
        });
      }
    }

    // Calculate summary stats
    const summary = {
      totalChecked: results.length,
      active: results.filter(r => r.overallStatus === 'active').length,
      broken: results.filter(r => r.overallStatus === 'broken').length,
      unavailable: results.filter(r => r.overallStatus === 'unavailable').length,
      errors: results.filter(r => r.error).length
    };

    return NextResponse.json({
      success: true,
      summary,
      results
    });

  } catch (error) {
    console.error('Failed to check links:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
