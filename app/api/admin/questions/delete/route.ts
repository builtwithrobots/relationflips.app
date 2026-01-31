// File: app/api/admin/questions/delete/route.ts
// Created: 2026-01-31
// Version: 1.0.0
// RelationFlips™ - Delete Questions API
// PURPOSE: Delete single or multiple questions from database

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function DELETE(request: NextRequest) {
  try {
    // Authentication
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json(
        { error: 'Forbidden - Admin access required' },
        { status: 403 }
      );
    }

    const body = await request.json();

    // Support both single delete and bulk delete
    const questionId = body.questionId;
    const questionIds = body.questionIds;

    if (!questionId && !questionIds) {
      return NextResponse.json(
        { error: 'Either questionId or questionIds is required' },
        { status: 400 }
      );
    }

    // Perform delete
    let deleteQuery = supabase.from('questions').delete();

    if (questionId) {
      // Single delete
      deleteQuery = deleteQuery.eq('id', questionId);
    } else {
      // Bulk delete
      deleteQuery = deleteQuery.in('id', questionIds);
    }

    const { error } = await deleteQuery;

    if (error) {
      console.error('[Delete Questions] Error:', error);
      return NextResponse.json(
        { error: 'Failed to delete question(s)', details: error.message },
        { status: 500 }
      );
    }

    const count = questionId ? 1 : questionIds.length;
    console.log(`[Delete Questions] Successfully deleted ${count} question(s)`);

    return NextResponse.json({
      success: true,
      deleted_count: count
    });

  } catch (error: any) {
    console.error('[Delete Questions] Error:', error);
    return NextResponse.json(
      { error: 'Internal server error', message: error.message },
      { status: 500 }
    );
  }
}
