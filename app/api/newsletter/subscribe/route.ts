// File: app/api/newsletter/subscribe/route.ts
// Created: 2026-01-25
// Version: 1.0.0
// RelationFlips™ - Newsletter Subscription API
// Purpose: Subscribe waitlist members to launch updates via Resend

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

interface SubscribeRequest {
  email: string;
  firstName?: string;
  lastName?: string;
  clerkUserId: string;
}

export async function POST(request: NextRequest) {
  try {
    // Verify user is authenticated
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Parse request body
    const body: SubscribeRequest = await request.json();
    const { email, firstName, lastName, clerkUserId } = body;

    // Verify the authenticated user matches the request
    if (userId !== clerkUserId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Validate email
    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabaseClient();

    // Store newsletter subscription in Supabase
    const { data: subscription, error: dbError } = await supabase
      .from('newsletter_subscribers')
      .upsert(
        {
          clerk_user_id: clerkUserId,
          email,
          first_name: firstName || null,
          last_name: lastName || null,
          subscribed_at: new Date().toISOString(),
          is_subscribed: true,
        },
        {
          onConflict: 'clerk_user_id',
        }
      )
      .select()
      .single();

    if (dbError) {
      console.error('Supabase error:', dbError);
      return NextResponse.json(
        { error: 'Failed to save subscription' },
        { status: 500 }
      );
    }

    // Add to Resend audience
    try {
      // Create or get audience (you'll need to create this in Resend dashboard first)
      // For now, we'll just add the contact
      const audienceId = process.env.RESEND_AUDIENCE_ID;

      if (audienceId) {
        await resend.contacts.create({
          email,
          firstName: firstName || undefined,
          lastName: lastName || undefined,
          unsubscribed: false,
          audienceId,
        });

        console.log('✅ Added to Resend audience:', email);
      } else {
        console.warn('⚠️ RESEND_AUDIENCE_ID not set - skipping Resend integration');
      }
    } catch (resendError) {
      // Log error but don't fail the request
      // Subscription is still saved in Supabase
      console.error('Resend error (non-fatal):', resendError);
    }

    return NextResponse.json({
      success: true,
      message: 'Successfully subscribed to newsletter',
      subscription,
    });
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
