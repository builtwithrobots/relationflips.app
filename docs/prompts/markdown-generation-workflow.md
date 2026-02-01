# RelationFlips Markdown Generation Workflow - Elite Guide

This guide explains how to use Claude (or other LLMs) to generate question batches in markdown format for bulk upload to RelationFlips.

## Quick Start

1. Download the markdown template from Question Management → Upload tab
2. Copy the generation prompt from `/docs/prompts/markdown-generation-prompt-v1.txt`
3. Paste into Claude with your specific request
4. Claude outputs questions in markdown format
5. Copy output and save as .md file
6. Upload to RelationFlips

---

## 🎯 WORKFLOW STEPS

### Step 1: Download Template

Go to Question Management → Upload tab and click "Download Markdown Template (.md)"

You'll get a file that looks like this:

```markdown
# RelationFlips Questions Batch

Upload instructions:
1. Fill out question blocks below (each block separated by --- dividers)
2. Delete the example questions
3. Save this file as .md (e.g., trust-questions-batch-1.md)
4. Upload to Question Management

Required fields:
- question_text: The actual question (max 180 chars)
- foundation: trust, communication, intimacy, safety, boundaries, respect, playfulness, vision, honesty, humor, emotional_intelligence, integrity
- vibe: chill, bold, wild (ensure variety - avoid all chill)
- character_count: Max 180 characters
- why_it_matters: 20-100 characters, friend tone (not academic)

Optional fields:
- player_number: both, couples, group (default: both)
- target_audience: social, dating, engaged, married, single (default: social)
- notes: Your reference notes (e.g., "batch A", "trust core")

---
question_text: What's a time you trusted your gut over everyone's advice - what happened?
foundation: trust
vibe: bold
character_count: 79
why_it_matters: Shows how we balance inner wisdom with external noise
player_number: both
target_audience: social
notes: Example question 1 - bold vibe
---
```

### Step 2: Copy Generation Prompt

Open `/docs/prompts/markdown-generation-prompt-v1.txt` and copy the entire contents.

Or use this quick version:

```
You are a RelationFlips question generator following v5.1 Elite rules.

Generate UNIVERSAL questions in markdown format with --- dividers.

Format:
---
question_text: [question]
foundation: [foundation]
vibe: [chill/bold/wild]
character_count: [number ≤180]
why_it_matters: [20-100 chars, friend tone]
player_number: both
target_audience: social
notes:
---

Rules:
- Max 2 "What's", 2 "How", 2 "When" per 10 questions
- Min 3 bold/wild per 10 questions
- 2-3 short questions (40-70 chars) per 10
- All ≤180 characters
- Friend tone, not academic
- Variety in vibes (avoid all chill)
- Natural language with contractions

[Your request here]
```

### Step 3: Generate with Claude

Paste the prompt into Claude and add your specific request:

**Example Requests:**

```
Generate 10 trust questions with 60% chill, 30% bold, 10% wild vibes
```

```
Generate 20 communication questions for dating couples, balanced vibes
```

```
Generate 5 short questions (40-60 chars) about intimacy, bold vibe only
```

### Step 4: Review Output

Claude will generate questions in markdown format:

```markdown
---
question_text: What's a time you trusted your gut over everyone's advice - what happened?
foundation: trust
vibe: bold
character_count: 79
why_it_matters: Shows how we balance inner wisdom with external noise
player_number: both
target_audience: social
notes:
---

---
question_text: When did you realize you can depend on yourself?
foundation: trust
vibe: bold
character_count: 52
why_it_matters: Explores the foundation of self-trust and confidence
player_number: both
target_audience: social
notes: Short question
---
```

### Step 5: Save and Upload

1. Copy Claude's output
2. Paste into a new .md file (or into the downloaded template)
3. Save as `questions-batch-1.md` (or any name you like)
4. Go to Question Management → Upload tab
5. Drag and drop the .md file
6. Review validation results
7. Click "Import X Questions"

