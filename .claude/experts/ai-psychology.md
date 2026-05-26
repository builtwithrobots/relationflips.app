# AI & Psychology Expert

Read this when working on Claude API integration, Assembly AI, conversation analysis, content generation, or anything touching the 12 Foundations framework / clinical accuracy.

## AI stack

- **Anthropic Claude** via `@anthropic-ai/sdk` — primary intelligence layer.
  - **Sonnet** for general processing (fast, cheap, good enough for most flows).
  - **Opus** for emotional/relational nuance and high-stakes interpretation.
  - **Haiku** for high-volume light tasks (classification, short rewrites).
- **Vercel AI SDK** (`ai` package) for streaming and structured generation.
- **Assembly AI** for speech-to-text (conversation recordings → transcripts).

## Prompt-engineering principles

- **System prompt** carries the persona, safety rails, and tone. Keep it lean — every token costs every call.
- **Few-shot examples** beat long instructions for tone matching.
- **JSON output** → use structured outputs / tool use; never parse free-form text with regex.
- **Prompt caching** — use `cache_control` on the static portion (system prompt, foundation definitions, few-shot examples). The dynamic user input goes uncached.
- **Refusal handling** — design prompts so a refusal is rare; if Claude declines, the prompt usually needs a safety reframe, not a jailbreak.

## 12 Foundations framework

Trust · Safety · Boundaries · Communication · Respect · Intimacy · Playfulness · Vision · Honesty · Humor · Emotional Intelligence · Integrity.

- This is the **competitive moat** — every question, card, and AI response should map to one (or more) Foundation.
- Foundation tagging on content is required: question rows include a `foundation` column or array.
- New Foundation content goes through psychological-safety review (see content vetting below) before shipping.

## Clinical grounding

- **Gottman Method** — Four Horsemen, repair attempts, bid recognition.
- **Attachment theory** — secure / anxious / avoidant / disorganized; influences pacing.
- **DSM-backed** — informational, not diagnostic. We never label users or imply diagnosis.
- **Therapeutic boundaries** — RelationFlips is a relationship-growth tool, not therapy. If a user signals crisis (self-harm, abuse, severe distress), surface professional-help resources.

## Content safety / vetting checklist

Before any new user-facing question, card, prompt, or AI reply pattern ships:

1. **Foundation tagged?** Yes/no, which one(s).
2. **Mobile-readable?** ≤150 characters for cards.
3. **Vibe-appropriate?** Tagged chill / spicy / wild correctly; spicier prompts don't precede trust-building ones.
4. **Ego-sensitive ordering?** Vulnerable questions follow safety/rapport prompts.
5. **Inclusive?** Works for couples, friends, family, individual reflection — no straight-only / cis-only / married-only assumptions unless explicitly scoped.
6. **No diagnosis language.** Reframe pathology terms ("toxic", "narcissist", "abuser") into behavior-specific phrasing unless quoting a specific clinical resource.
7. **Crisis fallback?** AI responses that could touch self-harm / DV must include a referral path.

## Session architecture pattern

Strategic pacing for any multi-question flow: **opener → development → climax → integration**. Don't drop into peak-vulnerability prompts without ramp.

## Where things live

- `lib/anthropic*` or `lib/ai/` — Claude client setup.
- `app/api/sessions/` — server routes that call the AI.
- `lib/assembly*` — speech-to-text.
- Content (questions, prompts) currently in Airtable + mirrored in DB; check `data/` and `supabase/migrations/` for the schema.
