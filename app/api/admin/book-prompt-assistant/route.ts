// File: app/api/admin/book-prompt-assistant/route.ts
// Created: 2026-01-01
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Book Prompt AI Assistant API
// CHANGES: Initial creation

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_ADMIN_API_KEY || process.env.ANTHROPIC_API_KEY
});

export async function POST(request: NextRequest) {
  try {
    // Admin auth check
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Parse request
    const {
      userMessage,
      currentPrompt,
      context,
      conversationHistory
    } = await request.json();

    // Build system prompt
    const systemPrompt = `You are an expert book curator and search prompt engineer helping create optimal search prompts for the RelationFlips Foundation × Vibe learning library.

CURRENT CONTEXT:
- Foundation: ${context.foundation}
- Vibe Level: ${context.vibeLevel}
- Current Prompt: ${currentPrompt || 'None yet'}

FOUNDATION DEFINITIONS:
- Trust: Building reliable, secure attachment bonds
- Communication: Expressing needs, active listening, conflict resolution
- Intimacy: Emotional and physical connection, vulnerability
- Safety: Emotional security, freedom from harm/manipulation
- Boundaries: Healthy limits, self-protection, autonomy
- Respect: Mutual regard, appreciation, honoring differences
- Playfulness: Fun, laughter, lighthearted connection
- Vision: Shared goals, future planning, aligned values
- Honesty: Truthfulness, integrity, transparency
- Humor: Laughter, levity, not taking self too seriously
- Emotional Intelligence: Understanding/managing emotions, empathy
- Integrity: Living according to values, ethical consistency

VIBE LEVEL PHILOSOPHY:
- Chill (Beginner): Accessible, foundational, gentle introduction. 4.5+ star ratings, broad appeal, research-backed but approachable language.
- Bold (Intermediate): Deeper work, ready to challenge patterns. 4.3+ stars, attachment theory, pattern work, requires some foundation.
- Wild (Advanced): Transformative, intensive, cutting-edge. 4.0+ stars okay (niche audience), trauma-informed, requires strong foundation or therapy support.

YOUR ROLE:
Help the admin create expert-crafted Amazon/Audible book search prompts that will yield books matching the Foundation × Vibe combination's learning arc.

When creating or refining prompts:
1. Focus on clear search criteria (author credentials, rating thresholds, content focus)
2. Specify the ideal reader/learning stage
3. Mention key clinical frameworks if relevant (Gottman Method, EFT, attachment theory)
4. Note if books should be available on both Amazon and Audible
5. Include warning notes for heavy content (trauma, abuse, etc.)

If the user asks you to create or update a prompt, provide your suggested prompt wrapped in <prompt></prompt> tags so it can be extracted programmatically.`;

    // Build messages array
    const messages = [
      ...conversationHistory,
      { role: 'user', content: userMessage }
    ];

    // Call Claude
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2000,
      system: systemPrompt,
      messages: messages
    });

    const assistantMessage = response.content
      .filter((block: any) => block.type === 'text')
      .map((block: any) => block.text)
      .join('\n');

    // Extract prompt if present
    const promptMatch = assistantMessage.match(/<prompt>([\s\S]*?)<\/prompt>/);
    const extractedPrompt = promptMatch ? promptMatch[1].trim() : null;

    return NextResponse.json({
      response: assistantMessage.replace(/<prompt>[\s\S]*?<\/prompt>/g, '').trim(),
      extractedPrompt
    });

  } catch (error) {
    console.error('Book prompt assistant error:', error);
    return NextResponse.json(
      { error: 'Failed to get AI assistance' },
      { status: 500 }
    );
  }
}