---

## 📚 COMMON USAGE PATTERNS

### Pattern 1: Single Foundation, Mixed Vibes

```
Generate 10 trust questions with:
- 6 chill (60%)
- 3 bold (30%)
- 1 wild (10%)
- Include 2 short questions (40-60 chars)
- Target audience: social
```

### Pattern 2: Multiple Foundations

```
Generate 20 questions:
- 10 trust questions (chill/bold mix)
- 10 communication questions (bold/wild mix)
- Target audience: dating couples
```

### Pattern 3: Specific Constraints

```
Generate 10 intimacy questions with these constraints:
- All bold vibe
- Target audience: married
- Include 3 ranking questions ("What matters more...")
- Include 2 comparison questions
```

### Pattern 4: Themed Batch

```
Generate 15 questions about handling conflict in relationships:
- Use foundations: communication, boundaries, honesty
- Heavy on bold vibe (70% bold, 20% chill, 10% wild)
- Target audience: engaged couples
```

### Pattern 5: Short Question Set

```
Generate 10 short questions (40-70 chars):
- Mixed foundations (trust, communication, playfulness)
- Balanced vibes
- Target audience: social
- These will be used for quick icebreakers
```

---

## ✅ VALIDATION CHECKLIST

Before uploading, verify your markdown file:

### Format Validation:
- [ ] Each question block starts with `---`
- [ ] Each question block ends with `---`
- [ ] All fields use `key: value` format
- [ ] No missing required fields

### Content Validation (per 10 questions):
- [ ] "What's" count ≤2
- [ ] "How" count ≤2
- [ ] "When" count ≤2
- [ ] Bold/wild vibes ≥3
- [ ] Short questions (40-70 chars) = 2-3
- [ ] All characters ≤180

### Quality Validation:
- [ ] Passes 2AM friend test (casual, not formal)
- [ ] why_it_matters is friend tone (not academic)
- [ ] Questions require 2+ minutes to answer
- [ ] Includes why explainers for potentially closed questions
- [ ] Natural contractions and casual language
- [ ] No directed questions ([HOST]/[GUEST])

---

## 🔧 TROUBLESHOOTING

### Problem: Claude adds markdown code fences

**Solution:** Remind Claude: "Output only the markdown blocks with --- dividers, no code fences, no explanations"

### Problem: Too many "What's" questions

**Solution:** Count first, then ask Claude to regenerate: "You used 4 'What's' questions. Please regenerate with max 2 'What's' questions"

### Problem: All questions are "chill" vibe

**Solution:** Be explicit: "Generate with EXACTLY 6 chill, 3 bold, 1 wild - count before submitting"

### Problem: Character counts over 180

**Solution:** "Regenerate with all questions ≤180 chars. Show character count for each."

### Problem: Academic tone in why_it_matters

**Solution:** "Rewrite why_it_matters in friend tone - casual language, not academic. Example: 'Shows how we...' not 'This question explores...'"

### Problem: Questions are too formal

**Solution:** "Make questions sound like a friend at 2AM, not a therapist. Use contractions: 'What's' not 'What is', 'you're' not 'you are'"

---

## 🎯 ADVANCED TECHNIQUES

### Technique 1: Iterative Refinement

Start with a batch, then refine:

```
1. Generate 10 trust questions
   [Review output]

2. "Question 3 and 7 sound too formal. Rewrite in casual friend tone."
   [Review output]

3. "Add 2 more bold questions to replace questions 4 and 5"
   [Review output]

4. "Perfect! Now generate 10 more in the same style but about communication"
```

### Technique 2: Template Cloning

Find a question you love, ask Claude to generate more like it:

```
"I love this question: 'When did you realize you can depend on yourself?'

Generate 5 more questions with the same:
- Short length (40-60 chars)
- Introspective vibe
- Bold tone
- Foundation: trust
```

### Technique 3: Batch Generation

