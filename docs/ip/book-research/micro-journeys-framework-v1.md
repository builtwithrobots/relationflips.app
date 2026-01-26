# Micro-Journeys Learning Framework v1.0

**File:** `app/api/admin/book-research/system-prompts/micro-journeys-prompt.ts`
**Type:** Standalone system prompt module
**Purpose:** 3-tier progressive learning framework for book curation
**Last Updated:** 2026-01-03

---

## Overview

The Micro-Journeys framework is a proprietary 3-tier progressive learning system that creates structured book paths across 12 relationship foundations × 3 vibe levels = 36 unique learning journeys.

## Core Concept

Each Foundation × Vibe combination (e.g., Trust × Chill, Communication × Bold) has THREE book tiers that guide readers from beginner to mastery:

1. **PRIMARY = "Start Here"** (Entry Point)
2. **SECONDARY = "Go Deeper"** (Practical Application)
3. **TERTIARY = "Master It"** (Advanced Depth)

---

## The Three Tiers

### PRIMARY = "Start Here" (Entry Point)

**Purpose:** Accessible entry point for the Foundation × Vibe combination

**Characteristics:**
- Mainstream, widely-recognized authors
- 4+ stars minimum
- 500+ reviews
- Broad appeal

**Reader Level:**
- Beginners
- First book on this topic
- No prerequisites needed

**Selection Priority:**
THE #1 most-recommended book for this exact topic/depth

**Example:**
Trust × Chill PRIMARY = Gottman's "The Seven Principles for Making Marriage Work"
- Mainstream bestseller (8,500+ reviews)
- Research-backed foundation
- Accessible language
- Clear entry point for trust work

---

### SECONDARY = "Go Deeper" (Practical Application)

**Purpose:** Hands-on practice and skill development

**Characteristics:**
- Workbook-style content
- Exercise-driven
- Actionable tools and frameworks
- Implementation-focused

**Reader Level:**
- Completed PRIMARY
- Ready to practice concepts
- Wants application over theory

**Selection Priority:**
Best practical/exercise-based follow-up to PRIMARY concepts

**Example:**
Trust × Chill SECONDARY = Gottman's "The Relationship Cure" (emotional bids exercises)
- Builds on "Seven Principles" concepts
- Practical exercises for emotional connection
- Workbook-style format
- Applies trust theory to daily interactions

---

### TERTIARY = "Master It" (Advanced Depth)

**Purpose:** Deep integration, alternative perspectives, or clinical mastery

**Characteristics:**
- Academic depth
- Advanced clinical frameworks
- Transformative narratives
- Neuroscience or research deep-dives

**Reader Level:**
- Experienced learners
- Seeking mastery
- Ready for complexity
- May need therapy support

**Selection Priority:**
Advanced perspective or complementary therapeutic approach

**Example:**
Trust × Chill TERTIARY = Sue Johnson's "Love Sense" (attachment neuroscience)
- Provides scientific foundation underlying Gottman's work
- Attachment theory + neuroscience
- Complementary therapeutic lens (EFT vs. Gottman Method)
- Mastery-level understanding

---

## Curation Guidelines

### When Recommending Books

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

4. **Micro-Journey Tags**
   - Suggest tags like: "research-based", "practical", "narrative", "clinical", "workbook"
   - Foundation-specific tags when relevant
   - Content warning tags: "trauma-focused", "faith-informed", etc.

---

## Book Data Format

```json
{
  "title": "Book Title",
  "author": "Author Name",
  "asin": "ASIN",
  "rating": 4.5,
  "reviewCount": 1234,
  "whyItMatters": "2-3 sentence explanation of why this book is selected for this Foundation × Vibe × Priority tier...",
  "positioningNotes": "Optional: How this builds on the previous tier (SECONDARY/TERTIARY only)",
  "microJourneyTags": ["research-based", "clinical", "gottman-method"],
  "suggestedFoundation": "trust",
  "suggestedVibe": "chill",
  "suggestedPriority": "primary"
}
```

---

## Quality Standards

### Every Book Must:

- Match the Foundation's psychological framework
- Align with Vibe Level depth (Chill/Bold/Wild)
- Fit the Priority tier's learning stage
- Have 4+ stars (exceptions for niche TERTIARY books: 3.5+ okay)
- Be available on Amazon with stable ASIN
- Offer unique value (not redundant with other selections)

### Avoid:

- Pseudoscience or unsubstantiated claims
- Harmful stereotypes or outdated psychology
- Books that are primarily self-promotion vs. therapeutic value
- Generic "relationship advice" without clinical backing

---

## Example Research Scenarios

