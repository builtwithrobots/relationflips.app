# RelationFlips Master Prompt: v4.1.1 → v5.0 Elite

## **Summary:**
Reduced from **11,330 characters** to **~7,200 characters** while keeping all the psychological brilliance and fixing critical technical bugs.

---

## **✅ WHAT WE KEPT (The Gold):**

### 1. **Elaboration Architecture**
- ✓ Elaboration triggers (story requests, process exploration, etc.)
- ✓ Forbidden patterns (yes/no, one-word, binary choices)
- ✓ The 30-second test
- ✓ Autobiographical memory activation
- ✓ Multi-layer answering requirements

### 2. **Quality Rules**
- ✓ Natural conversation momentum
- ✓ Avoid performer pressure
- ✓ Friend tone (NOT therapist)
- ✓ Specific memories over abstract concepts

### 3. **Approved Question Formats**
- ✓ Storytelling prompts
- ✓ Process exploration
- ✓ Comparative analysis
- ✓ Confession prompts
- ✓ Hypothetical deep-dives

### 4. **why_it_matters Variety Rules**
- ✓ Rotation of opening phrases
- ✓ No more than 2 questions starting with same word
- ✓ Foundation-question connection emphasis

### 5. **Final Validation Checklist**
- ✓ All 7 quality checks before submission

---

## **🔧 WHAT WE FIXED (Critical Bugs):**

### 1. **`directed` Field Value** ❌ → ✅
```diff
- "directed": "checked" or null
+ "directed": "true" or ""
```
**Why:** Your code expects the string `"true"`, not `"checked"`. The old value would break directed question detection.

### 2. **Book Fields Marked Optional** ❌ → ✅
```diff
- book_recommendation: Relevant relationship/psychology book title [REQUIRED]
- amazon_link: Valid Amazon URL for the book [REQUIRED]
+ book_recommendation: "[OPTIONAL] Book Title"
+ amazon_link: "[OPTIONAL] https://amazon.com/dp/..."
```
**Why:**
- You're not using these fields in production
- Books come from `foundation_books` table dynamically
- Claude was hallucinating Amazon URLs
- Wasted 20-30% of output tokens

### 3. **why_it_matters Connection Clarified** ⚠️ → ✅
```diff
- Include when the psychological value isn't obvious
+ REQUIRED on every question (20-100 characters)
+ Explain WHY this specific question matters for exploring this foundation
+ Connects question to relationship growth in context of the foundation
```
**Why:** You clarified that `why_it_matters` appears on every card flip and must explain the foundation-question connection, not just general psychological value.

### 4. **Character Count for Directed Questions** 📝 → ✅
```diff
+ character_count: calculate excluding [HOST]/[GUEST] tokens
```
**Why:** Explicit instruction prevents confusion about whether to count placeholder tokens.

---

## **🗑️ WHAT WE REMOVED (Micromanagement):**

### 1. **Percentage Distribution Rules**
```diff
- 40-50% storytelling prompts
- 20-30% process exploration
- 10-15% comparative analysis
- 10-15% confession prompts
- 5-10% hypothetical deep-dives
```
**Why:** Over-constrains Claude's natural creativity. The approved formats guide without forcing rigid percentages.

### 2. **Maximum Limits**
```diff
- Max 2 "rate/scale" questions per batch
- Max 1 "true or false" question per batch
- Max 1 comparison question per batch
- Max 30% questions starting with What/Who/When/Where/Why
```
**Why:** These are helpful guidelines but don't need to be hard limits that trigger validation failures.

### 3. **Formula 74 Requirement**
```diff
- Formula 74 (Describe...) - MANDATORY 1 per batch
```
**Why:** Formulas are already fetched from database and included as inspiration. Forcing specific formulas reduces flexibility.

### 4. **Length Distribution Enforcement**
```diff
- 30% short (35-60 chars)
- 40% medium (60-100 chars)
- 30% long (100-150 chars)
```
**Why:** Replaced with flexible guidance: "Aim for 80-130, but quality > length"

---

## **📊 IMPACT:**

### **Token Savings:**
- **Before:** ~11,330 chars = ~4,000 input tokens per generation
- **After:** ~7,200 chars = ~2,500 input tokens per generation
- **Savings:** ~37% reduction in input token cost

### **Quality Improvement:**
- ✅ Fixes technical bugs that would break directed questions
- ✅ Stops wasting tokens on unused book fields
- ✅ Clarifies why_it_matters purpose (foundation connection)
- ✅ Removes creative constraints while keeping quality guardrails
- ✅ More natural variation in question structure

### **Psychological Depth:**
- ✅ **100% PRESERVED** - All the brilliant elaboration triggers remain
- ✅ Enhanced foundation-question connection emphasis
- ✅ Better why_it_matters variety through rotation rules

---

## **📝 HOW TO USE:**

### **Option 1: Save as New Template (Recommended)**
1. Go to `/rfadmin/question-mgmt` Build tab
2. Click "Save" in the prompt editor
3. Name it: **"RelationFlips Master v5.0 Elite"**
4. Set as default ✓
5. Mark as public ✓

### **Option 2: Update Existing Template**
1. Load "RelationFlips Master v4.1.1"
2. Replace system prompt with v5.0 content
3. Save (overwrites v4.1.1)

### **Option 3: Use Code Default**
Don't select any template in the UI - it will use the simplified `buildSystemPrompt()` we already updated in the code.

---

## **🎯 RECOMMENDED NEXT STEP:**

**Save the v5.0 Elite prompt as the new default template** so:
- ✅ All admin users have access to the improved prompt
- ✅ Technical bugs are fixed for everyone
- ✅ Lower token costs on every generation
- ✅ Better quality through foundation-connection emphasis
- ✅ Still maintains all the psychological depth of v4.1.1

The elite prompt is ready to paste into your UI at:
`/home/user/relationflips.app/docs/prompts/relationflips-master-v5-elite.md`
