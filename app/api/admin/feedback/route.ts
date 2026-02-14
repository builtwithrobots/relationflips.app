// File: app/api/admin/feedback/route.ts
// Created: 2026-02-14
// Version: 1.0.0
// RelationFlips™ - Admin Feedback API
// Fetches all user feedback from Supabase and supports status updates

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}

// GET /api/admin/feedback — fetch all feedback
export async function GET(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden - Admin access required' }, { status: 403 });
    }

    const supabase = getSupabase();

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const category = searchParams.get('category');

    // Build query: all feedback, newest first
    let query = supabase
      .from('user_feedback')
      .select('*')
      .order('created_at', { ascending: false });

    if (status) {
      query = query.eq('status', status);
    }
    if (category) {
      query = query.eq('category', category);
    }

    const { data: feedback, error } = await query;

    if (error) {
      console.error('Error fetching feedback:', error);
      return NextResponse.json({ error: 'Failed to fetch feedback' }, { status: 500 });
    }

    // Get summary counts
    const { data: allFeedback } = await supabase
      .from('user_feedback')
      .select('status, category');

    const counts = {
      total: allFeedback?.length || 0,
      new: allFeedback?.filter((f: { status: string }) => f.status === 'new').length || 0,
      reviewed: allFeedback?.filter((f: { status: string }) => f.status === 'reviewed').length || 0,
      resolved: allFeedback?.filter((f: { status: string }) => f.status === 'resolved').length || 0,
      dismissed: allFeedback?.filter((f: { status: string }) => f.status === 'dismissed').length || 0,
    };

    return NextResponse.json({ feedback, counts });
  } catch (error) {
    console.error('Admin feedback API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// PATCH /api/admin/feedback — update feedback status
export async function PATCH(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden - Admin access required' }, { status: 403 });
    }

    const body = await request.json();
    const { feedbackId, status } = body;

    if (!feedbackId || !status) {
      return NextResponse.json({ error: 'feedbackId and status are required' }, { status: 400 });
    }

    const validStatuses = ['new', 'reviewed', 'resolved', 'dismissed'];
    if (!validStatuses.includes(status)) {
      return NextResponse.json({ error: `Invalid status. Must be one of: ${validStatuses.join(', ')}` }, { status: 400 });
    }

    const supabase = getSupabase();

    const { data, error } = await supabase
      .from('user_feedback')
      .update({ status })
      .eq('id', feedbackId)
      .select()
      .single();

    if (error) {
      console.error('Error updating feedback:', error);
      return NextResponse.json({ error: 'Failed to update feedback' }, { status: 500 });
    }

    return NextResponse.json({ success: true, feedback: data });
  } catch (error) {
    console.error('Admin feedback PATCH error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
