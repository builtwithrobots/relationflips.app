// File: app/api/webhooks/clerk/route.ts
// Created: 2024-12-10
// Version: 1.1.1
// Last Version: 1.1.0
// RelationFlips™ - Clerk webhook handler with auto-unlock book feature
// CHANGES v1.1.1: Fixed column name from priority to priority_level

import { headers } from 'next/headers';
import { Webhook } from 'svix';
import { WebhookEvent } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const resend = new Resend(process.env.RESEND_API_KEY);

/**
 * Sends a branded welcome email to new users via Resend
 */
async function sendWelcomeEmail(email: string, firstName: string | null) {
  try {
    if (!process.env.RESEND_API_KEY) {
      console.warn('RESEND_API_KEY not set — skipping welcome email');
      return;
    }

    const name = firstName || 'there';

    await resend.emails.send({
      from: 'RelationFlips <notifications@relationflips.com>',
      to: email,
      subject: 'Welcome to RelationFlips — Let\'s Build Stronger Connections',
      html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Welcome to RelationFlips</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f5f5f5; font-family: 'Inter', Arial, sans-serif; color: #333333;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 40px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 560px; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.06);">

          <!-- Header with coral gradient -->
          <tr>
            <td style="background: linear-gradient(135deg, #ff6f61 0%, #ff8a82 50%, #ffd9c0 100%); padding: 40px 32px; text-align: center;">
              <h1 style="margin: 0; font-size: 28px; font-weight: 700; color: #ffffff; letter-spacing: -0.5px;">
                RelationFlips
              </h1>
              <p style="margin: 8px 0 0; font-size: 14px; color: rgba(255,255,255,0.9); font-weight: 400;">
                Transform Your Relationships One Card at a Time
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding: 36px 32px 24px;">
              <h2 style="margin: 0 0 16px; font-size: 22px; font-weight: 600; color: #333333;">
                Hey ${name}, welcome!
              </h2>
              <p style="margin: 0 0 20px; font-size: 15px; line-height: 1.6; color: #525252;">
                You just took the first step toward deeper, more meaningful connections. RelationFlips gives you psychology-backed conversation cards designed to spark real conversations — not small talk.
              </p>

              <!-- What you get box -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #fff5f4; border-radius: 10px; margin-bottom: 24px;">
                <tr>
                  <td style="padding: 24px;">
                    <p style="margin: 0 0 14px; font-size: 15px; font-weight: 600; color: #ff6f61;">
                      Here's what's waiting for you:
                    </p>
                    <table role="presentation" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="padding: 4px 0; font-size: 14px; line-height: 1.5; color: #525252;">
                          &#x2764;&#xFE0F;&nbsp;&nbsp;Starter cards unlocked across all 12 relationship foundations
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 4px 0; font-size: 14px; line-height: 1.5; color: #525252;">
                          &#x1F3AF;&nbsp;&nbsp;VibeCheck™ — adjust conversation intensity in real time
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 4px 0; font-size: 14px; line-height: 1.5; color: #525252;">
                          &#x1F4AC;&nbsp;&nbsp;1,500+ expert-crafted questions for couples &amp; groups
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 4px 0; font-size: 14px; line-height: 1.5; color: #525252;">
                          &#x1F9E0;&nbsp;&nbsp;AI-powered insights that reveal patterns you can't see alone
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- CTA Button -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding: 4px 0 28px;">
                    <a href="https://relationflips.com/play" style="display: inline-block; background-color: #ff6f61; color: #ffffff; text-decoration: none; font-size: 15px; font-weight: 600; padding: 14px 36px; border-radius: 8px;">
                      Start Your First Session
                    </a>
                  </td>
                </tr>
              </table>

              <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #737373;">
                Whether it's date night, a road trip, or a quiet evening in — RelationFlips helps you go deeper with the people who matter most.
              </p>
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="padding: 0 32px;">
              <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 0;" />
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 24px 32px 32px; text-align: center;">
              <p style="margin: 0 0 8px; font-size: 13px; color: #a3a3a3;">
                RelationFlips™ — Psychology-backed relationship intelligence
              </p>
              <p style="margin: 0 0 8px; font-size: 12px; color: #a3a3a3;">
                Questions? Reach us at <a href="mailto:support@relationflips.com" style="color: #2d7d7d; text-decoration: none;">support@relationflips.com</a>
              </p>
              <p style="margin: 0; font-size: 11px; color: #c4c4c4;">
                &#x1F4A1; relationflips.com and <a href="https://relationflips.app" style="color: #2d7d7d; text-decoration: none;"><b>relationflips.app</b></a> are both us — we use both for RelationFlips&#x2122;
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
      `,
    });

    console.log('Welcome email sent to:', email);
  } catch (emailError) {
    // Non-fatal — profile is already created, don't fail the webhook
    console.error('Welcome email error (non-fatal):', emailError);
  }
}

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
      .eq('priority_level', 'primary')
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

    // Send branded welcome email via Resend
    const userEmail = email_addresses[0]?.email_address;
    if (userEmail) {
      await sendWelcomeEmail(userEmail, first_name || null);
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
