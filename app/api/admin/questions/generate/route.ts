// File: app/api/admin/questions/generate/route.ts
// Created: 2024-12-26
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - AI Question Generation API
// CHANGES: Added support for custom parameter descriptions in question generation

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { auth, currentUser } from '@clerk/nextjs/server';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// ============================================================================
// TYPES
// ============================================================================

interface GenerateRequest {
  foundation: string;
  vibe: 'chill' | 'bold' | 'wild';
  life_stage: string;
  target_audience: string;
  player_number: string;
  count: number;
  custom_system_prompt?: string;
  prompt_template_id?: string;
  custom_foundation_description?: string;
  custom_life_stage_description?: string;
  custom_target_audience_description?: string;
}

interface GeneratedQuestion {
  question_text: string;
  template_if_directed: string;
  directed: string | null;
  player_number: string;
  foundation: string;
  vibe: string;
  character_count: number;
  why_it_matters: string; // REQUIRED - appears on every card flip, explains foundation-question connection
  book_recommendation?: string; // Optional - stored but not used in production
  amazon_link?: string; // Optional - not used in production
  created: string;
  target_audience: string;
  life_stage: string;
}

// ============================================================================
// HELPER: FETCH FORMULAS FROM DATABASE
// ============================================================================

async function fetchFormulas(vibe: string) {
  const { data, error } = await supabase
    .from('question_formulas')
    .select('*')
    .eq('vibe', vibe)
    .eq('is_active', true)
    .order('priority', { ascending: true });

  if (error) {
    console.error('Formula fetch error:', error);
    return [];
  }

  return data || [];
}

// ============================================================================
// HELPER: BUILD SYSTEM PROMPT
// ============================================================================

function buildSystemPrompt(formulas: any[], isRetry: boolean = false, previousErrors: string[] = []): string {
  const formulaList = formulas.map((f, idx) => 
    `${idx + 1}. ${f.formula_name}: ${f.formula_description}\n   Template: "${f.formula_template}"\n   Example: "${f.example_question}"`
  ).join('\n\n');

  let retryInstructions = '';
  if (isRetry) {
    retryInstructions = `
🔄 RETRY ATTEMPT - CRITICAL FIXES REQUIRED:
Previous generation failed with these errors:
${previousErrors.map(e => `- ${e}`).join('\n')}

YOU MUST FIX THESE ISSUES. Pay extra attention to the requirements below.
`;
  }

  return `You are an expert relationship psychologist and conversation designer creating questions for RelationFlips™.

${retryInstructions}

**Your Mission:**
Generate ${formulas.length > 0 ? 'psychology-backed' : ''} relationship conversation questions that help people connect authentically.

${formulas.length > 0 ? `**Available Formulas:**
${formulaList}

Use these formulas as inspiration for question structure and psychological depth.` : ''}

**Critical Requirements:**

1. **Character Guidelines:**
   - Aim for 80-130 characters as a sweet spot
   - Don't sacrifice quality for length - a powerful 60-char question beats a padded 100-char one
   - Directed questions with [HOST]/[GUEST] tokens count the same way
   - Track character_count accurately

2. **Tone & Voice:**
   - Sound like a thoughtful friend at 2AM, NOT a therapist
   - Use casual, natural language
   - Avoid clinical psychology jargon
   - Prioritize emotional resonance over perfect structure

3. **Directed vs Universal:**
   - Directed: Use [HOST] and [GUEST] tokens (e.g., "What does [HOST] do that makes [GUEST] feel most loved?")
   - Universal: Use "you/we/I" language (e.g., "What makes you feel most alive?")
   - Set directed="true" for directed questions, "" for universal

4. **Required Metadata:**
   - why_it_matters: REQUIRED on every question (20-100 characters)
   - Explain WHY this specific question matters for exploring this foundation
   - Connect the question to relationship growth in context of the foundation
   - Keep it conversational (friend tone, not clinical)

5. **Vibe Guidelines:**
   - chill: Comfortable, easy conversation starters
   - bold: Honest, moderately vulnerable topics
   - wild: Transformative, deep vulnerability required

**Output Format:**
Return ONLY a valid JSON array of objects. No markdown, no code fences, no explanations.

[
  {
    "question_text": "What tradition from your family do you want to keep?",
    "template_if_directed": "",
    "directed": "",
    "player_number": "both",
    "foundation": "trust",
    "vibe": "chill",
    "character_count": 55,
    "why_it_matters": "Family traditions reveal core values and create connection through shared heritage.",
    "created": "2024-12-26",
    "target_audience": "social",
    "life_stage": "universal"
  }
]

DO NOT return an array of strings.
EVERY question MUST include why_it_matters explaining the foundation-question connection.
Focus on crafting resonant questions with clear psychological insight.`;
}

