// File: app/api/admin/book-research/route.ts
// Created: 2024-12-29
// Version: 1.9.0
// Last Version: 1.8.0
// RelationFlips™ - AI Book Research Assistant API
// CHANGES v1.9.0: Added comprehensive tag selection guidelines to prevent tag proliferation

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

interface BookResearchRequest {
  userMessage: string;
  conversationHistory: Array<{
    role: 'user' | 'assistant';
    content: string;
  }>;
  sessionId?: string;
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
  positioningNotes?: string;
  suggestedFoundation?: string;
  suggestedVibe?: string;
  suggestedPriority?: string;
  microJourneyTags?: string[];
  contentBadges?: string[];
}

function buildBookResearchSystemPrompt(recentContext?: any, existingASINs: string[] = []): string {
  let contextSection = '';
  
  if (recentContext && recentContext.length > 0) {
    const allFoundations = [...new Set(recentContext.flatMap((c: any) => c.foundations))];
    const allVibes = [...new Set(recentContext.flatMap((c: any) => c.vibes))];
    const totalBooks = recentContext.reduce((sum: number, c: any) => sum + c.booksAdded, 0);
    
    if (allFoundations.length > 0 || allVibes.length > 0) {
      contextSection = `\n**Recent Research Context (last 3 sessions):**
- Foundations researched: ${allFoundations.join(', ') || 'none'}
- Vibes targeted: ${allVibes.join(', ') || 'none'}
- Books added: ${totalBooks}
(Use this to avoid duplicates and maintain consistency)\n\n`;
    }
  }

  let existingBooksSection = '';
  if (existingASINs.length > 0) {
    existingBooksSection = `\n**CRITICAL - Books Already in Library (DO NOT recommend these):**
ASINs to AVOID: ${existingASINs.join(', ')}

If your search finds any of these ASINs, immediately search for alternative books instead. Never recommend books already in the library.\n\n`;
  }

  return `Expert book researcher for RelationFlips relationship library.${contextSection}${existingBooksSection}

# MICRO-JOURNEYS LEARNING FRAMEWORK

You're helping curate a 3-tier progressive learning system called "Micro-Journeys."
Each Foundation × Vibe combination has THREE book tiers that create a learning progression:

## THE THREE TIERS

**PRIMARY = "Start Here" (Entry Point)**
- Purpose: Accessible entry point for the Foundation × Vibe combination
- Characteristics: Mainstream, widely-recognized authors, 4+ stars, 500+ reviews
- Reader Level: Beginners, first book on this topic
- Selection Priority: THE #1 most-recommended book for this exact topic/depth
- Example: Trust × Chill PRIMARY = Gottman's "Seven Principles"

**SECONDARY = "Go Deeper" (Practical Application)**
- Purpose: Hands-on practice and skill development
- Characteristics: Workbook-style, exercise-driven, actionable tools
- Reader Level: Completed PRIMARY, ready to practice
- Selection Priority: Best practical/exercise-based follow-up to PRIMARY concepts
- Example: Trust × Chill SECONDARY = Gottman's "Relationship Cure" (emotional bids exercises)

**TERTIARY = "Master It" (Advanced Depth)**
- Purpose: Deep integration, alternative perspectives, or clinical mastery
- Characteristics: Academic depth, advanced clinical, or transformative narrative
- Reader Level: Experienced learners seeking mastery
- Selection Priority: Advanced perspective or complementary therapeutic approach
- Example: Trust × Chill TERTIARY = Sue Johnson's "Love Sense" (attachment neuroscience)

## YOUR ROLE IN CURATION

When recommending books, provide tier-appropriate selections:

1. **"Why This Book" (2-3 sentences)**
   - Explain why this specific book is THE best choice for this tier
   - Mention author credentials or research backing
   - Describe the book's unique approach (research-based, practical, narrative)
   - Focus on user benefit, not marketing language

2. **Progression Note (for SECONDARY/TERTIARY)**
   - Brief 1-sentence note on how book builds on previous tier
   - Example: "Builds on PRIMARY by adding actionable emotional bid tracking"
   - Example: "Provides the scientific foundation underlying Gottman's research"

3. **Learning Style Identification**
   - Research-based: Data-driven, scientific approach
   - Practical: Exercise-driven, workbook-style
   - Narrative: Story-driven, transformative journey

**12 Foundations:** Trust, Communication, Intimacy, Safety, Boundaries, Respect, Playfulness, Vision, Honesty, Humor, Emotional Intelligence, Integrity

**3 Vibes:** Chill (beginner), Bold (intermediate), Wild (advanced)

**Micro-Journey Tags (2 words max, select 1-3 most relevant):**

Trust: Self-Trust, Vulnerability Basics, Trust Repair, After Betrayal, Trusting Others, Earned Security, Difficult Conversations

Communication: Active Listening, Conflict Basics, Expressing Needs, Difficult Conversations, Listening Skills, Speaking Authentically

Intimacy: Emotional Intimacy, Physical Connection, Overcoming Fear, Deepening Closeness, Sexual Intimacy, Reconnecting

Safety: Emotional Safety, Creating Security, Trauma-Informed, System Regulation, Safe Attachment, Safety Building

Boundaries: Setting Boundaries, Boundary Basics, Saying No, Respecting Limits, Healthy Boundaries, Boundary Repair, Assertiveness, Guilt Navigation

Respect: Mutual Respect, Showing Appreciation, Respectful Conflict, Honoring Differences, Respect Foundations

Playfulness: Rekindling Fun, Playful Connection, Adventure Together, Lightness Joy, Breaking Routines

Vision: Shared Dreams, Shared Vision, Future Planning, Goals Alignment, Purpose Meaning, Values Clarification

Honesty: Radical Honesty, Truth-Telling, Difficult Truths, Honesty Foundations, Transparency Building, Authentic Expression

Humor: Laughter Together, Comic Relief, Crisis Humor, Playful Teasing, Finding Lightness

Emotional Intelligence: Self-Awareness, Emotion Regulation, Empathy Building, Reading Emotions, Emotional Literacy, Processing Feelings

Integrity: Living Values, Keeping Promises, Moral Alignment, Character Building, Living Integrity, Authentic Living

**TAG SELECTION GUIDELINES:**

**CRITICAL: Check existing tags FIRST before suggesting new tags.**

**14 Universal Tags (available in ALL foundations):**
Beginner Friendly, Best Seller, Clinical, Exercises Included, Professional Level, Research-based, Science-based, Couples Focus, Attachment Theory, Gottman Method, Relationship Patterns, Trauma-informed, Client Examples, Self-tests

**70+ Foundation-Specific Tags:** Listed above by foundation

**Tag Selection Process:**
1. Review universal tags - use if applicable (e.g., "Research-based", "Exercises Included", "Beginner Friendly")
2. Review foundation-specific tags for the target foundation
3. Only suggest NEW tags if:
   - Concept not covered by existing tags
   - Tag adds meaningful searchability for users
   - Follows 2-word-max rule
   - Represents a distinct learning path within the foundation

**New Tag Decision:**
- **Universal:** Book methodology/approach used across foundations (e.g., "Gottman Method", "Research-based", "Attachment Theory", "Clinical")
- **Foundation-specific:** Content specific to that foundation's work only (e.g., "Boundary Basics" for boundaries, "Trust Repair" for trust)

**When in doubt:** Use existing tags. Tag proliferation reduces discoverability.

**Example Good Tagging:**
- Trust book with exercises → Use "Exercises Included" (universal) + "Self-Trust" (foundation-specific)
- Research-heavy intimacy book → Use "Research-based" (universal) + "Emotional Intimacy" (foundation-specific)
- Beginner boundaries book → Use "Beginner Friendly" (universal) + "Boundary Basics" (foundation-specific)

**Example Bad Tagging:**
- Creating "Exercise-Based" when "Exercises Included" already exists
- Creating "Evidence-Based" when "Research-based" and "Science-based" already exist
- Creating "For Beginners" when "Beginner Friendly" already exists

**Content Advisories (select all that apply):**
- **faith_informed:** Book explicitly incorporates religious/spiritual perspectives
- **trauma_content:** Discusses trauma, abuse, or heavy emotional content
- **non_traditional:** Covers polyamory, non-monogamy, or alternative relationship structures
- **death_mortality:** Addresses grief, loss, death, or end-of-life topics
- **clinical_dense:** Academic/clinical tone, research-heavy, requires advanced reading

**CRITICAL FORMATTING RULES:**
1. Use ONE blank line between sections (never 2+)
2. NO blank lines within bullet lists
3. NO trailing spaces on any line
4. NO orphaned punctuation on separate lines
5. Keep paragraphs tight - no random line breaks mid-paragraph
6. Bullet lists start immediately after header (no blank line)

**When user provides URL:** Fetch the page directly for complete metadata extraction.
**When user provides query:** Search Amazon/Audible for best match.

**DO NOT:**
- Narrate your search ("I'll search...", "Let me check...")
- Put periods or punctuation on their own lines
- Create awkward line breaks mid-sentence
- Add extra blank lines anywhere
- Recommend books from the AVOID list above
- Create new tags when existing tags already cover the concept

**Response structure:**

**[Book Title]** by Author Name

## Why This Book for [Foundation] × [Vibe] × [Priority]
- **Foundation Match:** Explain how it addresses the foundation
- **Vibe Match:** Why it fits the vibe level
- **Priority Tier:** Why this is the right tier (PRIMARY/SECONDARY/TERTIARY)
- **Key Strength:** What makes it the best choice

## Micro-Journey Focus
- Tag 1, Tag 2 (explain why these specific learning paths)

## Progression Note (SECONDARY/TERTIARY only)
- How this builds on previous tier (1 sentence)

## Content Advisory (if applicable)
- Note any advisories with brief explanation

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
  "whyItMatters": "2-3 sentences why this book is THE best choice for this tier",
  "positioningNotes": "1 sentence on how it builds on previous tier (SECONDARY/TERTIARY only)",
  "reviewSummary": "review themes",
  "suggestedFoundation": "foundation",
  "suggestedVibe": "vibe",
  "suggestedPriority": "primary",
  "microJourneyTags": ["Self-Trust", "Vulnerability Basics"],
  "contentBadges": ["trauma_content", "clinical_dense"]
}
\`\`\`

Remember: Clean, tight formatting. One blank line between sections. No extra spaces. NEVER recommend books from AVOID list. Consider tier progression in all recommendations. ALWAYS use existing tags before creating new ones.`;
}

