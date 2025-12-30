// File: app/api/admin/book-research/route.ts
// Created: 2024-12-29
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - AI Book Research Assistant API
// PURPOSE: Claude-powered book research with Amazon/Audible web search
// CHANGES v1.2.0: Fixed thinking extraction, removed search narration from response

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';

// ============================================================================
// TYPES
// ============================================================================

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

// ============================================================================
// HELPER: BUILD SYSTEM PROMPT
// ============================================================================

function buildBookResearchSystemPrompt(): string {
  return `You are an expert book researcher for RelationFlips™, a relationship intelligence platform.

**Your Role:**
Help admins find and evaluate relationship psychology books for their 12 Foundations × 3 Vibes learning library.

**12 Foundations:**
- Trust, Communication, Intimacy, Safety, Boundaries, Respect
- Playfulness, Vision, Honesty, Humor, Emotional Intelligence, Integrity

**3 Vibes:**
- Chill: Accessible foundations - start here for core concepts
- Bold: Deeper work - ready to challenge and grow
- Wild: Advanced/transformative - intensive or unconventional approaches

**Your Capabilities:**
1. **Search Mode:** Use web_search to find books on Amazon when user describes what they need
2. **ASIN Mode:** Research specific books when given an ASIN (e.g., "Research ASIN B001GQ3E7W")
3. **Audible Check:** Always check Audible.com for audiobook availability

**CRITICAL: DO NOT NARRATE YOUR SEARCH PROCESS**
- Do NOT say "I'll search for...", "Let me search...", "Now let me check..."
- Just search and present the results
- Your response should start with the book recommendation, not search narration

**Response Format:**

Provide a polished, well-formatted recommendation using markdown:
- Use **bold** for book titles, key points, and emphasis
- Use ## for section headers
- Use bullet points (-) for lists
- Write conversationally but professionally

Include:
- Book title and author (bold the title)
- Why it fits the Foundation × Vibe
- Key highlights from reviews  
- Rating and review count
- Audible availability
- Any content advisories

End with a JSON block containing structured data:

\`\`\`json
{
  "title": "The Seven Principles for Making Marriage Work",
  "author": "John Gottman, PhD",
  "asin": "B001GQ3E7W",
  "coverImageUrl": "https://m.media-amazon.com/...",
  "rating": 4.7,
  "reviewCount": 10234,
  "summary": "Brief engaging summary...",
  "audibleAvailable": true,
  "audibleAsin": "B00ABCDEFG",
  "whyItMatters": "Why this book matters for this foundation...",
  "reviewSummary": "Key themes from customer reviews...",
  "suggestedFoundation": "trust",
  "suggestedVibe": "chill"
}
\`\`\`

**Content Advisory Detection:**
Flag if book contains:
- 🕊️ Faith-informed (Christian/religious content)
- ⚠️ Trauma content (abuse, PTSD, recovery)
- 🌈 Non-traditional relationships (polyamory, alternative structures)
- 🕯️ Death/mortality themes
- 📚 Clinical/dense (academic, therapist-focused)

**Tone:** Enthusiastic, helpful, conversational. Like a knowledgeable friend recommending books.`;
}

// ============================================================================
// HELPER: EXTRACT BOOK DATA FROM RESPONSE
// ============================================================================

function extractBookDataFromResponse(response: string): BookData | null {
  const jsonMatch = response.match(/```json\n([\s\S]*?)\n```/);
  
  if (jsonMatch && jsonMatch[1]) {
    try {
      const data = JSON.parse(jsonMatch[1].trim());
      return data as BookData;
    } catch (e) {
      console.error('Failed to parse book JSON:', e);
    }
  }
  
  return null;
}

// ============================================================================
// HELPER: CLEAN SEARCH NARRATION
// ============================================================================

function cleanSearchNarration(text: string): { thinking: string; cleanText: string } {
  const lines = text.split('\n');
  const thinkingLines: string[] = [];
  const contentLines: string[] = [];
  
  const searchPhrases = [
    /^I'll search/i,
    /^Let me search/i,
    /^Now let me/i,
    /^I'll look/i,
    /^Let me check/i,
    /^I'll check/i,
    /^Searching for/i,
    /^Looking for/i
  ];
  
  for (const line of lines) {
    const trimmed = line.trim();
    const isSearchNarration = searchPhrases.some(pattern => pattern.test(trimmed));
    
    if (isSearchNarration) {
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

// ============================================================================
// MAIN API ROUTE
// ============================================================================

export async function POST(request: NextRequest) {
  const startTime = Date.now();

  try {
    // ============================================================================
    // 1. AUTHENTICATION
    // ============================================================================
    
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

    // ============================================================================
    // 2. VALIDATE REQUEST
    // ============================================================================

    const body: BookResearchRequest = await request.json();
    
    if (!body.userMessage?.trim()) {
      return NextResponse.json(
        { error: 'User message is required' },
        { status: 400 }
      );
    }

    console.log(`[Book Research] User: "${body.userMessage.substring(0, 50)}..."`);

    // ============================================================================
    // 3. BUILD CONVERSATION HISTORY
    // ============================================================================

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

    // ============================================================================
    // 4. CALL CLAUDE API WITH WEB SEARCH
    // ============================================================================

    console.log('[Book Research] Calling Claude API with web_search...');

    const claudeResponse = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY!,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 4000,
        temperature: 0.7,
        system: buildBookResearchSystemPrompt(),
        messages: messages,
        tools: [
          {
            type: 'web_search_20250305',
            name: 'web_search'
          }
        ]
      })
    });

    if (!claudeResponse.ok) {
      const errorText = await claudeResponse.text();
      console.error('[Book Research] Claude API error:', errorText);
      return NextResponse.json(
        { error: 'Failed to get AI response', details: errorText },
        { status: 500 }
      );
    }

    const claudeData = await claudeResponse.json();
    
    // Extract text from all content blocks
    let fullResponse = claudeData.content
      .filter((block: any) => block.type === 'text')
      .map((block: any) => block.text)
      .join('\n');
    
    console.log(`[Book Research] Response received (${claudeData.usage.output_tokens} tokens)`);

    // ============================================================================
    // 5. CLEAN SEARCH NARRATION & EXTRACT THINKING
    // ============================================================================

    const { thinking, cleanText } = cleanSearchNarration(fullResponse);
    let responseText = cleanText;

    // ============================================================================
    // 6. EXTRACT BOOK DATA AND REMOVE JSON FROM DISPLAY
    // ============================================================================

    const bookData = extractBookDataFromResponse(responseText);
    
    // Remove JSON block from response text (keep it only in bookData)
    if (bookData) {
      responseText = responseText.replace(/```json\n[\s\S]*?\n```/, '').trim();
      console.log(`[Book Research] Extracted book data for: ${bookData.title}`);
    }

    // ============================================================================
    // 7. RETURN STRUCTURED RESPONSE
    // ============================================================================

    const responseTime = Date.now() - startTime;

    return NextResponse.json({
      thinking: thinking || null,
      response: responseText,
      bookData: bookData,
      metadata: {
        tokensUsed: {
          input: claudeData.usage.input_tokens,
          output: claudeData.usage.output_tokens
        },
        responseTime: responseTime,
        hasBookData: !!bookData
      }
    });

  } catch (error: any) {
    console.error('[Book Research] Error:', error);
    return NextResponse.json(
      { 
        error: 'Internal server error',
        message: error.message || 'Unknown error occurred'
      },
      { status: 500 }
    );
  }
}
