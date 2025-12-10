// File: app/api/webhooks/clerk/route.ts
// Created: 2024-12-10
// Version: 1.0.1
// Last Version: 1.0.0
// RelationFlips™ - Clerk webhook handler for user sync (Next.js 16 fix)

import { headers } from 'next/headers';
import { Webhook } from 'svix';
import { WebhookEvent } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;

  if (!WEBHOOK_SECRET) {
    return new Response('Missing webhook secret', { status: 500 });
  }

  const headerPayload = await headers();
  const svix_id = headerPayload.get('svix-id');
  const svix_timestamp = headerPayload.get('svix-timestamp');
  const svix_signature = headerPayload.get('svix-signature');

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response('Missing svix headers', { status: 400 });
  }

  const payload = await req.json();
  const body = JSON.stringify(payload);

  const wh = new Webhook(WEBHOOK_SECRET);
  let evt: WebhookEvent;

  try {
    evt = wh.verify(body, {
      'svix-id': svix_id,
      'svix-timestamp': svix_timestamp,
      'svix-signature': svix_signature,
    }) as WebhookEvent;
  } catch (err) {
    console.error('Webhook verification failed:', err);
    return new Response('Invalid signature', { status: 400 });
  }

  const eventType = evt.type;

  if (eventType === 'user.created') {
    const { id, email_addresses, first_name, last_name, image_url, unsafe_metadata } = evt.data;

    const { error } = await supabase.from('profiles').insert({
      id,
      email: email_addresses[0]?.email_address || '',
      full_name: `${first_name || ''} ${last_name || ''}`.trim() || null,
      avatar_url: image_url || null,
      email_verified: email_addresses[0]?.verification?.status === 'verified',
      relationship_stage: 'single',
      role: 'user',
      preferences: {},
      signup_source: 'direct',
      subscription_status: 'free',
      daily_card_limit: 20,
      cards_used_today: 0,
      trend_analyses_used_this_month: 0,
      terms_version: 'v1.0-2025',
      plus_terms_version: '1.0',
      current_streak: 0,
      longest_streak: 0,
      total_sessions: 0,
      purchased_products: [],
    });

    if (error) {
      console.error('Failed to create profile:', error);
      return new Response('Database error', { status: 500 });
    }
  }

  if (eventType === 'user.updated') {
    const { id, email_addresses, first_name, last_name, image_url } = evt.data;

    const { error } = await supabase
      .from('profiles')
      .update({
        email: email_addresses[0]?.email_address || '',
        full_name: `${first_name || ''} ${last_name || ''}`.trim() || null,
        avatar_url: image_url || null,
        email_verified: email_addresses[0]?.verification?.status === 'verified',
        updated_at: new Date().toISOString(),
      })
      .eq('id', id);

    if (error) {
      console.error('Failed to update profile:', error);
      return new Response('Database error', { status: 500 });
    }
  }

  if (eventType === 'user.deleted') {
    const { id } = evt.data;

    const { error } = await supabase
      .from('profiles')
      .update({
        deleted_at: new Date().toISOString(),
      })
      .eq('id', id!);

    if (error) {
      console.error('Failed to soft delete profile:', error);
      return new Response('Database error', { status: 500 });
    }
  }

  return new Response('Success', { status: 200 });
}
