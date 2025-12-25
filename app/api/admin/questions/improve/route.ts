// File: app/api/admin/questions/improve/route.ts
// Created: 2024-12-25
// Version: 1.0.0
// Last Version: N/A (new file)
// RelationFlips™ - AI Question Improvement API with Multi-Turn Chat

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface ImproveRequest {
  currentQuestion: string;
  isDirected: boolean;
  foundation: string;
  vibe: string;
  lifeStage: string;
  conversationHistory: ChatMessage[];
  userMessage: string;
}

export async function POST(request: NextRequest) {
  try {
    // Authentication
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json(
        { error: 'Forbidden - Admin access required' },
        { status: 403 }
      );
    }

    // Parse request
    const body: ImproveRequest = await request.json();

    // Build system prompt
    const systemPrompt = `You are an expert relationship question writer for RelationFlips™, helping admins refine questions.

**Current Question Context:**
- Question: "${body.currentQuestion}"
- Type: ${body.isDirected ? 'Directed (uses [HOST]/[GUEST] tokens)' : 'Universal'}
- Foundation: ${body.foundation}
- Vibe: ${body.vibe}
- Life Stage: ${body.lifeStage}

**Your Role:**
- Provide conversational, helpful feedback
- Suggest improvements when asked
- Maintain the RelationFlips voice: warm, vulnerable, transformative
- Keep mobile optimization in mind (≤150 chars ideal, ≤100 perfect)

**Output Format:**
When suggesting a revised question, respond with:
1. Brief explanation of changes
2. The improved question

**If suggesting metadata changes:**
- You can recommend different foundation or vibe if appropriate
- Explain why the change makes sense

**Guidelines:**
- Chill vibe: Sunday morning coffee, safe sharing
- Bold vibe: Truth serum territory, pattern recognition
- Wild vibe: 2AM breakthroughs, transformative insights
- Directed questions MUST use [HOST] and/or [GUEST] tokens
- Universal questions work for everyone without personalization

Be concise, helpful, and creative. You're collaborating with an admin to make questions better.`;

    // Build messages
    const messages = [
      ...body.conversationHistory.map(msg => ({
        role: msg.role,
        content: msg.content
      })),
      {
        role: 'user' as const,
        content: body.userMessage
      }
    ];

    // Call Claude API
    const claudeResponse = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY!,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: systemPrompt,
        messages: messages
      })
    });

    if (!claudeResponse.ok) {
      const errorText = await claudeResponse.text();
      throw new Error(`Claude API request failed: ${errorText}`);
    }

    const claudeData = await claudeResponse.json();
    const responseText = claudeData.content[0].text;

    // Try to extract suggestions from response
    const suggestions = extractSuggestions(responseText, body.isDirected);

    return NextResponse.json({
      response: responseText,
      suggestedQuestion: suggestions.question,
      suggestedFoundation: suggestions.foundation,
      suggestedVibe: suggestions.vibe,
      tokens: {
        input: claudeData.usage.input_tokens,
        output: claudeData.usage.output_tokens
      }
    });

  } catch (error: any) {
    console.error('Improve API error:', error);
    return NextResponse.json(
      { error: 'Internal server error', message: error.message },
      { status: 500 }
    );
  }
}

/**
 * Extract suggestions from Claude's response
 * Looks for quoted text or specific patterns
 */
function extractSuggestions(text: string, isDirected: boolean) {
  let question = null;
  let foundation = null;
  let vibe = null;

  // Look for quoted questions (common pattern)
  const quoteMatch = text.match(/"([^"]+)"/);
  if (quoteMatch) {
    question = quoteMatch[1];
  }

  // Look for foundation suggestions
  const foundationMatch = text.match(/foundation[:\s]+(\w+)/i);
  if (foundationMatch) {
    const suggested = foundationMatch[1].toLowerCase();
    const validFoundations = ['trust', 'safety', 'boundaries', 'communication', 'respect', 
                             'intimacy', 'playfulness', 'vision', 'honesty', 'humor',
                             'emotional_intelligence', 'integrity'];
    if (validFoundations.includes(suggested)) {
      foundation = suggested;
    }
  }

  // Look for vibe suggestions
  const vibeMatch = text.match(/vibe[:\s]+(chill|bold|wild)/i);
  if (vibeMatch) {
    vibe = vibeMatch[1].toLowerCase();
  }

  return { question, foundation, vibe };
}