// ============================================================================
// HELPER: BUILD USER PROMPT WITH CUSTOM DESCRIPTIONS
// ============================================================================

function buildUserPrompt(params: GenerateRequest): string {
  let basePrompt = `Generate ${params.count} ${params.vibe} questions for the ${params.foundation} foundation.

Target audience: ${params.target_audience}
Life stage: ${params.life_stage}
Player number: ${params.player_number}`;

  // Add custom parameter descriptions when present
  const customContext: string[] = [];
  
  if (params.custom_foundation_description) {
    customContext.push(`**Custom Foundation Context:**
The "${params.foundation}" foundation explores: ${params.custom_foundation_description}`);
  }
  
  if (params.custom_life_stage_description) {
    customContext.push(`**Custom Life Stage Context:**
The "${params.life_stage}" life stage involves: ${params.custom_life_stage_description}`);
  }
  
  if (params.custom_target_audience_description) {
    customContext.push(`**Custom Target Audience Context:**
The "${params.target_audience}" audience experiences: ${params.custom_target_audience_description}`);
  }

  if (customContext.length > 0) {
    basePrompt += '\n\n' + customContext.join('\n\n');
    basePrompt += '\n\nUse these custom contexts to generate highly relevant, specific questions that authentically explore these unique parameters.';
  } else {
    basePrompt += '\n\nCreate engaging, psychology-backed questions that match the ' + params.vibe + ' vibe intensity.';
  }

  return basePrompt;
}

// ============================================================================
// HELPER: VALIDATE METADATA
// ============================================================================

function validateMetadata(questions: GeneratedQuestion[]): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  questions.forEach((q, idx) => {
    // Warn if character count is excessive (soft limit)
    if (q.character_count > 180) {
      errors.push(`Question ${idx + 1}: excessively long (${q.character_count} chars) - consider trimming`);
    }

    // why_it_matters is REQUIRED - appears on every card flip
    if (!q.why_it_matters || q.why_it_matters.length < 20) {
      errors.push(`Question ${idx + 1}: why_it_matters is required (20+ chars) - explain why this question matters for exploring this foundation`);
    }

    // Ensure required fields exist
    if (!q.question_text && !q.template_if_directed) {
      errors.push(`Question ${idx + 1}: must have either question_text or template_if_directed`);
    }
  });

  return {
    valid: errors.length === 0,
    errors
  };
}

// ============================================================================
// HELPER: CALCULATE COST
// ============================================================================

function calculateCost(inputTokens: number, outputTokens: number): number {
  const INPUT_COST_PER_1M = 3.00;
  const OUTPUT_COST_PER_1M = 15.00;
  
  return (inputTokens / 1_000_000 * INPUT_COST_PER_1M) + (outputTokens / 1_000_000 * OUTPUT_COST_PER_1M);
}

// ============================================================================
// CLAUDE API CALL WITH RETRY LOGIC
// ============================================================================

async function callClaudeWithRetry(
  systemPrompt: string,
  userPrompt: string,
  params: GenerateRequest,
  formulas: any[],
  maxRetries: number = 2
): Promise<{
  questions: GeneratedQuestion[];
  tokensUsed: { input: number; output: number };
  totalCost: number;
  retriesUsed: number;
}> {
  let allTokensUsed = { input: 0, output: 0 };
  let totalCost = 0;
  let retriesUsed = 0;
  let lastError: string[] = [];

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const isRetry = attempt > 0;
    
    if (isRetry) {
      retriesUsed++;
      console.log(`🔄 RETRY ${attempt}/${maxRetries}`);
      systemPrompt = buildSystemPrompt(formulas, true, lastError);
    }

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY!,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 4000,
        system: systemPrompt,
        messages: [{ role: 'user', content: userPrompt }]
      })
    });

    if (!response.ok) {
      throw new Error(`Claude API failed: ${await response.text()}`);
    }

    const data = await response.json();
    const responseText = data.content[0].text;
    const tokensUsed = {
      input: data.usage.input_tokens,
      output: data.usage.output_tokens
    };

    allTokensUsed.input += tokensUsed.input;
    allTokensUsed.output += tokensUsed.output;
    totalCost += calculateCost(tokensUsed.input, tokensUsed.output);

    // Parse JSON
    let questions: GeneratedQuestion[];
    try {
      let cleanJSON = responseText.trim().replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      const parsed = JSON.parse(cleanJSON);
      
      if (!Array.isArray(parsed)) {
        throw new Error(`Response is not array. Got: ${typeof parsed}`);
      }

      questions = parsed.map((q: any) => ({
        question_text: q.question_text || "",
        template_if_directed: q.template_if_directed || "",
        directed: q.directed === 'true' ? 'true' : null,
        player_number: q.player_number || "both",
        foundation: q.foundation || params.foundation,
        vibe: q.vibe || params.vibe,
        character_count: parseInt(q.character_count) || 0,
        why_it_matters: q.why_it_matters || "",
        book_recommendation: q.book_recommendation || "",
        amazon_link: q.amazon_link || "",
        created: q.created || new Date().toISOString().split('T')[0],
        target_audience: q.target_audience || params.target_audience,
        life_stage: q.life_stage || params.life_stage
      }));
    } catch (error: any) {
      throw new Error(`JSON parse failed: ${error.message}`);
    }

    // Validate
    const validation = validateMetadata(questions);
    if (validation.valid) {
      return { questions, tokensUsed: allTokensUsed, totalCost, retriesUsed };
    }

    lastError = validation.errors;
    if (attempt === maxRetries) {
      throw new Error(`Validation failed after ${maxRetries} retries:\n${validation.errors.join('\n')}`);
    }
  }

  throw new Error('Unexpected error in retry logic');
}

