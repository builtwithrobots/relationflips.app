// File: app/api/checkout/early-adopter/route.ts
// Created: 2026-02-11
// Version: 1.0.0
// RelationFlips™ - Early Adopter Checkout
// Purpose: Handle Stripe checkout for $15.99 Early Adopter package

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

    // Check if user already purchased Early Adopter
    if (user.is_early_adopter) {
      return NextResponse.json({ error: 'You are already an Early Adopter!' }, { status: 400 });
    }

    // Check if user already owns Standard (Early Adopter includes Standard)
    const hasStandard = user.purchased_products?.includes('standard');
    if (hasStandard) {
      return NextResponse.json({
        error: 'You already own RelationFlips Standard. Early Adopter is for pre-launch members only.'
      }, { status: 400 });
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

    // TODO: Replace 'price_PLACEHOLDER' with actual Stripe price ID for $15.99 Early Adopter
    // Create this in Stripe Dashboard: Product: "Early Adopter Package", Price: $15.99 one-time
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      line_items: [
        {
          price: 'price_PLACEHOLDER_EARLY_ADOPTER', // TODO: Replace with real price ID
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${request.headers.get('origin')}/launch-updates?early_adopter=true&success=true`,
      cancel_url: `${request.headers.get('origin')}/waitlist?early_adopter=canceled`,
      metadata: {
        user_id: userId,
        product_type: 'early_adopter',
        clerk_user_id: userId
      }
    });

    return NextResponse.json({
      url: session.url,
      sessionId: session.id
    });

  } catch (error) {
    console.error('Early Adopter checkout error:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
