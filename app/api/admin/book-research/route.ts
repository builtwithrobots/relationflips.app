// File: app/api/admin/book-research/route.ts
// Created: 2024-12-29
// Version: 1.4.0
// Last Version: 1.3.0
// RelationFlips™ - AI Book Research Assistant API
// CHANGES v1.4.0: Token optimization - caching, shorter prompt, reduced max_tokens, search limits

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';

interface BookResearchRequest {
  userMessage: string;
  conversationHistory: Array<{
    role: 'user' | 'assistant';
    content: string;
  }>;
}

interface BookData {
  title: string;
  author: string;
  asin: string;
  coverImageUrl?: string;
  rating?: number;
  reviewCount?: number;
  summary?: string;
  audibleAvailable?: boolean;
  audibleAsin?: string;
  whyItMatters?: string;
  reviewSummary?: string;
  suggestedFoundation?: string;
  suggestedVibe?: string;
}

function buildBookResearchSystemPrompt(): string {
  return `Expert book researcher for RelationFlips relationship library.

**12 Foundations:** Trust, Communication, Intimacy, Safety, Boundaries, Respect, Playfulness, Vision, Honesty, Humor, Emotional Intelligence, Integrity

**3 Vibes:** Chill (beginner), Bold (intermediate), Wild (advanced)

**Your job:** Find relationship psychology books on Amazon/Audible that fit Foundation × Vibe combinations.

**DO NOT narrate your search.** No "I'll search..." or "Let me check..." - just present results.

**Response format:**
- Start with book title in **bold**
- Why it fits the Foundation × Vibe
- Key review highlights
- Rating and Audible availability

**End with JSON:**
\`\`\`json
{
  "title": "Book Title",
  "author": "Author Name",
  "asin": "ASIN",
  "coverImageUrl": "url",
  "rating": 4.5,
  "reviewCount": 1000,
  "summary": "brief summary",
  "audibleAvailable": true,
  "audibleAsin": "asin",
  "whyItMatters": "why relevant",
  "reviewSummary": "review themes",
  "suggestedFoundation": "trust",
  "suggestedVibe": "chill"
}
\`\`\`

**Tone:** Enthusiastic expert recommending books to a friend.`;
}

function extractBookDataFromResponse(response: string): BookData | null {
  const jsonMatch = response.match(/```json\n([\s\S]*?)\n```/);
  if (jsonMatch?.[1]) {
    try {
      return JSON.parse(jsonMatch[1].trim()) as BookData;
    } catch (e) {
      console.error('JSON parse error:', e);
    }
  }
  return null;
}

function cleanSearchNarration(text: string): { thinking: string; cleanText: string } {
  const lines = text.split('\n');
  const thinkingLines: string[] = [];
  const contentLines: string[] = [];
  
  const searchPhrases = [
    /^I'll search/i, /^Let me search/i, /^Now let me/i,
    /^I'll look/i, /^Let me check/i, /^I'll check/i,
    /^Searching for/i, /^Looking for/i
  ];
  
  for (const line of lines) {
    const trimmed = line.trim();
    if (searchPhrases.some(p => p.test(trimmed))) {
      thinkingLines.push(trimmed);
    } else if (trimmed) {
      contentLines.push(line);
    }
  }
  
  return {
    thinking: thinkingLines.join(' '),
    cleanText: contentLines.join('\n')
  };
}

export async function POST(request: NextRequest) {
  const startTime = Date.now();

  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden - Admin access required' }, { status: 403 });
    }

    const body: BookResearchRequest = await request.json();
    
    if (!body.userMessage?.trim()) {
      return NextResponse.json({ error: 'User message is required' }, { status: 400 });
    }

    console.log(`[Book Research] Query: "${body.userMessage.substring(0, 50)}..."`);

    const messages = [
      ...(body.conversationHistory || []).map(msg => ({
        role: msg.role,
        content: msg.content
      })),
      {
        role: 'user' as const,
        content: body.userMessage
      }
    ];

    const claudeResponse = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_ADMIN_API_KEY!,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1500,
        temperature: 0.7,
        system: [
          {
            type: 'text',
            text: buildBookResearchSystemPrompt(),
            cache_control: { type: 'ephemeral' }
          }
        ],
        messages: messages,
        tools: [
          {
            type: 'web_search_20250305',
            name: 'web_search',
            max_uses: 3
          }
        ]
      })
    });

    if (!claudeResponse.ok) {
      const errorText = await claudeResponse.text();
      console.error('[Book Research] API error:', errorText);
      return NextResponse.json({ error: 'Failed to get AI response', details: errorText }, { status: 500 });
    }

    const claudeData = await claudeResponse.json();
    
    let fullResponse = claudeData.content
      .filter((block: any) => block.type === 'text')
      .map((block: any) => block.text)
      .join('\n');
    
    console.log(`[Book Research] Tokens: ${claudeData.usage.input_tokens} in / ${claudeData.usage.output_tokens} out`);

    const { thinking, cleanText } = cleanSearchNarration(fullResponse);
    let responseText = cleanText;

    const bookData = extractBookDataFromResponse(responseText);
    
    if (bookData) {
      responseText = responseText.replace(/```json\n[\s\S]*?\n```/, '').trim();
      console.log(`[Book Research] Found: ${bookData.title}`);
    }

    const responseTime = Date.now() - startTime;

    return NextResponse.json({
      thinking: thinking || null,
      response: responseText,
      bookData: bookData,
      metadata: {
        tokensUsed: {
          input: claudeData.usage.input_tokens,
          output: claudeData.usage.output_tokens,
          cacheCreation: claudeData.usage.cache_creation_input_tokens || 0,
          cacheRead: claudeData.usage.cache_read_input_tokens || 0
        },
        responseTime: responseTime,
        hasBookData: !!bookData
      }
    });

  } catch (error: any) {
    console.error('[Book Research] Error:', error);
    return NextResponse.json({ 
      error: 'Internal server error',
      message: error.message || 'Unknown error'
    }, { status: 500 });
  }
}