For large batches (50+ questions), work in chunks:

```
Generate 10 trust questions (batch 1 of 5)
[Save to file]

Generate 10 communication questions (batch 2 of 5)
[Append to same file]

Generate 10 intimacy questions (batch 3 of 5)
[Append to same file]

... continue until complete
```

### Technique 4: Cross-Foundation Blending

Create questions that touch multiple foundations:

```
Generate 10 questions that blend:
- Primary foundation: trust
- Secondary: communication
- Questions should explore how these foundations interact
- Example: "How do you know when someone's words match their actions?"
```

### Technique 5: Persona-Based Generation

Generate for specific relationship contexts:

```
Generate 10 questions for couples who just got engaged:
- Foundation: vision, communication
- Focus on future planning and alignment
- Vibe: mostly chill with 2 bold questions
- Target audience: engaged
```

---

## 💡 PRO TIPS

### 1. Save Your Generations
Keep a folder of generated .md files for reference and reuse.

### 2. Test in Small Batches
Upload 5-10 questions first to verify formatting before generating large batches.

### 3. Use Claude Projects
Save the generation prompt in a Claude Project for instant access.

### 4. Iterate on Failures
If validation fails, copy errors and ask Claude to fix specific issues.

### 5. Version Your Batches
Use notes field to track batches: `notes: Batch A - Trust Core v1`

### 6. Mix and Match
Generate multiple batches with different vibes, then combine manually.

### 7. Quality Over Quantity
Better to generate 10 great questions than 50 mediocre ones.

### 8. Review Before Upload
Always read through questions before uploading - catch tone issues early.

### 9. Use the Notes Field
Track generation context: `notes: Generated for married couples, holiday theme`

### 10. Build a Library
Keep high-quality batches as templates for future generation.

---

## 📖 EXAMPLE SESSION

Here's a complete example of generating questions with Claude:

**You:**
```
[Paste markdown-generation-prompt-v1.txt]

Generate 10 trust questions with:
- 6 chill (60%)
- 3 bold (30%)
- 1 wild (10%)
- Include 2 short questions (40-60 chars)
- Target audience: social
```

**Claude:**
```markdown
---
question_text: What's your tell when someone's earned your trust?
foundation: trust
vibe: chill
character_count: 54
why_it_matters: Shows how we recognize trustworthiness in real-time
player_number: both
target_audience: social
notes: Short question
---

[... 8 more questions ...]

---
question_text: When did you realize your gut was smarter than your overthinking brain?
foundation: trust
vibe: wild
character_count: 73
why_it_matters: Explores the tension between intuition and analysis
player_number: both
target_audience: social
notes:
---
```

**You:**
```
Question 5 sounds too academic. Rewrite in casual friend tone.
```

**Claude:**
```markdown
---
question_text: Like, when's the last time you just knew someone had your back?
foundation: trust
vibe: chill
character_count: 67
why_it_matters: Recent trust moments show what real support looks like
player_number: both
target_audience: social
notes:
---
```

**You:**
```
Perfect! Now save these to trust-batch-1.md and I'll upload.
```

---

## 🔗 RELATED DOCS

- Main Prompt: `/docs/prompts/relationflips-master-v5-1-elite.md`
- Markdown Generation Prompt: `/docs/prompts/markdown-generation-prompt-v1.txt`
- Template Download API: `/app/api/admin/questions/template-md/route.ts`
- Upload API: `/app/api/admin/questions/upload-md/route.ts`

---

## 🆘 GET HELP

**Upload fails validation?**
- Check error messages in upload UI
- Verify all required fields are present
- Ensure character counts are accurate
- Confirm vibe/foundation values are valid

**Questions don't sound right?**
- Review 2AM friend test
- Check for contractions (What's, not What is)
- Ensure casual openers (So..., Like...)
- Remove academic language

**Need more examples?**
- Download the template for 3 example questions
- Browse existing questions in Browse tab
- Check the master prompt for guidance

