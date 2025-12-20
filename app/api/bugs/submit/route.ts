// File: app/api/bugs/submit/route.ts
// Created: 2024-12-20
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Bug Report Submission API
// Handles bug report form submissions and saves to database

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: NextRequest) {
  try {
    // Verify authentication
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Parse request body
    const body = await request.json();
    const {
      title,
      description,
      stepsToReproduce,
      expectedBehavior,
      actualBehavior,
      browserDevice,
      priority,
      userEmail,
      userName,
    } = body;

    // Validate required fields
    if (!title || !description || !stepsToReproduce || !expectedBehavior || !actualBehavior) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Insert bug report into database
    const { data, error } = await supabase
      .from('bug_reports')
      .insert({
        user_id: userId,
        user_email: userEmail,
        user_name: userName,
        title,
        description,
        steps_to_reproduce: stepsToReproduce,
        expected_behavior: expectedBehavior,
        actual_behavior: actualBehavior,
        browser_device: browserDevice || null,
        priority,
        status: 'new',
        created_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) {
      console.error('Error saving bug report:', error);
      return NextResponse.json(
        { error: 'Failed to save bug report' },
        { status: 500 }
      );
    }

    // TODO: Optional - Send notification email to dev team
    // await sendBugNotificationEmail(data);

    return NextResponse.json({
      success: true,
      bugReportId: data.id,
    });

  } catch (error) {
    console.error('Bug report submission error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
