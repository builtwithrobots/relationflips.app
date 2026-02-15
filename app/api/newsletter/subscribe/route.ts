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
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body: SubscribeRequest = await request.json();
    const { email, firstName, lastName } = body;

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    // Add to Resend contacts for broadcast newsletters
    const audienceId = process.env.RESEND_AUDIENCE_ID;

    const contactPayload: {
      email: string;
      firstName?: string;
      lastName?: string;
      unsubscribed: boolean;
      audienceId?: string;
    } = {
      email,
      firstName: firstName || undefined,
      lastName: lastName || undefined,
      unsubscribed: false,
    };

    if (audienceId) {
      contactPayload.audienceId = audienceId;
    }

    const { error: resendError } = await resend.contacts.create(contactPayload);

    if (resendError) {
      console.error('❌ Resend error:', resendError);
    } else {
      console.log('✅ Added to Resend contacts:', email);
    }

    // Store newsletter subscription in Supabase (non-fatal tracking)
    try {
      const supabase = await createServerSupabaseClient();

      const { error: dbError } = await supabase
        .from('newsletter_subscribers')
        .upsert(
          {
            clerk_user_id: userId,
            email,
            first_name: firstName || null,
            last_name: lastName || null,
            subscribed_at: new Date().toISOString(),
            is_subscribed: true,
          },
          {
            onConflict: 'clerk_user_id',
          }
        );

      if (dbError) {
        console.warn('⚠️ Supabase tracking error (non-fatal):', dbError.message);
      }
    } catch (dbError) {
      console.warn('⚠️ Supabase tracking error (non-fatal):', dbError);
    }

    return NextResponse.json({
      success: true,
      message: 'Successfully subscribed to newsletter',
    });
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
