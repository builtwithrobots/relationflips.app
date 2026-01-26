# RelationFlips™ Intellectual Property Documentation

**Purpose:** Central repository for all AI prompts, system prompts, and proprietary frameworks
**Classification:** PROPRIETARY & CONFIDENTIAL
**Last Updated:** 2026-01-26

---

## Overview

This directory contains documentation for all Claude AI system prompts and proprietary frameworks used in RelationFlips™. These prompts represent core intellectual property and competitive advantages.

⚠️ **CONFIDENTIAL:** Do not share these prompts externally or use them outside of RelationFlips™ without explicit authorization.

---

## Table of Contents

### 1. Question Generation

AI-powered question generation system for relationship conversation prompts.

- **[Question Generation System Prompt v1.0](./question-generation/system-prompt-v1.md)**
  - File: `app/api/admin/questions/generate/route.ts`
  - Model: claude-sonnet-4-20250514
  - Purpose: Generate psychology-backed relationship questions
  - Features: Formula integration, retry logic, metadata validation
  - Key IP: 70/30 universal/directed split, [HOST]/[GUEST] token system

---

### 2. Book Research & Curation

AI-powered book research assistant with Micro-Journeys learning framework.

- **[Book Research System Prompt v1.9](./book-research/system-prompt-v1.md)**
  - File: `app/api/admin/book-research/route.ts`
  - Model: claude-sonnet-4-20250514
  - Purpose: AI book research with web search capabilities
  - Features: Web search (3 max), prompt caching, duplicate detection
  - Key IP: Micro-Journeys 3-tier framework, 70+ tag taxonomy

- **[Micro-Journeys Learning Framework v1.0](./book-research/micro-journeys-framework-v1.md)**
  - File: `app/api/admin/book-research/system-prompts/micro-journeys-prompt.ts`
  - Type: Standalone framework module
  - Purpose: 3-tier progressive learning system (PRIMARY → SECONDARY → TERTIARY)
  - Key IP: Foundation × Vibe × Priority matrix (36 × 3 = 108 curated positions)

- **[Book Prompt Assistant v1.0](./book-research/book-prompt-assistant-v1.md)**
  - File: `app/api/admin/book-prompt-assistant/route.ts`
  - Model: claude-sonnet-4-20250514
  - Purpose: Interactive assistant to create Amazon/Audible search prompts
  - Key IP: Vibe-calibrated rating thresholds, clinical framework awareness

---

### 3. Prompt Engineering Assistants

Interactive AI assistants that help admins create and refine system prompts.

- **[Question Prompt Engineering Assistant v1.0](./prompt-engineering/question-prompt-assistant-v1.md)**
  - File: `app/api/admin/prompt-assistant/route.ts`
  - Model: claude-sonnet-4-20250514
  - Purpose: Help create/refine question generation prompts
  - Features: Conversational teaching, code block extraction
  - Key IP: Foundation × Vibe × Life Stage calibration framework

---

### 4. VibeCheck™ Technology

Proprietary real-time intensity adjustment system for conversation sessions.

- **[VibeCheck™ Technology v1.0](./vibecheck/vibecheck-technology-v1.md)**
  - Type: Core product technology (not AI, but major IP)
  - Purpose: Real-time conversation intensity switching (Chill/Bold/Wild)
  - Features: Pre-load architecture, shared index model, zero-latency switching
  - Key IP:
    - Shared index across all 3 vibes (patent potential)
    - Pre-load + instant switch pattern (unique architecture)
    - Orchestrated 2.5s animation sequence (animation masking)
    - Vibe-aware anti-stale algorithm (contextual tracking)
    - Pile randomization with visual feedback
  - Files: 14 implementation files, ~3500+ lines
  - Patent Status: Trade secret (pending formal filing)

---

## AI Models Used

All prompts currently use:
- **Model:** `claude-sonnet-4-20250514`
- **API Version:** `2023-06-01`
- **Provider:** Anthropic

### Token Budgets by Route

