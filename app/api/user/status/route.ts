// File: app/api/user/status/route.ts
// Created: 2024-12-14
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - User Ownership Status API
// CHANGES v1.2.0: Added is_early_adopter, early_adopter_number, and early_adopter_joined_at fields

import { NextResponse } from 'next/server';
import { auth, clerkClient } from '@clerk/nextjs/server';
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

    // Try to get user profile from database
    let { data: user, error: userError } = await supabase
      .from('profiles')
      .select(`
        id,
        email,
        subscription_status,
        purchased_products,
        subscription_ends_at,
        trial_ends_at,
        plus_trial_ends_at,
        is_early_adopter,
        early_adopter_number,
        early_adopter_joined_at
      `)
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
          purchased_products: [],
          role: 'user',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        .select(`
          id,
          email,
          subscription_status,
          purchased_products,
          subscription_ends_at,
          trial_ends_at,
          plus_trial_ends_at,
          is_early_adopter,
          early_adopter_number,
          early_adopter_joined_at
        `)
        .single();

      if (createError) {
        console.error('Failed to create profile:', createError);
        return NextResponse.json(
          { error: 'Failed to create user profile' },
          { status: 500 }
        );
      }

      user = newUser;
      console.log('Profile created successfully:', user.id);
    }

    // ================================================================
    // OWNERSHIP CALCULATIONS
    // ================================================================

    const now = new Date();
    
    // Standard Ownership
    const hasStandard = user.purchased_products?.includes('standard') || false;
    
    // Plus Ownership (Active subscription OR active Plus trial)
    const hasActiveSubscription = 
      user.subscription_status === 'plus' && 
      (!user.subscription_ends_at || new Date(user.subscription_ends_at) > now);
    
    const hasActivePlusTrial = 
      user.plus_trial_ends_at && new Date(user.plus_trial_ends_at) > now;
    
    const hasPlus = hasActiveSubscription || hasActivePlusTrial;

    // ================================================================
    // TRIAL STATUS CALCULATIONS
    // ================================================================

    // Standard 7-day trial
    const trialEndsAt = user.trial_ends_at ? new Date(user.trial_ends_at) : null;
    const trialActive = trialEndsAt ? trialEndsAt > now : false;
    const trialDaysLeft = trialEndsAt && trialActive 
      ? Math.ceil((trialEndsAt.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
      : 0;

    // Plus 30-day trial (Stripe subscription trial)
    const plusTrialEndsAt = user.plus_trial_ends_at ? new Date(user.plus_trial_ends_at) : null;
    const plusTrialActive = plusTrialEndsAt ? plusTrialEndsAt > now : false;
    const plusTrialDaysLeft = plusTrialEndsAt && plusTrialActive
      ? Math.ceil((plusTrialEndsAt.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
      : 0;

    // ================================================================
    // RESPONSE DATA
    // ================================================================

    return NextResponse.json({
      // Simple boolean flags (backward compatibility)
      hasStandard,
      hasPlus,

      // Detailed ownership data
      purchased_products: user.purchased_products || [],
      subscription_status: user.subscription_status || 'free',
      subscription_ends_at: user.subscription_ends_at,

      // Standard trial (7 days)
      trial_active: trialActive,
      trial_days_left: trialDaysLeft,
      trial_ends_at: user.trial_ends_at,

      // Plus trial (30 days via Stripe)
      plus_trial_active: plusTrialActive,
      plus_trial_days_left: plusTrialDaysLeft,
      plus_trial_ends_at: user.plus_trial_ends_at,

      // Early Adopter status
      is_early_adopter: user.is_early_adopter || false,
      early_adopter_number: user.early_adopter_number,
      early_adopter_joined_at: user.early_adopter_joined_at,

      // User info
      email: user.email,
      user_id: user.id
    });

  } catch (error) {
    console.error('❌ User status error:', error);
    return NextResponse.json(
      { error: 'Failed to get user status' },
      { status: 500 }
    );
  }
}
