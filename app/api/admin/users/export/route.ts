// File: app/api/admin/users/export/route.ts
// Created: 2026-02-15
// Version: 1.0.0
// RelationFlips™ - Admin Users CSV Export API
// Generates a CSV file of user + subscriber data for manual Resend upload

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}

function escapeCSV(value: string | null | undefined): string {
  if (value === null || value === undefined) return '';
  const str = String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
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
    const type = searchParams.get('type') || 'all'; // 'all', 'newsletter', 'resend'

    // Fetch profiles
    const { data: profiles, error: profilesError } = await supabase
      .from('profiles')
      .select('id, email, full_name, relationship_stage, subscription_status, signup_source, is_early_adopter, early_adopter_number, created_at, deleted_at, total_sessions, current_streak, stripe_customer_id, purchased_products')
      .is('deleted_at', null)
      .order('created_at', { ascending: false });

    if (profilesError) {
      return NextResponse.json({ error: 'Failed to fetch profiles' }, { status: 500 });
    }

    // Fetch newsletter subscribers
    const { data: subscribers, error: subscribersError } = await supabase
      .from('newsletter_subscribers')
      .select('clerk_user_id, email, first_name, last_name, is_subscribed, subscribed_at');

    if (subscribersError) {
      return NextResponse.json({ error: 'Failed to fetch subscribers' }, { status: 500 });
    }

    const subscriberMap = new Map(
      (subscribers || []).map(s => [s.clerk_user_id, s])
    );

    // Merge data
    const allUsers = (profiles || []).map(profile => {
      const sub = subscriberMap.get(profile.id);
      return {
        ...profile,
        first_name: sub?.first_name || profile.full_name?.split(' ')[0] || '',
        last_name: sub?.last_name || profile.full_name?.split(' ').slice(1).join(' ') || '',
        newsletter_subscribed: sub?.is_subscribed ?? false,
        newsletter_subscribed_at: sub?.subscribed_at ?? null,
      };
    });

    let csvRows: string[];
    let filename: string;

    if (type === 'resend') {
      // Resend-compatible CSV: just email, first_name, last_name
      // Only newsletter subscribers
      const newsletterUsers = allUsers.filter(u => u.newsletter_subscribed && u.email);
      csvRows = [
        'email,first_name,last_name',
        ...newsletterUsers.map(u =>
          `${escapeCSV(u.email)},${escapeCSV(u.first_name)},${escapeCSV(u.last_name)}`
        ),
      ];
      filename = `resend-contacts-${new Date().toISOString().split('T')[0]}.csv`;
    } else if (type === 'newsletter') {
      // Newsletter subscribers with extra info
      const newsletterUsers = allUsers.filter(u => u.newsletter_subscribed);
      csvRows = [
        'email,first_name,last_name,subscription_status,is_early_adopter,signup_source,subscribed_at,created_at',
        ...newsletterUsers.map(u =>
          [
            escapeCSV(u.email),
            escapeCSV(u.first_name),
            escapeCSV(u.last_name),
            escapeCSV(u.subscription_status),
            u.is_early_adopter ? 'true' : 'false',
            escapeCSV(u.signup_source),
            escapeCSV(u.newsletter_subscribed_at),
            escapeCSV(u.created_at),
          ].join(',')
        ),
      ];
      filename = `newsletter-subscribers-${new Date().toISOString().split('T')[0]}.csv`;
    } else {
      // All users with full data
      csvRows = [
        'email,full_name,first_name,last_name,subscription_status,is_early_adopter,early_adopter_number,newsletter_subscribed,signup_source,relationship_stage,total_sessions,current_streak,has_stripe,purchased_products,created_at',
        ...allUsers.map(u =>
          [
            escapeCSV(u.email),
            escapeCSV(u.full_name),
            escapeCSV(u.first_name),
            escapeCSV(u.last_name),
            escapeCSV(u.subscription_status),
            u.is_early_adopter ? 'true' : 'false',
            escapeCSV(u.early_adopter_number?.toString()),
            u.newsletter_subscribed ? 'true' : 'false',
            escapeCSV(u.signup_source),
            escapeCSV(u.relationship_stage),
            escapeCSV(u.total_sessions?.toString()),
            escapeCSV(u.current_streak?.toString()),
            u.stripe_customer_id ? 'true' : 'false',
            escapeCSV(Array.isArray(u.purchased_products) ? u.purchased_products.join('; ') : ''),
            escapeCSV(u.created_at),
          ].join(',')
        ),
      ];
      filename = `all-users-${new Date().toISOString().split('T')[0]}.csv`;
    }

    const csvContent = csvRows.join('\n');

    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="${filename}"`,
      },
    });
  } catch (error) {
    console.error('Admin users export error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
