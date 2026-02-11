// File: app/api/admin/fix-early-adopter/route.ts
// Created: 2026-02-11
// Version: 1.0.0
// Temporary endpoint to manually set early adopter status after webhook failure

import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST() {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get user profile
    const { data: user } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Get the next early adopter number
    const { data: maxNumberData } = await supabase
      .from('profiles')
      .select('early_adopter_number')
      .order('early_adopter_number', { ascending: false, nullsFirst: false })
      .limit(1)
      .single();

    const nextNumber = (maxNumberData?.early_adopter_number || 0) + 1;

    // Calculate 30-day Plus trial end date
    const plusTrialEnd = new Date();
    plusTrialEnd.setDate(plusTrialEnd.getDate() + 30);

    const currentProducts = user.purchased_products || [];
    const updatedProducts = [...new Set([...currentProducts, 'standard'])];

    // Update user profile
    const { error } = await supabase
      .from('profiles')
      .update({
        is_early_adopter: true,
        early_adopter_number: nextNumber,
        early_adopter_joined_at: new Date().toISOString(),
        purchased_products: updatedProducts,
        plus_trial_ends_at: plusTrialEnd.toISOString(),
        updated_at: new Date().toISOString()
      })
      .eq('id', userId);

    if (error) {
      console.error('Failed to update user:', error);
      return NextResponse.json({ error: 'Update failed' }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: `Early Adopter #${nextNumber} status activated!`,
      early_adopter_number: nextNumber,
      plus_trial_ends_at: plusTrialEnd.toISOString()
    });

  } catch (error) {
    console.error('Error setting early adopter status:', error);
    return NextResponse.json({ error: 'Failed to process' }, { status: 500 });
  }
}
