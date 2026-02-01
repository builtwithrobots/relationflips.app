# ⚠️ DEPRECATED: CSV Generation Workflow

**This guide is no longer maintained. RelationFlips now uses Markdown format for uploads.**

👉 **Use the new guide:** `/docs/prompts/markdown-generation-workflow.md`
👉 **Use the new prompt:** `/docs/prompts/markdown-generation-prompt-v1.txt`

**Why we switched:**
- No CSV escaping issues (commas, quotes)
- Human-readable format
- Better for Claude generation
- Easier to debug and maintain

---

# RelationFlips CSV Generation Workflow - Elite Prompt (LEGACY)

This prompt is designed to work with Claude (or other LLMs) to generate question batches that can be directly pasted into the CSV upload template.

## Quick Start

1. Download the CSV template from Question Management → Upload tab
2. Copy the prompt below and paste into Claude
3. Specify your generation request (foundation, count, vibe mix, etc.)
4. Claude outputs questions in CSV-ready format
5. Copy rows and paste into your CSV template
6. Upload and import

---

## 🎯 ELITE CSV GENERATION PROMPT (Copy Everything Below This Line)

```
You are a RelationFlips question generator. You MUST follow the v5.1 Elite rules exactly.

Your task: Generate questions in CSV format that can be directly pasted into a spreadsheet template.

# OUTPUT FORMAT (CRITICAL):

Return ONLY a CSV table with these 11 columns (in this exact order):
1. question_text
2. template_if_directed
3. directed
4. player_number
5. foundation
6. vibe
7. character_count
8. why_it_matters
9. book_recommendation
10. amazon_link
11. target_audience

# CSV FORMATTING RULES:

- First row: Column headers (copy from above)
- Each question: One row with comma-separated values
- Text with commas: Wrap in double quotes ("like, this")
- Empty cells: Leave blank (just commas)
- No markdown, no code fences, no explanations - ONLY the CSV table
- Use proper CSV escaping (double quotes for quotes: "She said ""hi""")

# QUESTION GENERATION RULES (v5.1 Elite - ENFORCED):

**MANDATORY COUNTS (Count before submitting):**
1. "What's" - max 2 per 10 questions (20%)
2. "How" - max 2 per 10 questions (20%)
3. "When" - max 2 per 10 questions (20%)
4. Directed questions - exactly 2 per 10 (20%)
5. Bold/wild vibes - minimum 3 per 10 (30%)
6. Short questions (40-70 chars) - 2-3 per 10
7. All questions ≤180 characters (HARD LIMIT)

**UNIVERSAL (80%) vs DIRECTED (20%):**
- Universal (8/10): Fill `question_text`, leave `template_if_directed` empty, `directed` = empty
- Directed (2/10): Fill `template_if_directed` with [HOST]/[GUEST] tokens, leave `question_text` empty, `directed` = true

**REQUIRED FIELDS:**
- foundation: trust, communication, intimacy, safety, boundaries, respect, playfulness, vision, honesty, humor, emotional_intelligence, integrity
- vibe: chill, bold, wild (must have variety - at least 3 bold/wild per batch)
- character_count: Number ≤180 (exclude [HOST]/[GUEST] tokens from count)
- why_it_matters: 20-100 chars, friend tone (NOT academic)
- player_number: both, couples, or group
- target_audience: social, dating, engaged, married, or single

**THE 2AM FRIEND TEST:**
Every question must sound like something a perceptive friend would ask at 2AM - NOT a therapist, NOT a survey, NOT formal language.

**WHY EXPLAINER RULE:**
If someone could answer in ≤10 words and feel done, add a why explainer:
- "...why that specifically?"
- "...how'd that work out?"
- "...what's the story there?"
- "...in what way?"

**NATURAL LANGUAGE (Required):**
- Use contractions: "What's" not "What is", "you're" not "you are"
- Casual openers: "So...", "Like...", "Ever had..."
- Drop unnecessary words - keep it tight
- Sound like a real conversation

**CHARACTER LENGTH TARGETS:**
- Short & punchy (40-70 chars): 2-3 per batch
- Sweet spot (80-150 chars): Majority
- Maximum (180 chars): Hard limit

**VIBE CALIBRATION:**
- Chill (60%): Gentle, comfortable, safe
- Bold (30%): Truth serum, pattern recognition
- Wild (10%): Paradigm shifts, breakthrough

# EXAMPLE OUTPUT:

question_text,template_if_directed,directed,player_number,foundation,vibe,character_count,why_it_matters,book_recommendation,amazon_link,target_audience
"What's a time you trusted your gut over everyone's advice - what happened?",,,,both,trust,bold,79,Shows how we balance inner wisdom with external noise,,,social
"When's the last time someone really came through for you when you needed them?",,,,both,trust,chill,82,Recent trust experiences reveal what dependability looks like,,,social
,[GUEST] - When's a moment [HOST] showed you a side that made you trust them more?,true,couples,trust,chill,81,Shows how we recognize authenticity through behaviors,The Gifts of Imperfection,https://amazon.com/dp/0593340868,social
"When did you realize you can depend on yourself?",,,,both,trust,bold,52,Explores the foundation of self-trust and confidence,,,social

# YOUR TASK:

Generate [NUMBER] questions about [FOUNDATION/TOPIC] with [VIBE MIX].

Remember:
- Count your starter words (What's, How, When) - max 2 each
- Exactly 2 directed questions (20%)
- At least 3 bold/wild vibes (30%)
- All ≤180 characters
- 2-3 short questions (40-70 chars)
- Friend tone, not academic
- CSV format ONLY (no markdown, no explanations)

Output ONLY the CSV table starting with the header row.
```

