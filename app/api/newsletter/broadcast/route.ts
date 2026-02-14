// File: app/api/newsletter/broadcast/route.ts
// Created: 2026-02-14
// Version: 1.0.0
// RelationFlips™ - Newsletter Broadcast API
// Purpose: Send branded newsletter to your Resend audience
//
// ─── HOW TO SEND A NEWSLETTER ───────────────────────────────
// POST /api/newsletter/broadcast
// Headers: { "x-api-key": "<your NEWSLETTER_API_SECRET>" }
// Body:
// {
//   "subject": "This Week: The Science of Better Questions",
//   "headline": "What Makes Great Conversations?",
//   "previewText": "This week: the science of asking better questions",
//   "intro": "Ever wonder why some conversations feel electric?",
//   "sections": [
//     {
//       "heading": "The Art of the Right Question",
//       "body": "Research shows that open-ended questions lead to 3x deeper conversations..."
//     }
//   ],
//   "tips": [
//     { "emoji": "💡", "text": "Ask 'what was the best part of your day?' instead of 'how was your day?'" },
//     { "emoji": "🎯", "text": "Follow up on feelings, not just facts" }
//   ],
//   "quote": {
//     "text": "The quality of your life is the quality of your relationships.",
//     "author": "Tony Robbins"
//   },
//   "ctaText": "Try This Week's Cards",
//   "ctaUrl": "https://relationflips.com/play"
// }
// ────────────────────────────────────────────────────────────

import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { render } from '@react-email/components';
import Newsletter from '@/emails/templates/newsletter';
import type { NewsletterProps } from '@/emails/templates/newsletter';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    // ── Auth: protect with a simple shared secret ──
    const apiKey = request.headers.get('x-api-key');
    if (!process.env.NEWSLETTER_API_SECRET || apiKey !== process.env.NEWSLETTER_API_SECRET) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const audienceId = process.env.RESEND_AUDIENCE_ID;
    if (!audienceId) {
      return NextResponse.json(
        { error: 'RESEND_AUDIENCE_ID is not configured' },
        { status: 500 }
      );
    }

    // ── Parse payload ──
    const body = await request.json();
    const {
      subject,
      headline,
      previewText,
      intro,
      sections,
      tips,
      quote,
      ctaText,
      ctaUrl,
      closing,
    } = body as { subject: string } & NewsletterProps;

    if (!subject) {
      return NextResponse.json(
        { error: 'Missing required field: subject' },
        { status: 400 }
      );
    }

    // ── Render the React Email template to HTML ──
    const html = await render(
      Newsletter({
        headline,
        previewText,
        intro,
        sections,
        tips,
        quote,
        ctaText,
        ctaUrl,
        closing,
      })
    );

    // ── Send via Resend Broadcast ──
    // Resend will automatically substitute {{{RESEND_UNSUBSCRIBE_URL}}} in the HTML
    const { data, error } = await resend.emails.send({
      from: 'RelationFlips <newsletter@relationflips.com>',
      to: audienceId,      // Resend audience ID sends to all contacts
      subject,
      html,
    });

    if (error) {
      console.error('Resend broadcast error:', error);
      return NextResponse.json(
        { error: 'Failed to send broadcast', details: error },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Newsletter broadcast sent',
      id: data?.id,
    });
  } catch (error) {
    console.error('Broadcast error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
