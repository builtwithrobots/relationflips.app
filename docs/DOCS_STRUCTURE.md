# RelationFlips Documentation Structure

**Generated:** 2024-12-03 at 08:48 MST (15:48 UTC)  
**Version:** 1.0.0  
**Purpose:** Scalable documentation architecture for team growth

---

## 📁 Recommended /docs Folder Structure

```
/docs/
├── README.md                           # Overview & navigation
│
├── /strategy/                          # Business & product strategy
│   ├── product-vision.md              # Vision, roadmap, positioning
│   ├── insight-engine-strategy.md     # AI analysis strategy
│   ├── pricing-revenue-model.md       # Business model, pricing
│   └── competitive-analysis.md        # Market positioning
│
├── /design/                           # Design system & guidelines
│   ├── design-system.md               # Complete design reference
│   ├── foundations.md                 # 12 foundation colors/icons
│   ├── card-system.md                 # Universal flip card system
│   ├── design-tokens.md               # Token system documentation
│   └── brand-guidelines.md            # Brand voice, visual identity
│
├── /technical/                        # Architecture & implementation
│   ├── architecture-overview.md       # System architecture
│   ├── database-schema.md             # Database structure, RLS
│   ├── api-documentation.md           # API endpoints, webhooks
│   ├── deployment-guide.md            # Vercel deployment process
│   └── security-compliance.md         # GDPR, privacy, security
│
├── /development/                      # Dev workflows & guides
│   ├── getting-started.md             # Setup for new developers
│   ├── development-workflow.md        # Cloud-first workflow
│   ├── testing-guide.md               # Testing strategy
│   ├── code-standards.md              # TypeScript, formatting
│   └── troubleshooting.md             # Common issues & fixes
│
├── /features/                         # Feature documentation
│   ├── flip-session.md                # Core session experience
│   ├── vibe-check.md                  # VibeCheck™ system
│   ├── insight-engine.md              # AI analysis features
│   ├── voice-transcription.md         # Voice capture system
│   └── anti-stale-algorithm.md        # Question rotation logic
│
├── /onboarding/                       # Team onboarding
│   ├── new-developer-checklist.md     # Setup checklist
│   ├── project-overview.md            # High-level project intro
│   ├── tech-stack.md                  # Technologies used
│   └── terminology.md                 # RelationFlips-specific terms
│
└── /decisions/                        # Architecture decision records
    ├── 001-card-system.md             # Why universal card system
    ├── 002-design-tokens.md           # Token system rationale
    └── template.md                    # ADR template for future
```

---

## 📄 Core Documentation Files

### 1. /docs/README.md (Navigation Hub)
```markdown
# RelationFlips Documentation

Welcome to the RelationFlips documentation. This folder contains everything you need to understand, develop, and scale the platform.

## Quick Links

**Getting Started:**
- [Project Overview](onboarding/project-overview.md)
- [Development Workflow](development/development-workflow.md)
- [New Developer Checklist](onboarding/new-developer-checklist.md)

**For Designers:**
- [Design System](design/design-system.md)
- [Card System](design/card-system.md)
- [Brand Guidelines](design/brand-guidelines.md)

**For Developers:**
- [Architecture Overview](technical/architecture-overview.md)
- [Database Schema](technical/database-schema.md)
- [API Documentation](technical/api-documentation.md)

**For Product/Business:**
- [Product Vision](strategy/product-vision.md)
- [Pricing Model](strategy/pricing-revenue-model.md)
- [Competitive Analysis](strategy/competitive-analysis.md)

## Documentation Standards

- All docs use markdown (.md)
- Include version number and last updated date
- Link to related docs
- Keep technical accuracy high
- Update when features change
```

### 2. /docs/onboarding/project-overview.md
```markdown
# RelationFlips Project Overview

**The Tesla of Relationship Tools**

## What We're Building

RelationFlips is an AI-powered relationship conversation platform combining:
- 1,500+ psychology-backed questions
- Real-time VibeCheck™ adaptation
- Voice transcription + AI analysis
- Premium mobile-first UX

## Our Competitive Moat

1. **Card System:** Consistent flip animations (our visual signature)
2. **Anti-Stale Algorithm™:** Never repeat questions
3. **VibeCheck™:** Real-time intensity adjustment
4. **AI Integration:** Assembly AI + Claude for insights

## Tech Stack at a Glance

- **Frontend:** Next.js 14, React 19, Tailwind CSS v4
- **Auth:** Clerk (premium DX)
- **Database:** Supabase PostgreSQL
- **AI:** Claude (Anthropic), Assembly AI
- **Deploy:** Vercel Edge Network

## Key Principles

1. Mobile-first (70% of users)
2. Cloud-native development (no localhost)
3. Quality over speed
4. Design tokens = single source of truth
5. Zero technical debt tolerance

[Read more: Product Vision](../strategy/product-vision.md)
```