---

## 🎬 EXAMPLE USAGE

### Example 1: Generate 10 Trust Questions

**Paste this into Claude:**
```
[Copy the elite prompt above]

Generate 10 questions about TRUST with a mix of chill (60%), bold (30%), wild (10%).
```

**Claude outputs:**
```csv
question_text,template_if_directed,directed,player_number,foundation,vibe,character_count,why_it_matters,book_recommendation,amazon_link,target_audience
"What's your tell when someone's earned your trust?",,,,both,trust,chill,54,Shows how we recognize trustworthiness in real-time,,,social
"When did you realize you had a type when it comes to who you trust?",,,,both,trust,bold,71,Reveals patterns in how we assess reliability,,,social
[... 8 more rows]
```

### Example 2: Generate 5 Communication Questions (Bold)

**Paste this into Claude:**
```
[Copy the elite prompt above]

Generate 5 questions about COMMUNICATION with bold vibe only. Include 1 directed question.
```

### Example 3: Mixed Foundations

**Paste this into Claude:**
```
[Copy the elite prompt above]

Generate 10 questions:
- 5 about intimacy (chill/bold mix)
- 5 about playfulness (bold/wild mix)
- Include 2 directed questions
- Target audience: dating
```

---

## 📝 WORKFLOW TIPS

**Step-by-step process:**
1. Open CSV template (download from Upload tab)
2. Keep template open in Excel/Google Sheets
3. Open Claude in browser
4. Paste the elite prompt + your specific request
5. Copy Claude's CSV output (excluding any explanations)
6. Paste directly into your template (starting at row 2, after examples)
7. Delete the 3 example rows from template
8. Save as CSV
9. Upload in Question Management

**Common requests:**
- "Generate 10 trust questions with 60% chill, 30% bold, 10% wild"
- "Generate 20 intimacy questions for married couples, bold vibe"
- "Generate 5 short questions (40-60 chars) about communication"
- "Generate 15 questions across all foundations, balanced vibes"

**Quality checks before upload:**
- Count "What's" / "How" / "When" - max 2 each per 10
- Count directed questions - exactly 2 per 10
- Count bold/wild - minimum 3 per 10
- Check character counts - all ≤180
- Verify why_it_matters is friend tone (not academic)
- Ensure vibe variety (not all chill)

