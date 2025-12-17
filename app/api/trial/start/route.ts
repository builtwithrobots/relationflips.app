// File: app/api/trial/start/route.ts
// Created: 2024-12-16
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Start 7-Day Trial API Endpoint
// CHANGES: Initial creation - validates eligibility, sets trial_ends_at

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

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

    // Get current user profile
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('id, trial_ends_at, purchased_products')
      .eq('id', userId)
      .single();

    if (profileError || !profile) {
      return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
    }

    // Check if already has Standard purchased
    if (profile.purchased_products?.includes('standard')) {
      return NextResponse.json({ 
        error: 'You already own Standard' 
      }, { status: 400 });
    }

    // Check if trial already used (even if expired)
    if (profile.trial_ends_at) {
      return NextResponse.json({ 
        error: 'Trial already used' 
      }, { status: 400 });
    }

    // Calculate trial end date (7 days from now)
    const trialEndsAt = new Date();
    trialEndsAt.setDate(trialEndsAt.getDate() + 7);

    // Update profile with trial
    const { error: updateError } = await supabase
      .from('profiles')
      .update({
        trial_ends_at: trialEndsAt.toISOString(),
        updated_at: new Date().toISOString()
      })
      .eq('id', userId);

    if (updateError) {
      console.error('Trial activation error:', updateError);
      return NextResponse.json({ 
        error: 'Failed to activate trial' 
      }, { status: 500 });
    }

    console.log(`✅ Trial activated for user ${userId}, expires ${trialEndsAt.toISOString()}`);

    return NextResponse.json({
      success: true,
      trial_ends_at: trialEndsAt.toISOString(),
      message: 'Trial activated successfully'
    });

  } catch (error) {
    console.error('Trial start error:', error);
    return NextResponse.json(
      { error: 'Failed to start trial' },
      { status: 500 }
    );
  }
}
