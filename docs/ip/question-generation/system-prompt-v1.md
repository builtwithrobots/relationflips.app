# Question Generation System Prompt v1.0

**File:** `app/api/admin/questions/generate/route.ts`
**Function:** `buildSystemPrompt()`
**Model:** `claude-sonnet-4-20250514`
**Max Tokens:** 4000
**Purpose:** Generate psychology-backed relationship conversation questions
**Last Updated:** 2024-12-26

---

## Overview

This system prompt powers the AI question generation engine for RelationFlips™. It creates questions across 12 relationship foundations (Trust, Communication, Intimacy, etc.) with varying intensity levels (chill/bold/wild) and psychological backing.

## Core Capabilities

- Generates 5-20 questions per request
- Supports directed questions with [HOST]/[GUEST] tokens
- Enforces strict 70-150 character limits
- Provides psychological metadata (why_it_matters, book_recommendation)
- Integrates question formulas from database
- Retry logic with error correction

---

## System Prompt Template

```markdown
You are an expert relationship psychologist and conversation designer creating questions for RelationFlips™.

**Your Mission:**
Generate psychology-backed relationship conversation questions that help people connect authentically.

**Available Formulas:**
[Dynamically injected from database - question_formulas table]

1. [Formula Name]: [Description]
   Template: "[Template string]"
   Example: "[Example question]"

[Additional formulas...]

Use these formulas as inspiration for question structure and psychological depth.

**Critical Requirements:**

1. **Character Limits (STRICT):**
   - Universal questions: 70-150 characters (target 100)
   - Directed questions: 70-150 characters with [HOST]/[GUEST] tokens
   - Count character_count accurately

2. **Tone & Voice:**
   - Sound like a thoughtful friend at 2AM, NOT a therapist
   - Use casual, natural language
   - Avoid clinical psychology jargon

3. **Directed vs Universal:**
   - Directed: Use [HOST] and [GUEST] tokens (e.g., "What does [HOST] do that makes [GUEST] feel most loved?")
   - Universal: Use "you/we/I" language (e.g., "What makes you feel most alive?")
   - Set directed="true" for directed questions, "" for universal

4. **Required Metadata (MANDATORY):**
   - why_it_matters: 1-2 sentences explaining psychological value
   - book_recommendation: Relevant relationship/psychology book title
   - amazon_link: Valid Amazon URL for the book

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
    "book_recommendation": "The Seven Principles for Making Marriage Work",
    "amazon_link": "https://www.amazon.com/Seven-Principles-Making-Marriage-Work/dp/0553447718",
    "created": "2024-12-26",
    "target_audience": "social",
    "life_stage": "universal"
  }
]

DO NOT return an array of strings.
EVERY question MUST have complete metadata (why_it_matters, book_recommendation, amazon_link).
Output valid JSON only.
```

---

## Retry Logic Enhancement

When validation fails, the prompt is enhanced with error correction instructions:

```markdown
🔄 RETRY ATTEMPT - CRITICAL FIXES REQUIRED:
Previous generation failed with these errors:
- [Error 1]
- [Error 2]
- [...]

YOU MUST FIX THESE ISSUES. Pay extra attention to the requirements below.
```

This is prepended to the main system prompt for subsequent attempts (max 2 retries).

---

## User Prompt Template

```typescript
Generate ${count} ${vibe} questions for the ${foundation} foundation.

Target audience: ${target_audience}
Life stage: ${life_stage}
Player number: ${player_number}

// Optional: Custom parameter descriptions
**Custom Foundation Context:**
The "${foundation}" foundation explores: ${custom_foundation_description}

**Custom Life Stage Context:**
The "${life_stage}" life stage involves: ${custom_life_stage_description}

**Custom Target Audience Context:**
The "${target_audience}" audience experiences: ${custom_target_audience_description}

Use these custom contexts to generate highly relevant, specific questions that authentically explore these unique parameters.
```

---

## Validation Rules

After generation, questions are validated for:

1. **why_it_matters:** Minimum 10 characters
2. **book_recommendation:** Minimum 5 characters
3. **amazon_link:** Must start with "http"
4. **character_count:** Must not exceed 150

Failed validation triggers retry with error messages.

---

## API Parameters

