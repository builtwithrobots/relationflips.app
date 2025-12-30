// File: app/api/admin/book-research/route.ts
// Created: 2024-12-29
// Version: 1.6.0
// Last Version: 1.5.0
// RelationFlips™ - AI Book Research Assistant API
// CHANGES v1.6.0: Added URL detection - uses web_fetch instead of web_search when user pastes Amazon/Audible links (70% cost savings)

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

function buildBookResearchSystemPrompt(hasUrl: boolean): string {
  const baseInstructions = `Expert book researcher for RelationFlips relationship library.

**12 Foundations:** Trust, Communication, Intimacy, Safety, Boundaries, Respect, Playfulness, Vision, Honesty, Humor, Emotional Intelligence, Integrity

**3 Vibes:** Chill (beginner), Bold (intermediate), Wild (advanced)

**DO NOT:**
- Narrate your search ("I'll search...", "Let me check...")
- Put periods or punctuation on their own lines
- Create awkward line breaks mid-sentence`;

  const urlInstructions = hasUrl ? `

**USER PROVIDED URL:** Extract all metadata from the fetched page, then analyze the book for Foundation × Vibe fit.` : '';

  return `${baseInstructions}${urlInstructions}

**Response structure:**

**[Book Title]** by Author Name

## Why This Book for [Foundation] × [Vibe]
- **Foundation Match:** Explain how it addresses the foundation
- **Vibe Match:** Why it fits the vibe level
- **Key Strength:** What makes it the best choice

## What You'll Get
- Main features and content (3-4 bullets max)

## Reader Response
- Star rating and review count if available
- Key themes from reviews

**End with JSON block:**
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
  "whyItMatters": "why relevant to this foundation/vibe",
  "reviewSummary": "review themes",
  "suggestedFoundation": "foundation",
  "suggestedVibe": "vibe"
}
\`\`\`

Keep formatting clean - no orphaned punctuation or weird line breaks.`;
}

function detectBookUrl(message: string): string | null {
  const urlPatterns = [
    /(?:https?:\/\/)?(?:www\.)?amazon\.com\/(?:dp|gp\/product)\/([A-Z0-9]{10})/i,
    /(?:https?:\/\/)?(?:www\.)?audible\.com\/pd\/[^\/]+\/([A-Z0-9]{10})/i,
    /(?:https?:\/\/)?(?:www\.)?amazon\.com\/[^\/]+\/dp\/([A-Z0-9]{10})/i
  ];

  for (const pattern of urlPatterns) {
    const match = message.match(pattern);
    if (match) {
      return match[0];
    }
  }
  return null;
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
    /^Searching for/i, /^Looking for/i, /^I'll fetch/i, /^Fetching/i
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

    // Detect if user provided a URL
    const detectedUrl = detectBookUrl(body.userMessage);
    const hasUrl = !!detectedUrl;

    console.log(`[Book Research] ${hasUrl ? 'URL' : 'Query'}: "${body.userMessage.substring(0, 50)}..."`);
    if (hasUrl) {
      console.log(`[Book Research] Detected URL: ${detectedUrl}`);
    }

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

    // Choose tools based on whether URL was provided
    const tools: any[] = hasUrl ? [
      {
        type: 'web_fetch_20250118',
        name: 'web_fetch'
      }
    ] : [
      {
        type: 'web_search_20250305',
        name: 'web_search',
        max_uses: 3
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
            text: buildBookResearchSystemPrompt(hasUrl),
            cache_control: { type: 'ephemeral' }
          }
        ],
        messages: messages,
        tools: tools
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
    console.log(`[Book Research] Method: ${hasUrl ? 'web_fetch (cost-optimized)' : 'web_search'}`);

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
        hasBookData: !!bookData,
        method: hasUrl ? 'web_fetch' : 'web_search'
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