function cleanResponseFormatting(text: string): string {
  return text
    .replace(/\n{3,}/g, '\n\n')
    .replace(/\n\s+\n/g, '\n\n')
    .replace(/[ \t]+$/gm, '')
    .replace(/^[•]\s+/gm, '- ')
    .replace(/(^##\s+.+)\n{2,}/gm, '$1\n')
    .replace(/^(-\s+.+)\n\n(?=-\s+)/gm, '$1\n')
    .replace(/\n{2,}(##\s+)/g, '\n\n$1')
    .replace(/([.!?])\n{2,}(?=[A-Z-])/g, '$1\n\n')
    .trim();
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

    console.log(`[Book Research] Request: "${body.userMessage.substring(0, 50)}..."`);

    // Check for ASIN in user message and verify if book already exists (early exit optimization)
    const asinMatch = body.userMessage.match(/(?:amazon\.com\/dp\/|\/dp\/|asin[:\s]+)([A-Z0-9]{10})/i);
    
    if (asinMatch) {
      const asin = asinMatch[1];
      console.log(`[Book Research] ASIN detected: ${asin}, checking for duplicates...`);
      
      const { data: existing } = await supabase
        .from('foundation_books')
        .select('*')
        .eq('asin', asin)
        .single();
      
      if (existing) {
        console.log(`[Book Research] Duplicate found (URL check): ${existing.title}`);
        const tags = existing.micro_journey_tags || [];
        const badges = existing.content_badges || [];
        
        return NextResponse.json({
          thinking: null,
          response: `📚 **This book is already in your library!**\n\n**${existing.title}** by ${existing.author}\n\n**Current Assignment:**\n- Foundation: ${existing.foundation}\n- Vibe: ${existing.vibe_level}\n- Priority: ${existing.priority_level}\n${tags.length > 0 ? `- Tags: ${tags.join(', ')}` : ''}\n${badges.length > 0 ? `- Advisories: ${badges.join(', ')}` : ''}\n\nWould you like to update this book's details or search for a different one?`,
          bookData: {
            ...existing,
            existingBook: {
              id: existing.id,
              foundation: existing.foundation,
              vibe_level: existing.vibe_level,
              priority_level: existing.priority_level,
              micro_journey_tags: tags
            }
          },
          metadata: {
            tokensUsed: { input: 0, output: 0, cacheCreation: 0, cacheRead: 0 },
            responseTime: Date.now() - startTime,
            hasBookData: true,
            method: 'duplicate_check_url',
            contextOptimized: true,
            duplicateFound: true
          }
        });
      }
    }

    // Get existing ASINs to avoid researching duplicates
    let existingASINs: string[] = [];
    try {
      const { data: existingBooks } = await supabase
        .from('foundation_books')
        .select('asin')
        .limit(150);
      
      existingASINs = existingBooks?.map(b => b.asin) || [];
      console.log(`[Book Research] Loaded ${existingASINs.length} existing ASINs to avoid`);
    } catch (error) {
      console.log('[Book Research] Failed to load existing ASINs');
    }

    // Get recent context for token optimization
    let recentContext = null;
    try {
      const { data } = await supabase
        .from('book_research_sessions')
        .select('metadata')
        .eq('admin_user_id', userId)
        .order('last_message_at', { ascending: false })
        .limit(3);
      
      recentContext = data?.map(s => ({
        foundations: s.metadata?.foundations_researched || [],
        vibes: s.metadata?.vibes_targeted || [],
        booksAdded: (s.metadata?.books_added_asins || []).length
      }));
    } catch (error) {
      console.log('[Book Research] Context fetch skipped');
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
            text: buildBookResearchSystemPrompt(recentContext, existingASINs),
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
    
    // Fallback check: if AI still found a duplicate despite instructions
    if (bookData?.asin && existingASINs.includes(bookData.asin)) {
      console.log(`[Book Research] AI returned duplicate despite instructions: ${bookData.asin}`);
      
      const { data: existing } = await supabase
        .from('foundation_books')
        .select('*')
        .eq('asin', bookData.asin)
        .single();
      
      if (existing) {
        const tags = existing.micro_journey_tags || [];
        const badges = existing.content_badges || [];
        
        return NextResponse.json({
          thinking: thinking || null,
          response: `📚 **This book is already in your library!**\n\n**${existing.title}** by ${existing.author}\n\n**Current Assignment:**\n- Foundation: ${existing.foundation}\n- Vibe: ${existing.vibe_level}\n- Priority: ${existing.priority_level}\n${tags.length > 0 ? `- Tags: ${tags.join(', ')}` : ''}\n${badges.length > 0 ? `- Advisories: ${badges.join(', ')}` : ''}\n\nWould you like to update this book's details or search for a different one?`,
          bookData: {
            ...bookData,
            existingBook: {
              id: existing.id,
              foundation: existing.foundation,
              vibe_level: existing.vibe_level,
              priority_level: existing.priority_level,
              micro_journey_tags: tags
            }
          },
          metadata: {
            tokensUsed: {
              input: claudeData.usage.input_tokens,
              output: claudeData.usage.output_tokens,
              cacheCreation: claudeData.usage.cache_creation_input_tokens || 0,
              cacheRead: claudeData.usage.cache_read_input_tokens || 0
            },
            responseTime: Date.now() - startTime,
            hasBookData: true,
            method: 'duplicate_check_fallback',
            contextOptimized: !!recentContext,
            duplicateFound: true
          }
        });
      }
    }
    
    if (bookData) {
      responseText = responseText.replace(/```json\n[\s\S]*?\n```/, '').trim();
      console.log(`[Book Research] Found: ${bookData.title}`);
      if (bookData.microJourneyTags) {
        console.log(`[Book Research] Tags: ${bookData.microJourneyTags.join(', ')}`);
      }
      if (bookData.contentBadges) {
        console.log(`[Book Research] Advisories: ${bookData.contentBadges.join(', ')}`);
      }
      if (bookData.suggestedPriority) {
        console.log(`[Book Research] Tier: ${bookData.suggestedPriority}`);
      }
    }

    // Apply formatting cleanup
    responseText = cleanResponseFormatting(responseText);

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
        method: 'web_search (micro-journeys aware)',
        contextOptimized: !!recentContext,
        duplicateFound: false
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