### 3. /docs/development/development-workflow.md
```markdown
# Development Workflow

**Cloud-First, GitHub → Vercel Pipeline**

## Core Workflow

1. **Edit:** GitHub Web Editor
2. **Commit:** Push to main branch
3. **Deploy:** Vercel auto-deploys
4. **Test:** Production testing
5. **Iterate:** Repeat

## No Local Environment

Why: Speed, simplicity, production parity
How: GitHub Web, Vercel CLI (if needed), Claude for debugging

## File Delivery Standards

Every code file MUST have:
```typescript
// File: [path/to/file.ext]
// Created: YYYY-MM-DD
// Version: X.X.X
// Last Version: X.X.X
// RelationFlips™ - [Purpose]
// CHANGES: [What changed]
```

## Code Standards

- TypeScript strict mode (zero `any` types)
- Complete artifacts (no fragments)
- Semantic versioning
- Test in production before PRs

[Read more: Code Standards](code-standards.md)
```

### 4. /docs/design/card-system.md
```markdown
# Universal Card System

**Your Creative Moat - Consistent animations everywhere**

## Overview

Single source of truth for flip card animations across:
- Hero demo
- Session app
- Marketing pages
- FAQ sections

## Location

All animations defined in: `lib/design-tokens.ts`

```typescript
export const CARD_ANIMATIONS = {
  flip: { duration: 0.7, ease: [0.23, 1, 0.32, 1] },
  entry: { duration: 1.4, ease: [0.16, 1, 0.3, 1] },
  // etc
}
```

## Components

- `components/cards/FlipCard.tsx` - Base card
- `components/cards/DiscardPile.tsx` - Pile visualization
- `components/cards/variants/` - Context-specific versions

## How to Adjust Animations

Edit ONE file, affects EVERYWHERE:
```typescript
// lib/design-tokens.ts - line 450
CARD_ANIMATIONS.flip.duration = 0.8; // Changed from 0.7
```

[Full Guide: CARD_SYSTEM_GUIDE.md]
```

### 5. /docs/decisions/template.md (ADR Template)
```markdown
# [Number]. [Short Title]

**Date:** YYYY-MM-DD  
**Status:** [Proposed | Accepted | Deprecated | Superseded]  
**Decision Makers:** [Names]

## Context

What is the issue we're facing? What factors are driving this decision?

## Decision

What are we doing? Be specific.

## Consequences

**Positive:**
- Benefit 1
- Benefit 2

**Negative:**
- Tradeoff 1
- Tradeoff 2

**Neutral:**
- Side effect 1

## Alternatives Considered

1. **Option A:** Why we didn't choose this
2. **Option B:** Why we didn't choose this

## References

- Links to relevant discussions
- Related documentation
- External resources
```

---

## 🔄 Documentation Maintenance

### When to Update

**Immediately:**
- New features shipped
- Architecture changes
- Breaking changes
- Security updates

**Quarterly:**
- Product vision refresh
- Competitive analysis
- Roadmap updates

**As Needed:**
- Design system changes
- New onboarding materials
- Troubleshooting updates

### Update Process

1. **Increment version number**
2. **Update "Last Updated" date**
3. **Add changelog entry**
4. **Review related docs** for consistency
5. **Notify team** of significant changes

---

## 📝 Documentation Standards

### File Naming
- Lowercase with hyphens: `card-system.md`
- Descriptive: `insight-engine-strategy.md` not `strategy-1.md`
- No dates in filenames (use frontmatter)

### Frontmatter
```markdown
# Document Title

**Version:** 1.2.0  
**Last Updated:** 2024-12-03  
**Author:** [Name]  
**Reviewers:** [Names]
```

### Content Guidelines
- Start with purpose/overview
- Use headers for navigation
- Include code examples
- Link to related docs
- Keep technical accuracy high
- Write for future team members

### Markdown Style
- ATX headers (`#` not `===`)
- Fenced code blocks with language
- Relative links for internal docs
- Absolute links for external
- Use tables for comparisons
- Use lists for steps/options

---

## 🎯 Priority Documentation (Start Here)

### Week 1: Foundation
1. `/docs/README.md` - Navigation hub
2. `/docs/onboarding/project-overview.md` - High-level intro
3. `/docs/development/development-workflow.md` - How we work
4. `/docs/design/card-system.md` - Document current work

### Week 2: Strategy
1. Copy from project knowledge:
   - `product-vision.md`
   - `insight-engine-strategy.md`
   - `pricing-revenue-model.md`
2. Organize into `/strategy` folder

### Week 3: Design
1. Copy from project knowledge:
   - `design-system.md`
   - `foundations.md`
2. Create `design-tokens.md` documentation
3. Organize into `/design` folder

### Week 4: Technical
1. Document database schema
2. Document API endpoints
3. Document deployment process
4. Organize into `/technical` folder

---

## 🔍 Documentation Discovery

### For New Team Members
1. Start with `/docs/README.md`
2. Read `/docs/onboarding/project-overview.md`
3. Follow `/docs/onboarding/new-developer-checklist.md`
4. Reference specific folders as needed

### For Specific Tasks
- **Designing:** `/docs/design/`
- **Coding:** `/docs/development/` + `/docs/technical/`
- **Strategy:** `/docs/strategy/`
- **Features:** `/docs/features/`

### For Context
- **Why we built it this way:** `/docs/decisions/`
- **What we're building:** `/docs/strategy/product-vision.md`
- **How it works:** `/docs/technical/architecture-overview.md`

---

## 🚀 Next Steps

1. **Create folder structure** in GitHub root
2. **Start with README.md** (navigation hub)
3. **Copy existing docs** from project knowledge
4. **Fill gaps** with new documentation
5. **Establish update cadence**

---

**This structure supports scaling from 1 to 50+ team members.**
