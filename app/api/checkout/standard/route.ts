// File: app/api/checkout/standard/route.ts
// Created: 2025-09-13
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - Standard Purchase Checkout
// CHANGES v1.2.0: Updated to correct test Stripe price ID

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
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

    const { data: user, error: userError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (userError || !user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const hasStandard = user.purchased_products?.includes('standard');
    if (hasStandard) {
      return NextResponse.json({ error: 'You already own RelationFlips Standard' }, { status: 400 });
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
          price: 'price_1S6yaqRFg79lxVdwa7YSyFfG', // Standard price
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${request.headers.get('origin')}/dashboard?purchase=standard&success=true`,
      cancel_url: `${request.headers.get('origin')}/dashboard?purchase=standard&canceled=true`,
      metadata: {
        user_id: userId,
        product_type: 'standard',
        clerk_user_id: userId
      }
    });

    return NextResponse.json({ 
      url: session.url,
      sessionId: session.id 
    });

  } catch (error) {
    console.error('Standard checkout error:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
