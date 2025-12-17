// File: app/api/checkout/plus/route.ts
// Created: 2025-09-13
// Version: 1.3.0
// Last Version: 1.2.0
// RelationFlips™ - Plus Subscription Checkout
// CHANGES v1.3.0: Auto-create Supabase profile if missing (fixes "user not found" error)

import { NextRequest, NextResponse } from 'next/server';
import { auth, clerkClient } from '@clerk/nextjs/server';
import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
});

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Try to get existing user
    let { data: user, error: userError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    // If user doesn't exist, create profile from Clerk data
    if (userError || !user) {
      console.log('Profile not found, creating from Clerk data...');
      
      const client = await clerkClient();
      const clerkUser = await client.users.getUser(userId);
      
      const { data: newUser, error: createError } = await supabase
        .from('profiles')
        .insert({
          id: userId,
          email: clerkUser.emailAddresses[0].emailAddress,
          full_name: clerkUser.fullName || clerkUser.firstName || 'User',
          subscription_status: 'free',
          role: 'user',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        .select()
        .single();

      if (createError) {
        console.error('Failed to create profile:', createError);
        return NextResponse.json({ error: 'Failed to create user profile' }, { status: 500 });
      }

      user = newUser;
      console.log('Profile created successfully:', user.id);
    }

    const hasStandard = user.purchased_products?.includes('standard');
    if (!hasStandard) {
      return NextResponse.json({ 
        error: 'RelationFlips Standard is required before purchasing Plus',
        requiresStandard: true 
      }, { status: 400 });
    }

    if (user.subscription_status === 'plus') {
      return NextResponse.json({ error: 'You already have an active Plus subscription' }, { status: 400 });
    }

    let customerId = user.stripe_customer_id;
    
    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        name: user.full_name || undefined,
        metadata: {
          clerk_user_id: userId,
          relationflips_user_id: user.id
        }
      });
      customerId = customer.id;

      await supabase
        .from('profiles')
        .update({ stripe_customer_id: customerId })
        .eq('id', userId);
    }

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      line_items: [
        {
          price: 'price_1S6yn8RFg79lxVdwBI2qfSmf', // Plus subscription price
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${request.headers.get('origin')}/dashboard?purchase=plus&success=true`,
      cancel_url: `${request.headers.get('origin')}/dashboard?purchase=plus&canceled=true`,
      subscription_data: {
        trial_period_days: 30, // 30-day trial
        metadata: {
          user_id: userId,
          product_type: 'plus'
        }
      },
      metadata: {
        user_id: userId,
        product_type: 'plus',
        clerk_user_id: userId
      }
    });

    return NextResponse.json({ 
      url: session.url,
      sessionId: session.id 
    });

  } catch (error) {
    console.error('Plus checkout error:', error);
    return NextResponse.json(
      { error: 'Failed to create subscription checkout' },
      { status: 500 }
    );
  }
}
