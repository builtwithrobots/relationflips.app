// File: app/api/user/status/route.ts
// Created: 2024-12-14
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - User Ownership Status API
// Returns hasStandard and hasPlus flags for pricing page conditional rendering

import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET() {
  try {
    // Check authentication
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Get user profile from database
    const { data: user, error: userError } = await supabase
      .from('profiles')
      .select(`
        id,
        subscription_status,
        purchased_products,
        subscription_ends_at,
        plus_trial_ends_at
      `)
      .eq('id', userId)
      .single();

    if (userError || !user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Calculate ownership flags
    const now = new Date();
    
    // Has Standard: Owns it via purchase
    const hasStandard = user.purchased_products?.includes('standard') || false;
    
    // Has Plus: Active subscription OR active Plus trial
    const hasActiveSubscription = 
      user.subscription_status === 'plus' && 
      (!user.subscription_ends_at || new Date(user.subscription_ends_at) > now);
    
    const hasActivePlusTrial = 
      user.plus_trial_ends_at && new Date(user.plus_trial_ends_at) > now;
    
    const hasPlus = hasActiveSubscription || hasActivePlusTrial;

    // Return ownership status
    return NextResponse.json({
      hasStandard,
      hasPlus
    });

  } catch (error) {
    console.error('❌ User status error:', error);
    return NextResponse.json(
      { error: 'Failed to get user status' },
      { status: 500 }
    );
  }
}
