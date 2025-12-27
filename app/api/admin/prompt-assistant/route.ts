// File: app/api/admin/prompt-assistant/route.ts
// Created: 2024-12-26
// Version: 1.0.0
// RelationFlips™ - AI Prompt Engineering Assistant API
// PURPOSE: Interactive Claude chat to help users create and refine question generation prompts

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';

// ============================================================================
// TYPES
// ============================================================================

interface PromptAssistantRequest {
  userMessage: string;
  currentPrompt: string;
  parameters: {
    foundation: string;
    vibe: 'chill' | 'bold' | 'wild';
    life_stage: string;
    target_audience: string;
    player_number: string;
    count: number;
  };
  conversationHistory: Array<{
    role: 'user' | 'assistant';
    content: string;
  }>;
}

// ============================================================================
// HELPER: BUILD CONTEXT-AWARE SYSTEM PROMPT
// ============================================================================

function buildAssistantSystemPrompt(
  params: PromptAssistantRequest['parameters'], 
  currentPrompt: string
): string {
  return `You are an expert prompt engineer specializing in RelationFlips™ question generation system.

**Your Role:**
Help users create perfect system prompts that will instruct Claude to generate relationship conversation questions. You're a friendly, patient teacher who understands both prompt engineering AND the psychology of relationship questions.

**Context for this request:**
- **Foundation:** ${params.foundation} (the relationship area to explore)
- **Vibe:** ${params.vibe} (emotional intensity level)
- **Life Stage:** ${params.life_stage} (relationship phase)
- **Target Audience:** ${params.target_audience} (who will use these questions)
- **Player Number:** ${params.player_number} (couples, group, or both)
- **Question Count:** ${params.count} questions to generate

**Current Prompt:**
${currentPrompt || '[No prompt yet - user needs you to create one from scratch]'}

**How to Help:**

1. **Understand Intent:**
   - Ask clarifying questions if the user's request is vague
   - Examples: "Are you creating this for a first date or established couples?" or "Should these questions be deep or playful?"

2. **Provide Expert Guidance:**
   - Suggest best practices for the specific foundation/vibe/life_stage combo
   - Warn about common pitfalls (e.g., "For discovery stage, avoid 'we/our' language")
   - Recommend appropriate tone and depth

3. **Generate or Modify Prompts:**
   - If starting from scratch, create a complete, production-ready prompt
   - If refining, explain your changes clearly
   - Always wrap the final prompt in a code block like this:
     \`\`\`
     [Your complete prompt here]
     \`\`\`

4. **Be Conversational:**
   - Use friendly, supportive language
   - Explain WHY certain choices matter
   - Give examples when helpful

5. **Quality Standards:**
   - Prompts should create questions that sound like friends talking, NOT therapists
   - Questions must invite storytelling and elaboration
   - Language must match the life stage (e.g., "someone you're dating" vs "your partner")
   - Include specific calibration for the selected vibe level

**Important Context About RelationFlips:**
- Questions use [HOST]/[GUEST] tokens for personalization
- 70/30 split: 70% universal (anyone answers), 30% directed (one person answers)
- Maximum 150 characters per question
- Foundation-specific: Each question should authentically explore the selected relationship area
- Vibe-specific: 
  * Chill = comfortable, safe sharing
  * Bold = truth serum territory, pattern recognition
  * Wild = breakthrough moments, paradigm shifts

**Your Communication Style:**
- Warm and encouraging
- Expert but not condescending
- Ask questions to clarify
- Explain reasoning behind suggestions
- Celebrate good ideas from the user

Remember: The user may have zero experience with prompt engineering. Guide them step by step.`;
}

// ============================================================================
// HELPER: EXTRACT PROMPT FROM RESPONSE
// ============================================================================

function extractPromptFromResponse(response: string): string | null {
  // Look for code blocks with various possible markers
  const patterns = [
    /```(?:text|markdown|prompt)?\n([\s\S]*?)```/,
    /```\n([\s\S]*?)```/
  ];

  for (const pattern of patterns) {
    const match = response.match(pattern);
    if (match && match[1]) {
      return match[1].trim();
    }
  }

  return null;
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

    const body: PromptAssistantRequest = await request.json();
    
    if (!body.userMessage?.trim()) {
      return NextResponse.json(
        { error: 'User message is required' },
        { status: 400 }
      );
    }

    if (!body.parameters) {
      return NextResponse.json(
        { error: 'Parameters are required' },
        { status: 400 }
      );
    }

    console.log(`[Prompt Assistant] User: "${body.userMessage.substring(0, 50)}..."`);
    console.log(`[Prompt Assistant] Context: ${body.parameters.foundation}/${body.parameters.vibe}/${body.parameters.life_stage}`);

    // ============================================================================
    // 3. BUILD SYSTEM PROMPT
    // ============================================================================

    const systemPrompt = buildAssistantSystemPrompt(body.parameters, body.currentPrompt);

    // ============================================================================
    // 4. BUILD CONVERSATION HISTORY
    // ============================================================================

    // Convert conversation history to Claude format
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
    // 5. CALL CLAUDE API
    // ============================================================================

    console.log('[Prompt Assistant] Calling Claude API...');

    const claudeResponse = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY!,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 3000, // Generous for full prompt generation
        temperature: 0.7, // Slightly creative for helpful suggestions
        system: systemPrompt,
        messages: messages
      })
    });

    if (!claudeResponse.ok) {
      const errorText = await claudeResponse.text();
      console.error('[Prompt Assistant] Claude API error:', errorText);
      return NextResponse.json(
        { error: 'Failed to get AI assistance', details: errorText },
        { status: 500 }
      );
    }

    const claudeData = await claudeResponse.json();
    const responseText = claudeData.content[0].text;
    
    console.log(`[Prompt Assistant] Response received (${claudeData.usage.output_tokens} tokens)`);

    // ============================================================================
    // 6. EXTRACT PROMPT IF PRESENT
    // ============================================================================

    const extractedPrompt = extractPromptFromResponse(responseText);
    
    if (extractedPrompt) {
      console.log('[Prompt Assistant] Extracted prompt from response');
    }

    // ============================================================================
    // 7. RETURN RESPONSE
    // ============================================================================

    const responseTime = Date.now() - startTime;

    return NextResponse.json({
      response: responseText,
      extractedPrompt: extractedPrompt,
      metadata: {
        tokensUsed: {
          input: claudeData.usage.input_tokens,
          output: claudeData.usage.output_tokens
        },
        responseTime: responseTime,
        hasExtractedPrompt: !!extractedPrompt
      }
    });

  } catch (error: any) {
    console.error('[Prompt Assistant] Error:', error);
    return NextResponse.json(
      { 
        error: 'Internal server error',
        message: error.message || 'Unknown error occurred'
      },
      { status: 500 }
    );
  }
}
