// File: app/api/feedback/submit/route.ts
// Created: 2026-02-14
// Version: 1.0.0
// RelationFlips™ - Feedback Submission API
// Saves feedback to Supabase and sends notification email via Resend

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { Resend } from 'resend';
const resend = new Resend(process.env.RESEND_API_KEY);

// Dynamically import rate limiter only when Redis is configured
async function tryRateLimit(userId: string): Promise<{ success: boolean; remaining: number }> {
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    return { success: true, remaining: -1 };
  }
  try {
    const { feedbackLimiter, checkRateLimit } = await import('@/lib/rate-limit');
    const result = await checkRateLimit(userId, feedbackLimiter);
    return { success: result.success, remaining: result.remaining };
  } catch {
    return { success: true, remaining: -1 };
  }
}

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

    // Check rate limit: 3 submissions per 24 hours (skipped if Redis not configured)
    const rateLimitResult = await tryRateLimit(userId);

    if (!rateLimitResult.success) {
      return NextResponse.json(
        {
          error: 'You\'ve reached the feedback limit. You can submit up to 3 feedback messages per 24 hours.',
          remaining: rateLimitResult.remaining,
        },
        { status: 429 }
      );
    }

    // Parse request body
    const body = await request.json();
    const { message, category, userEmail, userName } = body;

    // Validate required fields
    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return NextResponse.json(
        { error: 'Feedback message is required' },
        { status: 400 }
      );
    }

    if (message.length > 500) {
      return NextResponse.json(
        { error: 'Feedback message must be 500 characters or less' },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabaseClient();

    // Insert feedback into database
    const { data, error } = await supabase
      .from('user_feedback')
      .insert({
        user_id: userId,
        user_email: userEmail || null,
        user_name: userName || null,
        message: message.trim(),
        category: category || 'general',
        status: 'new',
        created_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) {
      console.error('Error saving feedback:', error);
      return NextResponse.json(
        { error: 'Failed to save feedback' },
        { status: 500 }
      );
    }

    // Send notification email to support
    try {
      await resend.emails.send({
        from: 'RelationFlips Feedback <notifications@relationflips.com>',
        to: 'support@relationflips.com',
        subject: `New Feedback: ${category || 'General'} — from ${userName || 'Anonymous'}`,
        html: `
          <h2>New Feedback Received</h2>
          <p><strong>From:</strong> ${userName || 'Anonymous'} (${userEmail || 'No email'})</p>
          <p><strong>Category:</strong> ${category || 'General'}</p>
          <p><strong>User ID:</strong> ${userId}</p>
          <hr />
          <p>${message.trim().replace(/\n/g, '<br />')}</p>
          <hr />
          <p style="color: #999; font-size: 12px;">Submitted via RelationFlips™ Feedback Form</p>
        `,
      });
    } catch (emailError) {
      // Log but don't fail — feedback is already saved
      console.error('Email notification error (non-fatal):', emailError);
    }

    return NextResponse.json({
      success: true,
      feedbackId: data.id,
      remaining: rateLimitResult.remaining,
    });
  } catch (error) {
    console.error('Feedback submission error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
