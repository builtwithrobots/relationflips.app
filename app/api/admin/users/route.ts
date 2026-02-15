// File: app/api/admin/users/route.ts
// Created: 2026-02-15
// Version: 1.0.0
// RelationFlips™ - Admin Users API
// Fetches all users from profiles table joined with newsletter_subscribers

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}

export async function GET(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden - Admin access required' }, { status: 403 });
    }

    const supabase = getSupabase();

    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search')?.toLowerCase();

    // Fetch all profiles
    const { data: profiles, error: profilesError } = await supabase
      .from('profiles')
      .select('id, email, full_name, relationship_stage, subscription_status, signup_source, is_early_adopter, early_adopter_number, created_at, deleted_at, total_sessions, current_streak, stripe_customer_id, purchased_products')
      .is('deleted_at', null)
      .order('created_at', { ascending: false });

    if (profilesError) {
      console.error('Error fetching profiles:', profilesError);
      return NextResponse.json({ error: 'Failed to fetch profiles' }, { status: 500 });
    }

    // Fetch all newsletter subscribers
    const { data: subscribers, error: subscribersError } = await supabase
      .from('newsletter_subscribers')
      .select('clerk_user_id, email, first_name, last_name, is_subscribed, subscribed_at');

    if (subscribersError) {
      console.error('Error fetching subscribers:', subscribersError);
      return NextResponse.json({ error: 'Failed to fetch subscribers' }, { status: 500 });
    }

    // Create a map of subscriber data keyed by clerk_user_id
    const subscriberMap = new Map(
      (subscribers || []).map(s => [s.clerk_user_id, s])
    );

    // Merge profiles with subscriber data
    let users = (profiles || []).map(profile => {
      const sub = subscriberMap.get(profile.id);
      return {
        ...profile,
        newsletter_subscribed: sub?.is_subscribed ?? false,
        newsletter_subscribed_at: sub?.subscribed_at ?? null,
      };
    });

    // Apply search filter
    if (search) {
      users = users.filter(u =>
        (u.email && u.email.toLowerCase().includes(search)) ||
        (u.full_name && u.full_name.toLowerCase().includes(search)) ||
        (u.id && u.id.toLowerCase().includes(search))
      );
    }

    // Compute summary counts
    const counts = {
      total: users.length,
      newsletter_subscribed: users.filter(u => u.newsletter_subscribed).length,
      early_adopters: users.filter(u => u.is_early_adopter).length,
      free: users.filter(u => u.subscription_status === 'free' || !u.subscription_status).length,
      standard: users.filter(u => u.subscription_status === 'standard').length,
      plus: users.filter(u => u.subscription_status === 'plus').length,
    };

    return NextResponse.json({ users, counts });
  } catch (error) {
    console.error('Admin users API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