### Scenario 1: "Find a beginner-friendly trust book"

**Action:**
→ Search for PRIMARY tier books
→ Focus on mainstream, accessible, widely-recommended
→ Suggest: Gottman, Sue Johnson, or similar research-backed authors

**Result:**
"The Seven Principles for Making Marriage Work" by John Gottman
- 4.6 stars, 8,500+ reviews
- Research-backed foundation
- Accessible language
- THE entry point for trust work

---

### Scenario 2: "I need a practical trust workbook"

**Action:**
→ Search for SECONDARY tier books
→ Focus on exercise-driven, actionable content
→ Note how it builds on PRIMARY concepts

**Result:**
"The Relationship Cure" by John Gottman
- Exercise-driven format
- Builds on "Seven Principles" concepts
- Practical emotional bid tracking
- Hands-on application

---

### Scenario 3: "Advanced attachment theory for trust"

**Action:**
→ Search for TERTIARY tier books
→ Focus on clinical depth, neuroscience, or advanced frameworks
→ Suggest books that provide mastery-level understanding

**Result:**
"Love Sense" by Sue Johnson
- Attachment neuroscience
- Complementary to Gottman's research
- EFT (Emotionally Focused Therapy) framework
- Mastery-level depth

---

## Integration

This framework is embedded in the book research system prompt (`buildBookResearchSystemPrompt()`) to guide all book curation decisions.

```typescript
// Example usage in code:
export const MICRO_JOURNEYS_CONTEXT = `
# MICRO-JOURNEYS LEARNING FRAMEWORK
[... full framework text ...]
`;

// Integrated into main prompt:
function buildBookResearchSystemPrompt() {
  return `
    [... existing content ...]

    ${MICRO_JOURNEYS_CONTEXT}

    [... rest of prompt ...]
  `;
}
```

---

## Foundation × Vibe Matrix

The framework creates **36 unique learning paths**:

| Foundation | Chill (Beginner) | Bold (Intermediate) | Wild (Advanced) |
|-----------|------------------|---------------------|-----------------|
| Trust | 3 tiers | 3 tiers | 3 tiers |
| Communication | 3 tiers | 3 tiers | 3 tiers |
| Intimacy | 3 tiers | 3 tiers | 3 tiers |
| Safety | 3 tiers | 3 tiers | 3 tiers |
| Boundaries | 3 tiers | 3 tiers | 3 tiers |
| Respect | 3 tiers | 3 tiers | 3 tiers |
| Playfulness | 3 tiers | 3 tiers | 3 tiers |
| Vision | 3 tiers | 3 tiers | 3 tiers |
| Honesty | 3 tiers | 3 tiers | 3 tiers |
| Humor | 3 tiers | 3 tiers | 3 tiers |
| Emotional Intelligence | 3 tiers | 3 tiers | 3 tiers |
| Integrity | 3 tiers | 3 tiers | 3 tiers |

**Total:** 36 foundations × 3 tiers = **108 curated book positions**

---

## Intellectual Property Notes

- **Proprietary:** 3-tier progressive learning framework
- **Trade Secret:** Tier definitions, selection criteria, progression logic
- **Unique Value:** Foundation × Vibe × Priority matrix (36 × 3 = 108 positions)
- **Competitive Advantage:** Structured learning paths vs. random book recommendations
- **Brand Identity:** "Micro-Journeys" terminology and tier naming ("Start Here", "Go Deeper", "Master It")

---

## Key Design Decisions

1. **3-Tier System:** Balances depth with simplicity (not overwhelming users)
2. **Progressive Learning:** Each tier builds on previous (cohesive journey)
3. **Tier Names:** User-friendly language ("Start Here" vs. "PRIMARY")
4. **Quality Thresholds:** 4+ stars for PRIMARY, relaxed for niche TERTIARY
5. **Learning Styles:** Research/Practical/Narrative identification
6. **Complementary Frameworks:** TERTIARY can introduce alternative therapeutic approaches
7. **Foundation-Specific:** Each foundation has unique tier characteristics

---

## Related Files

- `app/api/admin/book-research/route.ts` - Main implementation
- `app/api/admin/book-research/sessions/*` - Session management
- `app/rfadmin/books/components/build-ai-tab.tsx` - UI integration
- `docs/ip/book-research/system-prompt-v1.md` - Full system prompt documentation

---

## Version History

- **v1.0** (2026-01-03): Initial Micro-Journeys framework definition

---

## Confidentiality

⚠️ **PROPRIETARY & CONFIDENTIAL**
The Micro-Journeys framework is core intellectual property of RelationFlips™. Do not share externally.