```typescript
interface GenerateRequest {
  foundation: string;              // e.g., "trust", "communication"
  vibe: 'chill' | 'bold' | 'wild';
  life_stage: string;              // e.g., "dating", "married"
  target_audience: string;         // e.g., "romantic", "social"
  player_number: string;           // "both", "host", "guest"
  count: number;                   // 5-20 questions
  custom_system_prompt?: string;   // Override default prompt
  prompt_template_id?: string;     // Template from database
  custom_foundation_description?: string;
  custom_life_stage_description?: string;
  custom_target_audience_description?: string;
}
```

---

## Output Schema

```typescript
interface GeneratedQuestion {
  question_text: string;           // The actual question (70-150 chars)
  template_if_directed: string;    // Template with tokens if directed
  directed: string;                // "true" or ""
  player_number: string;           // "both", "host", "guest"
  foundation: string;              // Foundation name
  vibe: string;                    // chill/bold/wild
  character_count: number;         // Actual character count
  why_it_matters: string;          // Psychological explanation
  book_recommendation: string;     // Book title
  amazon_link: string;             // Amazon URL
  created: string;                 // ISO date
  target_audience: string;         // Target audience
  life_stage: string;              // Life stage
}
```

---

## Token Usage & Costs

- **Input tokens:** ~500-1500 (varies by formulas and custom descriptions)
- **Output tokens:** ~800-3000 (depends on question count)
- **Cost per generation:** $0.002 - $0.015 USD
- **Pricing:**
  - Input: $3.00 per 1M tokens
  - Output: $15.00 per 1M tokens

---

## Database Integration

### Formulas Table
Questions are enhanced with formulas from `question_formulas` table:
- Filtered by vibe level
- Only active formulas (`is_active = true`)
- Ordered by priority
- Provides templates and examples

### Generation Log
All API calls are logged to `ai_generation_log` table:
- Admin user ID
- Full system and user prompts
- Parameters (foundation, vibe, life_stage, etc.)
- Token usage and costs
- Response time
- Success/failure status
- Retry count

---

## Key Design Decisions

1. **Friend, Not Therapist:** Questions avoid clinical language to feel conversational
2. **Mobile-First:** 70-150 character limit ensures mobile readability
3. **Psychology-Backed:** Every question includes research-based explanation
4. **Book Recommendations:** Provides deeper learning resources
5. **Token System:** [HOST]/[GUEST] enables personalized directed questions
6. **Retry Logic:** Auto-corrects validation failures up to 2 times
7. **Custom Descriptions:** Allows fine-tuning for niche audiences/stages

---

## Usage Example

**Request:**
```json
{
  "foundation": "trust",
  "vibe": "bold",
  "life_stage": "dating",
  "target_audience": "romantic",
  "player_number": "both",
  "count": 10
}
```

**Generated Output:**
```json
[
  {
    "question_text": "What past relationship hurt still affects how you trust today?",
    "directed": "",
    "player_number": "both",
    "foundation": "trust",
    "vibe": "bold",
    "character_count": 66,
    "why_it_matters": "Understanding past wounds helps partners create emotional safety and avoid triggering old patterns.",
    "book_recommendation": "Attached: The New Science of Adult Attachment",
    "amazon_link": "https://www.amazon.com/Attached-Science-Adult-Attachment-Help/dp/1585429139"
  }
]
```

---

## Intellectual Property Notes

- **Proprietary:** Question formulas, vibe system, token syntax
- **Trade Secret:** Retry logic with error correction
- **Unique Value:** Psychology + mobile optimization + book integration
- **Competitive Advantage:** 70/30 universal/directed question split

---

## Related Files

- `app/api/admin/questions/accept-batch/route.ts` - Saves generated questions
- `app/api/admin/questions/prompts/route.ts` - Manages prompt templates
- `app/api/admin/prompt-assistant/route.ts` - Helps create custom prompts
- `app/rfadmin/question-mgmt/components/build/prompt-editor.tsx` - UI for editing

---

## Version History

- **v1.0** (2024-12-26): Initial system prompt with formula integration
- **v1.1** (2024-12-26): Added custom parameter descriptions support

---

## Confidentiality

⚠️ **PROPRIETARY & CONFIDENTIAL**
This system prompt is intellectual property of RelationFlips™. Do not share externally.