| Route | Max Tokens | Typical Input | Typical Output | Temperature |
|-------|-----------|---------------|----------------|-------------|
| Question Generation | 4000 | 500-1500 | 800-3000 | 1.0 (default) |
| Book Research | 1500 | 800-2000 | 500-1200 | 0.7 |
| Question Prompt Assistant | 3000 | 800-1500 | 500-2000 | 0.7 |
| Book Prompt Assistant | 2000 | 500-1000 | 300-1500 | 1.0 (default) |

---

## Core Intellectual Property

### 1. Question Generation Framework

**Proprietary Elements:**
- 70/30 universal/directed question split
- [HOST]/[GUEST] token personalization system
- Character limit optimization (70-150 chars for mobile)
- "Friend not therapist" tone framework
- Vibe intensity calibration (chill/bold/wild)
- Formula-based question templates

**Trade Secrets:**
- Retry logic with error correction
- Metadata validation rules
- Foundation-specific tone guidelines
- Life stage language adaptation

---

### 2. Micro-Journeys Learning Framework

**Proprietary Elements:**
- 3-tier progressive system (PRIMARY → SECONDARY → TERTIARY)
- Foundation × Vibe × Priority matrix (108 curated positions)
- Tier naming: "Start Here", "Go Deeper", "Master It"
- Learning style classification (research/practical/narrative)
- Progression awareness between tiers

**Trade Secrets:**
- Tier-specific selection criteria
- Quality thresholds (4.5+ / 4.3+ / 4.0+ stars)
- Tag proliferation prevention system
- 70+ foundation-specific tags + 14 universal tags

---

### 3. Prompt Engineering Meta-System

**Proprietary Elements:**
- Conversational teaching framework for non-experts
- Foundation × Vibe × Life Stage calibration
- Context-aware prompt generation
- Code block extraction patterns

**Trade Secrets:**
- Parameter-specific guidance logic
- Common pitfall warnings
- Tone calibration for different combinations

---

## Database Integration

### Tables Used

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| `ai_generation_log` | Track all question generation API calls | prompts, tokens, costs, status |
| `prompt_templates` | Store reusable question generation prompts | name, system_prompt, life_stage |
| `book_prompt_templates` | Store reusable book search prompts | name, foundation, vibe_level |
| `question_formulas` | Formula library for question patterns | formula_template, vibe, priority |
| `foundation_books` | Curated book library | asin, foundation, vibe, priority |
| `prompt_starters` | Quick-access prompt suggestions | category, label, prompt |

---

## Cost Analysis

### Question Generation
- **Average cost per generation:** $0.002 - $0.015 USD
- **Pricing:** Input $3/1M tokens, Output $15/1M tokens
- **Typical usage:** 500-1500 input + 800-3000 output tokens
- **Retry impact:** 2x-3x cost on validation failures

### Book Research
- **Average cost per search:** $0.003 - $0.008 USD
- **Web search:** 3 max uses per conversation (cost included)
- **Prompt caching:** Reduces input tokens by 40-60% on subsequent messages
- **Typical usage:** 800-2000 input + 500-1200 output tokens

### Prompt Assistants
- **Average cost per message:** $0.002 - $0.008 USD
- **Temperature 0.7:** Slightly creative for helpful suggestions
- **Multi-turn:** Cost accumulates with conversation history

---

## Security & Access Control

### Authentication
- All AI routes require Clerk authentication
- Admin role verification required
- User ID logged with every API call

### API Keys
- `ANTHROPIC_API_KEY` - Main production key
- `ANTHROPIC_ADMIN_API_KEY` - Optional separate admin key
- Keys stored in Vercel environment variables
- Never committed to version control

### Audit Trail
- All generations logged to `ai_generation_log` table
- Full prompt text preserved for auditing
- Token usage and costs tracked
- Success/failure status recorded

---

## Competitive Advantages

### vs. Generic Question Generators
1. **Foundation Framework:** 12 research-backed relationship principles
2. **Vibe System:** 3-level intensity calibration (chill/bold/wild)
3. **Token Personalization:** [HOST]/[GUEST] for directed questions
4. **Mobile Optimization:** 150-character limit enforcement
5. **Psychology Backing:** Every question includes why_it_matters + book recommendation