// ============================================================================
// MAIN API ROUTE
// ============================================================================

export async function POST(request: NextRequest) {
  const startTime = Date.now();

  try {
    // Auth
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await currentUser();
    if (user?.publicMetadata?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Validate
    const params: GenerateRequest = await request.json();
    const required = ['foundation', 'vibe', 'life_stage', 'target_audience', 'player_number', 'count'];
    for (const field of required) {
      if (!params[field as keyof GenerateRequest]) {
        return NextResponse.json({ error: `Missing: ${field}` }, { status: 400 });
      }
    }

    if (!['chill', 'bold', 'wild'].includes(params.vibe)) {
      return NextResponse.json({ error: 'Invalid vibe' }, { status: 400 });
    }

    if (params.count < 5 || params.count > 20) {
      return NextResponse.json({ error: 'Count must be 5-20' }, { status: 400 });
    }

    // Log custom parameters if present
    if (params.custom_foundation_description) {
      console.log(`[Custom Foundation] ${params.foundation}: ${params.custom_foundation_description}`);
    }
    if (params.custom_life_stage_description) {
      console.log(`[Custom Life Stage] ${params.life_stage}: ${params.custom_life_stage_description}`);
    }
    if (params.custom_target_audience_description) {
      console.log(`[Custom Target Audience] ${params.target_audience}: ${params.custom_target_audience_description}`);
    }

    // Fetch formulas
    const formulas = await fetchFormulas(params.vibe);
    
    // Build prompts
    const systemPrompt = params.custom_system_prompt || buildSystemPrompt(formulas);
    const userPrompt = buildUserPrompt(params);

    // Generate
    const { questions, tokensUsed, totalCost, retriesUsed } = await callClaudeWithRetry(
      systemPrompt,
      userPrompt,
      params,
      formulas,
      2
    );

    const responseTime = Date.now() - startTime;

    // Log to database
    const { data: logEntry, error: logError } = await supabase
      .from('ai_generation_log')
      .insert({
        admin_user_id: userId,
        prompt_template_id: params.prompt_template_id || null,
        system_prompt: systemPrompt,
        user_prompt: userPrompt,
        foundation: params.foundation,
        vibe: params.vibe,
        life_stage: params.life_stage,
        target_audience: params.target_audience,
        player_number: params.player_number,
        questions_requested: params.count,
        questions_generated: questions.length,
        questions_accepted: 0,
        claude_model: 'claude-sonnet-4-20250514',
        tokens_used_input: tokensUsed.input,
        tokens_used_output: tokensUsed.output,
        generation_cost_usd: totalCost,
        api_response_time_ms: responseTime,
        generation_status: 'completed'
      })
      .select()
      .single();

    if (logError || !logEntry?.id) {
      throw new Error(`DB logging failed: ${logError?.message}`);
    }

    return NextResponse.json({
      success: true,
      generation_id: logEntry.id,
      questions,
      metadata: {
        tokens_used: tokensUsed,
        cost_usd: totalCost,
        response_time_ms: responseTime,
        formulas_used: formulas.length,
        model: 'claude-sonnet-4-20250514',
        retries_used: retriesUsed,
        validation_passed: true
      }
    });

  } catch (error: any) {
    console.error('Generation error:', error);
    
    // Log error
    try {
      await supabase.from('ai_generation_log').insert({
        admin_user_id: (await auth()).userId || 'unknown',
        generation_status: 'failed',
        error_message: error.message,
        api_response_time_ms: Date.now() - startTime,
        system_prompt: '',
        user_prompt: '',
        foundation: 'unknown',
        vibe: 'chill',
        claude_model: 'claude-sonnet-4-20250514'
      });
    } catch {}

    return NextResponse.json({
      error: 'Generation failed',
      message: error.message
    }, { status: 500 });
  }
}