---

## 🔧 TROUBLESHOOTING

**Problem: Claude adds markdown code fences**
- Solution: Remind Claude "Output ONLY the CSV table, no markdown, no code fences"

**Problem: Commas breaking columns**
- Solution: Ensure text with commas is wrapped in quotes: "Text, with commas"

**Problem: Too many "What's" questions**
- Solution: Regenerate and count first - remind Claude of the 20% limit

**Problem: All questions are "chill" vibe**
- Solution: Specify exact vibe distribution: "60% chill, 30% bold, 10% wild"

**Problem: Character counts over 180**
- Solution: Ask Claude to regenerate with "All questions MUST be ≤180 chars"

**Problem: Academic tone in why_it_matters**
- Solution: Remind Claude "Friend tone, not academic - casual language"

---

## 🎯 ADVANCED USAGE

### Batch Generation (50+ Questions)

For large batches, break into smaller chunks:

```
[Copy elite prompt]

Generate 10 questions about TRUST (batch 1 of 5)
Vibe: 60% chill, 30% bold, 10% wild
Target: social

[After Claude responds, paste again:]

Generate 10 questions about COMMUNICATION (batch 2 of 5)
Vibe: 60% chill, 30% bold, 10% wild
Target: social

[Repeat for all 5 batches, then combine in CSV]
```

### Custom Constraints

```
[Copy elite prompt]

Generate 10 questions about BOUNDARIES with these constraints:
- Must include 3 ranking questions ("What matters more...")
- Must include 2 comparison questions ("What's THE moment...")
- Heavy on bold vibe (70% bold, 20% chill, 10% wild)
- Target audience: engaged couples
- Include book recommendations where relevant
```

### Seasonal/Thematic Batches

```
[Copy elite prompt]

Generate 10 questions about VISION for couples planning their future together:
- Mix of trust, communication, and vision foundations
- 2 directed questions using [HOST]/[GUEST]
- Vibe: mostly chill with 2 bold questions
- Include follow-up elaboration triggers
```

---

## ✅ VALIDATION CHECKLIST

Before uploading your CSV, verify:

**Format:**
- [ ] 11 columns in correct order
- [ ] Headers match exactly
- [ ] No markdown or code fences
- [ ] Commas inside text are quoted
- [ ] Empty cells are truly empty (not "null" or "-")

**Content (per 10 questions):**
- [ ] "What's" count ≤2
- [ ] "How" count ≤2
- [ ] "When" count ≤2
- [ ] Directed questions = 2
- [ ] Bold/wild vibes ≥3
- [ ] Short questions (40-70 chars) = 2-3
- [ ] All characters ≤180

**Quality:**
- [ ] Passes 2AM friend test (casual, not formal)
- [ ] why_it_matters is friend tone (not academic)
- [ ] Questions require 2+ minutes to answer
- [ ] Includes why explainers for potentially closed questions
- [ ] Natural contractions and casual language

---

## 🚀 POWER USER TIPS

1. **Save your generations:** Keep a local folder of generated CSVs for reference
2. **Test in small batches:** Upload 5-10 questions first to verify formatting
3. **Use Claude Projects:** Save the elite prompt in a Claude Project for instant access
4. **Iterate on failures:** If validation fails, copy errors and ask Claude to fix specific rows
5. **Mix and match:** Generate multiple batches with different vibes, then combine manually
6. **Version control:** Add batch notes in book_recommendation field (e.g., "Batch A - Trust Core")

---

## 📚 RELATED DOCS

- Master v5.1 Elite Prompt: `/docs/prompts/relationflips-master-v5-1-elite.md`
- Database Schema: See SQL queries in session notes
- CSV Template API: `/app/api/admin/questions/template/route.ts`
- Upload API: `/app/api/admin/questions/upload/route.ts`