### vs. Generic Book Recommendation Systems
1. **Micro-Journeys:** Progressive 3-tier learning paths
2. **Foundation × Vibe Matrix:** 36 unique combinations with tier-aware curation
3. **Tag Taxonomy:** 70+ foundation-specific + 14 universal tags
4. **Duplicate Prevention:** Smart ASIN avoidance
5. **Clinical Framework Awareness:** Gottman Method, EFT, attachment theory integration

### vs. Manual Prompt Engineering
1. **Conversational Assistants:** Zero prompt engineering knowledge required
2. **Context Injection:** Parameter-aware guidance
3. **Quality Standards:** Embedded best practices
4. **Auto-Extraction:** Code block pattern detection
5. **Multi-Turn Refinement:** Iterative improvement support

---

## Version Control

All system prompts are versioned:
- **v1.0:** Initial implementation
- **v1.x:** Minor improvements, bug fixes
- **v2.0+:** Major architectural changes

Version numbers documented in:
- File headers (`// Version: X.Y.Z`)
- Documentation filenames (`system-prompt-v1.md`)
- `CHANGES` comments in file headers

---

## Related Documentation

### Internal Docs
- `/docs/technical/api-routes.md` - API endpoint documentation
- `/docs/design/foundations.md` - 12 foundation framework
- `/docs/strategy/competitive-analysis.md` - Market positioning

### External References
- [Anthropic Claude Documentation](https://docs.anthropic.com)
- [Prompt Engineering Guide](https://www.promptingguide.ai)

---

## File Organization

```
docs/ip/
├── README.md                                    # This file
├── question-generation/
│   └── system-prompt-v1.md                      # Question generation prompt
├── book-research/
│   ├── system-prompt-v1.md                      # Book research prompt
│   ├── micro-journeys-framework-v1.md           # Micro-Journeys framework
│   └── book-prompt-assistant-v1.md              # Book prompt assistant
├── prompt-engineering/
│   └── question-prompt-assistant-v1.md          # Question prompt assistant
└── templates/
    └── [future: reusable prompt templates]
```

---

## Usage Guidelines

### For Developers

1. **Never hardcode prompts:** Reference from database or constants
2. **Log all generations:** Use `ai_generation_log` table
3. **Track costs:** Monitor token usage and API costs
4. **Validate outputs:** Check metadata completeness
5. **Handle retries:** Implement error correction logic

### For Admins

1. **Use prompt assistants:** Don't create prompts from scratch manually
2. **Save successful prompts:** Store in `prompt_templates` table
3. **Monitor costs:** Review `ai_generation_log` for expensive operations
4. **Test before production:** Validate prompts in staging environment

### For Product

1. **Competitive analysis:** These prompts are competitive advantages
2. **External demos:** Never show full system prompts to prospects
3. **Partner discussions:** Keep framework details confidential
4. **Hiring:** Include NDA clauses regarding AI prompts

---

## Future Enhancements

### Planned Features
- [ ] Prompt versioning system in database
- [ ] A/B testing framework for prompt variations
- [ ] Cost optimization strategies (prompt compression)
- [ ] Multi-language support for question generation
- [ ] Custom foundation support (beyond core 12)

### Research Areas
- [ ] Fine-tuning custom models on RelationFlips data
- [ ] Embedding-based question similarity detection
- [ ] Automated prompt optimization via reinforcement learning
- [ ] Voice-to-question generation (audio input)

---

## Contact

For questions about IP documentation or AI system prompts:
- **Technical:** See `/docs/technical/api-routes.md`
- **Security:** Verify all API keys are properly secured
- **Legal:** Consult before external sharing

---

## Changelog

### 2026-01-26
- Initial IP documentation extraction
- Created comprehensive README
- Documented all 5 major system prompts
- Added Micro-Journeys framework documentation
- Established version control standards

---

⚠️ **REMINDER: PROPRIETARY & CONFIDENTIAL**

All content in this directory is intellectual property of RelationFlips™. Do not share externally.
