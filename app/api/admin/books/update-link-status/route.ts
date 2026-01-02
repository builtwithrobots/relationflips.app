// File: app/api/admin/books/update-link-status/route.ts
// Created: 2026-01-02
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Manual link status update
// CHANGES v1.0.0: Initial creation - allow admin to manually set link status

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
    const { bookId, linkType, status } = body;

    if (!bookId || !linkType || !status) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    if (!['amazon', 'audible'].includes(linkType)) {
      return NextResponse.json({ error: 'Invalid link type' }, { status: 400 });
    }

    if (!['active', 'broken', 'unavailable'].includes(status)) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
    }

    // Get current book
    const { data: book } = await supabase
      .from('foundation_books')
      .select('amazon_link_status, audible_link_status')
      .eq('id', bookId)
      .single();

    if (!book) {
      return NextResponse.json({ error: 'Book not found' }, { status: 404 });
    }

    // Update specific link status
    const updates: any = {
      last_checked: new Date().toISOString()
    };

    if (linkType === 'amazon') {
      updates.amazon_link_status = status;
    } else {
      updates.audible_link_status = status;
    }

    // Calculate overall status
    const amazonStatus = linkType === 'amazon' ? status : book.amazon_link_status;
    const audibleStatus = linkType === 'audible' ? status : book.audible_link_status;

    if (amazonStatus === 'broken' || audibleStatus === 'broken') {
      updates.link_status = 'broken';
    } else if (amazonStatus === 'unavailable' || audibleStatus === 'unavailable') {
      updates.link_status = 'unavailable';
    } else {
      updates.link_status = 'active';
    }

    await supabase
      .from('foundation_books')
      .update(updates)
      .eq('id', bookId);

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error('Failed to update link status:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
