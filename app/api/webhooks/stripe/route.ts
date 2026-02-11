// File: app/api/webhooks/stripe/route.ts
// Created: 2024-12-20
// Version: 1.1.0
// Last Version: 1.0.4
// RelationFlips™ - Stripe Webhook Handler
// CHANGES v1.1.0: Added Early Adopter checkout handling (marks early_adopter=true, grants Standard + 30-day Plus trial)

import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';

// ================================================================
// STRIPE & SUPABASE SETUP
// ================================================================

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
});

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// ================================================================
// ROUTE SEGMENT CONFIG
// ================================================================

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic'; // Never cache webhook responses
export const revalidate = 0; // Disable ISR

// ================================================================
// WEBHOOK HANDLER
// ================================================================

export async function POST(request: NextRequest) {
  try {
    // Get the raw body
    const body = await request.text();
    
    // Get signature from request headers directly
    const signature = request.headers.get('stripe-signature');

    console.log('🔍 Webhook Debug:', {
      hasBody: !!body,
      bodyLength: body.length,
      hasSignature: !!signature,
      allHeaders: Object.fromEntries(request.headers.entries())
    });

    if (!signature) {
      console.error('❌ Missing Stripe signature header');
      console.error('Available headers:', Array.from(request.headers.keys()));
      return NextResponse.json({ error: 'Missing signature' }, { status: 400 });
    }

    // Verify webhook signature
    let event: Stripe.Event;
    try {
      const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!.trim();
      
      event = stripe.webhooks.constructEvent(
        body,
        signature,
        webhookSecret
      );
      
      console.log('✅ Webhook signature verified:', event.type);
    } catch (err) {
      console.error('❌ Webhook signature verification failed:', (err as Error).message);
      return NextResponse.json({ 
        error: 'Invalid signature',
        message: (err as Error).message 
      }, { status: 400 });
    }

    // Handle the event based on type
    switch (event.type) {
      case 'checkout.session.completed':
        return await handleCheckoutCompleted(event);
      
      case 'customer.subscription.created':
      case 'customer.subscription.updated':
        return await handleSubscriptionUpdated(event);
      
      case 'customer.subscription.deleted':
        return await handleSubscriptionDeleted(event);
      
      case 'invoice.payment_succeeded':
        return await handlePaymentSucceeded(event);
      
      case 'invoice.payment_failed':
        return await handlePaymentFailed(event);
      
      default:
        console.log(`ℹ️ Unhandled event type: ${event.type}`);
        return NextResponse.json({ received: true });
    }

  } catch (error) {
    console.error('❌ Stripe webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    );
  }
}

// ================================================================
// EVENT HANDLERS
// ================================================================

async function handleCheckoutCompleted(event: Stripe.Event) {
  const session = event.data.object as Stripe.Checkout.Session;
  console.log(`💳 Processing checkout completion for customer: ${session.customer}`);

  try {
    // Get user ID from metadata
    const userId = session.metadata?.user_id || session.metadata?.clerk_user_id;
    
    if (!userId) {
      console.error('❌ No user ID in session metadata');
      return NextResponse.json({ error: 'No user ID' }, { status: 400 });
    }

    // Get user profile
    const { data: user, error: userError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (userError || !user) {
      console.error('❌ User not found:', userId);
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Determine purchase type
    const productType = session.metadata?.product_type;
    const isSubscription = session.mode === 'subscription';

    if (productType === 'early_adopter') {
      // Early Adopter purchase ($15.99 pre-launch package)
      console.log('🌟 Processing Early Adopter purchase');

      const currentProducts = user.purchased_products || [];
      const updatedProducts = [...new Set([...currentProducts, 'standard'])];

      // Calculate 30-day Plus trial end date
      const plusTrialEnd = new Date();
      plusTrialEnd.setDate(plusTrialEnd.getDate() + 30);

      // Get the next early adopter number
      const { data: maxNumberData } = await supabase
        .from('profiles')
        .select('early_adopter_number')
        .order('early_adopter_number', { ascending: false, nullsFirst: false })
        .limit(1)
        .single();

      const nextNumber = (maxNumberData?.early_adopter_number || 0) + 1;

      await supabase
        .from('profiles')
        .update({
          stripe_customer_id: session.customer as string,
          is_early_adopter: true,
          early_adopter_number: nextNumber,
          early_adopter_joined_at: new Date().toISOString(),
          purchased_products: updatedProducts, // Includes Standard
          plus_trial_ends_at: plusTrialEnd.toISOString(), // 30-day Plus trial
          trial_ends_at: user.trial_ends_at || new Date('2000-01-01').toISOString(),
          updated_at: new Date().toISOString()
        })
        .eq('id', userId);

      console.log(`✅ Early Adopter #${nextNumber} activated for user: ${userId} (Standard + 30-day Plus trial)`);
    } else if (isSubscription) {
      // Plus subscription purchase
      console.log('🚀 Processing Plus subscription');

      const subscription = await stripe.subscriptions.retrieve(session.subscription as string);
      const currentPeriodEnd = new Date(subscription.current_period_end * 1000);

      // ✅ CONSUME TRIALS: Buying Plus consumes BOTH trials
      await supabase
        .from('profiles')
        .update({
          stripe_customer_id: session.customer as string,
          subscription_status: 'plus',
          subscription_ends_at: currentPeriodEnd.toISOString(),
          // Mark Plus trial as consumed (not null - that would make it reusable)
          plus_trial_ends_at: new Date('2000-01-01').toISOString(),
          // Also consume Standard trial since Plus includes Standard
          trial_ends_at: user.trial_ends_at || new Date('2000-01-01').toISOString(),
          updated_at: new Date().toISOString()
        })
        .eq('id', userId);

      console.log(`✅ Plus subscription activated for user: ${userId} (trials consumed)`);
    } else {
      // Standard one-time purchase
      console.log('💎 Processing Standard purchase');

      const currentProducts = user.purchased_products || [];
      const updatedProducts = [...new Set([...currentProducts, 'standard'])];

      // ✅ CONSUME TRIAL: Mark as used (past date), not null
      await supabase
        .from('profiles')
        .update({
          stripe_customer_id: session.customer as string,
          purchased_products: updatedProducts,
          // Mark trial as consumed - past date means "used" but not active
          trial_ends_at: user.trial_ends_at || new Date('2000-01-01').toISOString(),
          updated_at: new Date().toISOString()
        })
        .eq('id', userId);

      console.log(`✅ Standard purchase completed for user: ${userId} (trial consumed)`);
    }

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error('❌ Checkout completion error:', error);
    return NextResponse.json({ error: 'Processing failed' }, { status: 500 });
  }
}

async function handleSubscriptionUpdated(event: Stripe.Event) {
  const subscription = event.data.object as Stripe.Subscription;
  console.log(`🔄 Processing subscription update: ${subscription.id}`);

  try {
    const customer = await stripe.customers.retrieve(subscription.customer as string) as Stripe.Customer;
    
    if (!customer.email) {
      return NextResponse.json({ error: 'No customer email' }, { status: 400 });
    }

    const { data: user } = await supabase
      .from('profiles')
      .select('*')
      .eq('email', customer.email)
      .single();

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const currentPeriodEnd = new Date(subscription.current_period_end * 1000);
    const subscriptionStatus = subscription.status === 'active' ? 'plus' : 
                              subscription.status === 'trialing' ? 'plus' : 
                              'free';

    await supabase
      .from('profiles')
      .update({
        subscription_status: subscriptionStatus,
        subscription_ends_at: currentPeriodEnd.toISOString(),
        updated_at: new Date().toISOString()
      })
      .eq('id', user.id);

    console.log(`✅ Subscription updated for user: ${user.id}, status: ${subscriptionStatus}`);
    return NextResponse.json({ success: true });

  } catch (error) {
    console.error('❌ Subscription update error:', error);
    return NextResponse.json({ error: 'Update failed' }, { status: 500 });
  }
}

async function handleSubscriptionDeleted(event: Stripe.Event) {
  const subscription = event.data.object as Stripe.Subscription;
  console.log(`❌ Processing subscription deletion: ${subscription.id}`);

  try {
    const customer = await stripe.customers.retrieve(subscription.customer as string) as Stripe.Customer;
    
    if (!customer.email) {
      return NextResponse.json({ error: 'No customer email' }, { status: 400 });
    }

    const { data: user } = await supabase
      .from('profiles')
      .select('*')
      .eq('email', customer.email)
      .single();

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Downgrade to Standard (if they have it) or free
    const hasStandard = user.purchased_products?.includes('standard');
    const newStatus = hasStandard ? 'standard' : 'free';

    await supabase
      .from('profiles')
      .update({
        subscription_status: newStatus,
        subscription_ends_at: null,
        updated_at: new Date().toISOString()
      })
      .eq('id', user.id);

    console.log(`✅ Subscription cancelled for user: ${user.id}, downgraded to: ${newStatus}`);
    return NextResponse.json({ success: true });

  } catch (error) {
    console.error('❌ Subscription deletion error:', error);
    return NextResponse.json({ error: 'Deletion failed' }, { status: 500 });
  }
}

async function handlePaymentSucceeded(event: Stripe.Event) {
  const invoice = event.data.object as Stripe.Invoice;
  console.log(`✅ Payment succeeded: ${invoice.id}`);
  
  // Additional payment success logic can be added here
  return NextResponse.json({ success: true });
}

async function handlePaymentFailed(event: Stripe.Event) {
  const invoice = event.data.object as Stripe.Invoice;
  console.log(`❌ Payment failed: ${invoice.id}`);
  
  // Additional payment failure logic can be added here
  return NextResponse.json({ success: true });
}
