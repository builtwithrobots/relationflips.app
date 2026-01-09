// File: app/api/admin/books/update-asins/route.ts
// Created: 2026-01-08
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Update Book ASINs
// CHANGES v1.0.0: Initial creation - allow admin to update Amazon and Audible ASINs for broken links

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function PUT(request: NextRequest) {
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
    const { bookId, asin, audibleAsin } = body;

    if (!bookId || !asin) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Validate ASIN format (basic check)
    if (asin && !/^[A-Z0-9]{10}$/.test(asin)) {
      return NextResponse.json({ 
        error: 'Invalid Amazon ASIN format. Should be 10 alphanumeric characters (e.g., B07EXAMPLE)' 
      }, { status: 400 });
    }

    if (audibleAsin && !/^[A-Z0-9]{10}$/.test(audibleAsin)) {
      return NextResponse.json({ 
        error: 'Invalid Audible ASIN format. Should be 10 alphanumeric characters' 
      }, { status: 400 });
    }

    // Update ASINs
    const updates: any = {
      asin: asin.toUpperCase(),
      last_checked: new Date().toISOString()
    };

    // Update audible ASIN if provided
    if (audibleAsin) {
      updates.audible_asin = audibleAsin.toUpperCase();
      updates.audible_available = true;
    } else {
      // If audibleAsin is null/empty, mark as not available
      updates.audible_asin = null;
      updates.audible_available = false;
    }

    const { error } = await supabase
      .from('foundation_books')
      .update(updates)
      .eq('id', bookId);

    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json({ error: 'Database update failed' }, { status: 500 });
    }

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error('Failed to update ASINs:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
