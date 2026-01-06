// File: app/api/webhooks/clerk/route.ts
// Created: 2024-12-10
// Version: 1.1.0
// Last Version: 1.0.1
// RelationFlips™ - Clerk webhook handler with auto-unlock book feature
// CHANGES v1.1.0: Added auto-unlock of first primary book per foundation on user creation

import { headers } from 'next/headers';
import { Webhook } from 'svix';
import { WebhookEvent } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

/**
 * Unlocks the first (highest-rated) primary book from each foundation for a new user
 * This gives users immediate value and creates FOMO for locked books
 */
async function unlockStarterBooks(userId: string) {
  try {
    // Get the top-rated primary book from each foundation
    const { data: topBooks, error: booksError } = await supabase
      .from('foundation_books')
      .select('id, foundation, title')
      .eq('priority', 'primary')
      .order('foundation', { ascending: true })
      .order('rating', { ascending: false, nullsFirst: false });

    if (booksError) {
      console.error('Error fetching starter books:', booksError);
      return;
    }

    if (!topBooks || topBooks.length === 0) {
      console.log('No starter books found to unlock');
      return;
    }

    // Get one book per foundation (highest rated)
    const uniqueFoundations = new Set<string>();
    const booksToUnlock = topBooks.filter(book => {
      if (uniqueFoundations.has(book.foundation)) {
        return false;
      }
      uniqueFoundations.add(book.foundation);
      return true;
    });

    // Unlock these books for the user
    const unlockRecords = booksToUnlock.map(book => ({
      user_id: userId,
      book_id: book.id,
      unlock_source: 'auto_unlock_signup',
      unlocked_at: new Date().toISOString()
    }));

    const { error: unlockError } = await supabase
      .from('user_unlocked_books')
      .insert(unlockRecords);

    if (unlockError) {
      console.error('Error unlocking starter books:', unlockError);
    } else {
      console.log(`Successfully unlocked ${booksToUnlock.length} starter books for user ${userId}`);
    }
  } catch (error) {
    console.error('Exception in unlockStarterBooks:', error);
  }
}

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
    const { id, email_addresses, first_name, last_name, image_url } = evt.data;
    
    // Create profile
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

    // Auto-unlock starter books (first primary book from each foundation)
    await unlockStarterBooks(id);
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
