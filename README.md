# RelationFlips™

<div align="center">

![RelationFlips Logo](https://relationflips.app/logo.png)

**The Tesla of Relationship Tools**

*Transform conversations into connections that last*

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-16.1-black)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38bdf8)](https://tailwindcss.com/)

[Website](https://relationflips.app) • [Documentation](https://relationflips.app/docs) • [Support](mailto:support@relationflips.com)

</div>

---

## 🎯 Overview

**RelationFlips™** is a production-ready relationship intelligence platform that combines **1,500+ psychology-backed questions** with **cutting-edge AI technology** to help people build stronger, more meaningful relationships through guided conversations.

### What Makes Us Different

- **🎴 Universal Card System**: Signature flip animations across all experiences (our visual identity)
- **🔄 Anti-Stale Algorithm™**: Intelligent question rotation prevents repetition over months/years
- **📊 VibeCheck™ Technology**: Real-time question intensity adjustment (Chill → Bold → Wild)
- **🎯 12 Relationship Foundations**: Research-backed psychological framework (Trust, Communication, Intimacy, etc.)
- **🎙️ Voice-First AI Analysis**: Assembly AI transcription + Claude AI insights
- **📱 Mobile-First Premium UX**: 70% mobile users, 150-character question optimization

---

## 🏗️ Technical Architecture

### Core Stack

```
Frontend:   Next.js 16.1 (App Router) + React 19 + TypeScript 5.9
Styling:    Tailwind CSS v4 + Framer Motion
Auth:       Clerk (premium developer experience)
Database:   Supabase PostgreSQL (15 tables, 1,500+ questions)
AI:         Claude AI (Anthropic) + Assembly AI (voice transcription)
Deploy:     Vercel Edge Network (auto-scaling)
Payments:   Stripe (one-time + subscriptions)
```

### Key Technologies

| Category | Technology | Purpose |
|----------|-----------|---------|
| **Frontend** | Next.js 16 App Router | Server-side rendering, API routes |
| **Language** | TypeScript (strict mode) | Type safety, enterprise-grade code |
| **Styling** | Tailwind CSS v4 | Utility-first CSS, design system |
| **Animation** | Framer Motion | 60fps card flips, micro-interactions |
| **Auth** | Clerk | User management, session handling |
| **Database** | Supabase PostgreSQL | Relational data, real-time subscriptions |
| **AI Analysis** | Claude AI (Sonnet 4) | Relationship insights, pattern detection |
| **Voice** | Assembly AI | Speech-to-text, speaker identification |
| **CMS** | Airtable | Question library management |
| **Automation** | N8N | Content sync workflows |
| **Deploy** | Vercel | Edge deployment, auto-scaling |
| **Payments** | Stripe | Subscription + one-time payments |
| **Icons** | Lucide React | Consistent iconography |

---

## ✨ Core Features

### FlipSession™ - The Foundation
- **1,500+ psychology-backed questions** organized by 12 relationship principles
- **Anti-Stale Algorithm™** ensures fresh content for 2-3+ years
- **VibeCheck™ System** adjusts question intensity in real-time
- **Foundation Recipes™** - Expert-curated question combinations
- **HOST/GUEST Personalization** - Questions adapt to speaker roles
- **Progress Preservation** - Save/resume sessions seamlessly

### Insight Engine™ (Plus Tier)
- **Claude AI-Powered Analysis** - Comprehensive relationship insights
- **Voice Transcription** - Assembly AI speech-to-text with speaker ID
- **Foundation Strength Mapping** - Visual progress across 12 principles
- **Pattern Recognition** - Gottman Method-inspired analysis
- **Actionable Recommendations** - Personalized growth suggestions
- **Trend Analysis** - Multi-session relationship health tracking (planned)

### Smart Systems
- **VibeCheck™** - Chill/Bold/Wild intensity levels with seamless switching
- **Anti-Stale™** - Sophisticated question rotation preventing repetition
- **Relationship Recipes™** - Pre-built foundation combinations (e.g., "Date Night Deep Dive")
- **Book Library** - Curated psychology books with foundation tagging
- **Intake Flow** - Expert-guided session creation

---

## 📂 Project Structure

```
relationflips.app/
├── app/                          # Next.js 16 App Router
│   ├── (auth)/                  # Authentication routes
│   ├── (dashboard)/             # User dashboard
│   ├── flip-session/            # Core FlipSession experience
│   ├── library/                 # Book library & recommendations
│   └── api/                     # API routes (webhooks, AI)
│
├── components/                  # React components
│   ├── ui/                      # Design system components
│   ├── cards/                   # Universal card system
│   ├── library/                 # Book components
│   └── session/                 # FlipSession components
│
├── lib/                         # Business logic & utilities
│   ├── books/                   # Book management service
│   ├── constants/               # Foundations, design tokens
│   ├── session/                 # Session logic
│   └── ai/                      # Claude/Assembly AI integration
│
├── contexts/                    # React contexts
│   └── CartContext.tsx          # Shopping cart state
│
├── public/                      # Static assets
│   ├── images/                  # Book covers, logos
│   └── sounds/                  # Audio feedback
│
├── docs/                        # Documentation
│   ├── strategy/                # Product vision, pricing
│   ├── design/                  # Design system docs
│   ├── technical/               # Architecture, database
│   └── handoffs/                # Development handoffs
│
└── tests/                       # E2E tests (Playwright)
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- npm or pnpm
- Vercel CLI (optional, for deployment)
- Git

### Quick Start

```bash
# Clone the repository
git clone https://github.com/VibeIQ/relationflips.app.git
cd relationflips.app

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your API keys

# Run development server
npm run dev

# Open browser
open http://localhost:3000
```

### Environment Variables

Create `.env.local` with:

```bash
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# Supabase Database
NEXT_PUBLIC_SUPABASE_URL=https://...supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...

# Anthropic AI
ANTHROPIC_API_KEY=sk-ant-...

# Assembly AI
ASSEMBLY_AI_API_KEY=...

# Stripe Payments
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Airtable CMS (optional)
AIRTABLE_API_KEY=key...
AIRTABLE_BASE_ID=app...
```

---

## 💻 Development Workflow

### Cloud-First Development

RelationFlips follows a **cloud-native workflow** (no localhost required):

1. **Edit**: GitHub Web Editor
2. **Commit**: Push to `main` branch
3. **Deploy**: Vercel auto-deploys
4. **Test**: Production testing
5. **Monitor**: Vercel Analytics

### Scripts

```bash
npm run dev          # Local development server (Turbopack)
npm run build        # Production build
npm run start        # Start production server
npm run lint         # Run ESLint (skipped in CI - Vercel handles)
npm run type-check   # TypeScript validation
npm run test:e2e     # Playwright E2E tests
```

### Code Standards

- **TypeScript**: Strict mode, zero `any` types
- **Components**: Functional components with hooks
- **Styling**: Tailwind CSS utility classes only
- **Formatting**: Prettier (auto-formatted)
- **Imports**: Absolute paths with `@/` alias
- **File Headers**: Include version, purpose, changes

---

## 🎨 Design System

### Brand Colors

```css
/* Primary */
--color-primary-500: #ff6f61;   /* Coral - warmth, connection */
--color-secondary-400: #ffd9c0; /* Peach - comfort, safety */
--color-accent-600: #2d7d7d;    /* Teal - trust, stability */
```

### Foundation Colors (12 Principles)

Each relationship foundation has a unique color and icon:

- 🛡️ **Trust** - Emerald
- 💬 **Communication** - Coral-Orange  
- 💖 **Intimacy** - Pink
- 🔒 **Safety** - Blue
- 🚧 **Boundaries** - Purple
- 🤝 **Respect** - Navy
- 🎭 **Playfulness** - Yellow
- 🎯 **Vision** - Indigo
- 💯 **Honesty** - Cyan
- 😄 **Humor** - Amber
- 🧠 **Emotional Intelligence** - Magenta
- ⚖️ **Integrity** - Slate

---

## 🏛️ Architecture Highlights

### Database Schema

**15 Production Tables:**
- `profiles` - User accounts, subscription status
- `user_sessions` - FlipSession tracking
- `flip_questions` - 1,500+ psychology-backed questions
- `session_questions` - Question history per session
- `plus_sessions` - Voice-enabled sessions
- `plus_insights` - Claude AI analysis results
- `foundation_books` - Curated book library
- `user_unlocked_books` - Book ownership tracking
- And 7 more...

### Key Algorithms

**Anti-Stale Algorithm™**
```typescript
// Intelligent question rotation preventing repetition
- Tracks user question history
- Excludes recently asked questions
- Foundation-based stratified sampling
- Engagement score optimization
```

**VibeCheck™ System**
```typescript
// Real-time intensity adjustment
- Chill: Comfortable, safe conversations
- Bold: Deeper, more vulnerable topics
- Wild: Intense, challenging discussions
- Progress preserved across vibe changes
```

---

## 🔐 Security & Privacy

### Data Protection
- **Clerk JWT Authentication** - Enterprise-grade security
- **Supabase RLS** - Row Level Security (planned post-MVP)
- **GDPR/CCPA Compliance** - User data rights respected
- **Encryption at Rest** - All sensitive data encrypted
- **API Rate Limiting** - Upstash Redis-based protection

### AI Privacy
- **No Training** - User data never trains Claude AI models
- **Anonymous Processing** - Personal identifiers stripped
- **Audio Disposal** - Voice files processed then deleted
- **User Control** - Full data export and deletion rights

---

## 📊 Metrics & Monitoring

### Performance Targets
- Response Time: <200ms average
- Uptime: 99.9%
- Lighthouse Score: 95+
- Animation: 60fps consistently

### Business Metrics
- User Retention: 60%+ at 30 days
- Session Completion: 80%+
- Plus Conversion: 10%+
- NPS Score: 50+

---

## 🗺️ Roadmap

### Q1 2026
- [x] Standard Tier Launch ($24.99 one-time)
- [ ] Plus Tier Beta (AI insights + voice)
- [ ] Book Library with Foundation Tagging
- [ ] Dashboard v2 with Analytics
- [ ] Mobile PWA

### Q2 2026
- [ ] Trend Analysis (multi-session insights)
- [ ] Partner Invitations & Sharing
- [ ] Foundation FlipPack Marketplace
- [ ] Therapist/Coach Tools
- [ ] International Expansion

### Future
- [ ] Native Mobile Apps (iOS/Android)
- [ ] Group Session Support
- [ ] API for Third-Party Integrations
- [ ] White-Label Enterprise Solution

---

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

### Development Process
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Review
- All PRs require review
- TypeScript strict mode compliance
- Tailwind CSS only (no custom CSS)
- Tests pass (E2E + type-check)
- Design system adherence

---

## 📚 Documentation

Comprehensive docs available in `/docs`:

- **Strategy**: Product vision, pricing, competitive analysis
- **Design**: Design system, foundations, brand guidelines
- **Technical**: Architecture, database schema, API docs
- **Development**: Workflow, testing, troubleshooting
- **Features**: FlipSession, VibeCheck, Insight Engine

---

## 🐛 Known Issues

See [GitHub Issues](https://github.com/VibeIQ/relationflips.app/issues) for current bugs and feature requests.

---

## 📄 License

This project is licensed under the MIT License - see [LICENSE.md](LICENSE.md) for details.

---

## 👥 Team

**Founded by**: Rob (Robmeister) - CTO & Founder  
**Built with**: Claude AI (Anthropic) - AI Development Partner  
**Powered by**: Vercel, Supabase, Clerk, Stripe

---

## 🙏 Acknowledgments

- **Psychology Research**: Gottman Institute, Attachment Theory pioneers
- **Design Inspiration**: Tailwind UI, Linear, Stripe
- **Technology Partners**: Vercel, Anthropic, Supabase, Clerk
- **Community**: Early adopters and beta testers

---

## 📞 Contact

- **Website**: [relationflips.app](https://relationflips.app)
- **Email**: support@relationflips.com
- **Twitter**: [@RelationFlips](https://twitter.com/RelationFlips)
- **Discord**: [Join Community](https://discord.gg/relationflips)

---

<div align="center">

**Built with ❤️ to help people love better**

*© 2026 RelationFlips™. All rights reserved.*

</div>
