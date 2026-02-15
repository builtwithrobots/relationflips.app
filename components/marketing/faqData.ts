// File: components/marketing/faqData.ts
// Created: 2026-02-12
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Pre-Launch FAQ Data
// CHANGES v2.0.0: Complete rewrite for first-time visitor discovery journey
// - Restructured from 8 to 12 FAQs following Discover → Understand → Trust → Convert arc
// - Introduced branded terms naturally within answers instead of assuming knowledge
// - Added missing critical questions (what is it, how does it work, who is it for, is this therapy)
// - Rebalanced Early Adopter content (3 of 12 vs 4 of 8)
// - Warm conversational tone matching brand voice

export const prelaunchFaqs = [
  // ============================================
  // PHASE 1: DISCOVER — "What is this thing?"
  // ============================================
  {
    question: 'What is RelationFlips?',
    answer:
      'RelationFlips is a relationship intelligence platform that helps couples, friends, and families have the conversations that actually matter. We give you 1,500+ psychology-backed conversation prompts organized around 12 core relationship foundations—things like Trust, Communication, Intimacy, and Emotional Intelligence. But it\'s way more than a list of questions. Our smart technology adapts to your comfort level in real time, keeps things from getting stale or awkward, and (with our Plus tier) uses AI to uncover relationship patterns you can\'t see on your own.',
  },
  {
    question: 'How does it actually work?',
    answer:
      'You start a FlipSession™—our guided conversation experience. Pick a focus area (or let us recommend one), choose who you\'re playing with, and start flipping cards. Each card is a conversation prompt designed by relationship psychology experts. Our VibeCheck™ system lets you dial the intensity up or down on the fly—from Chill (light and fun) to Bold (thought-provoking) to Wild (deep and transformative). If a question doesn\'t land, skip it. If you love one, save it. The whole experience is built so the conversation flows naturally and never hits that awkward wall.',
  },
  {
    question: 'Who is RelationFlips for?',
    answer:
      'Anyone who wants deeper, more meaningful connections. Most people start with their romantic partner, but RelationFlips works beautifully for friends, family members, and groups of up to 8 people. Whether you\'re on a first date, married for 20 years, reconnecting with a sibling, or just want better conversations with your friend group—there\'s a session for that. We also offer Life Stage targeting so the questions match where you actually are in your relationship.',
  },

  // ============================================
  // PHASE 2: UNDERSTAND — "How is this different?"
  // ============================================
  {
    question: 'Is this therapy?',
    answer:
      'No—and that\'s by design. RelationFlips is a conversation experience, not a clinical tool. Think of it as "entertainment that makes you closer." Our questions are built on real psychology research (attachment theory, the Gottman Method, emotional intelligence frameworks), but the experience feels like a fun, engaging activity you actually want to do together. That said, many therapists and coaches are excited about RelationFlips as a complement to their work.',
  },
  {
    question: 'What makes RelationFlips different from conversation card games?',
    answer:
      'Traditional card decks give you 100–300 static questions that go stale fast. RelationFlips gives you 1,500+ prompts backed by relationship psychology, plus intelligent technology that makes every session feel fresh. Our anti-stale algorithm ensures you never see the same question twice. VibeCheck™ adjusts intensity in real time so things never get too heavy (or too shallow). And our 12 Foundations framework means every question is designed with a specific relationship-building purpose—not just random icebreakers.',
  },

  // ============================================
  // PHASE 3: TRUST — "What do I get exactly?"
  // ============================================
  {
    question: 'What is RelationFlips Standard™?',
    answer:
      'Standard is our core product—a one-time purchase of $24.99 that gives you lifetime access to everything you need for amazing conversations. That includes the full library of 1,500+ questions across all 12 Foundations, the complete FlipSession™ experience, VibeCheck™ intensity control, anti-stale technology, couples and group modes, and all future question library updates. No subscription, no recurring charges. Buy it once, use it forever.',
  },
  {
    question: 'What is RelationFlips Plus™?',
    answer:
      'Plus is an optional monthly add-on ($19.99/month) for people who want to go deeper. It adds our InsightEngine™—an AI that listens to both partners\' responses during a session and surfaces relationship patterns, communication strengths, and growth areas you might not notice on your own. Think of Standard as the conversations and Plus as the intelligence behind them. You need Standard first, and you can add or pause Plus anytime.',
  },
  {
    question: 'Can I try RelationFlips before buying?',
    answer:
      'Yes! We offer a 7-day free trial that gives you full access to the Standard and Plus experience—no credit card required. You\'ll get to run real FlipSessions, try different Foundations, adjust the vibe, and see what the platform can do. After the trial, you can grab Standard for lifetime access or walk away with zero commitment.',
  },

  // ============================================
  // PHASE 4: CONVERT — "How do I get the best deal?"
  // ============================================
  {
    question: 'What is the Early Adopter program?',
    answer:
      'Early Adopters are our founding members—the people who believe in what we\'re building and join before the official public launch. As a thank-you, Early Adopters get lifetime 30% off all products (Standard drops to $17.49, Plus to $13.99/month), a 40% affiliate commission on every referral, priority access to new features as we build them, and exclusive beta testing opportunities. You\'re not just buying a product—you\'re helping shape the future of how people connect.',
  },
  {
    question: 'How much does it cost as an Early Adopter?',
    answer:
      'With your lifetime 30% Early Adopter discount, Standard is just $17.49 (one-time, forever) and Plus is $13.99/month if you want AI-powered insights. You only need Standard to start using RelationFlips—Plus is completely optional. And if you share RelationFlips with friends, you earn 40% commission on every referral through our affiliate program.',
  },
  {
    question: 'Will the Early Adopter deal be available after launch?',
    answer:
      'No. Once we officially launch to the public, the Early Adopter program closes permanently. The lifetime 30% discount, 40% affiliate commission, and founding member status are only available to people who join before launch day. If you\'re on the fence, this is the best deal RelationFlips will ever offer.',
  },

  // ============================================
  // PHASE 5: REASSURE — "Can I trust you?"
  // ============================================
  {
    question: 'Is my data private and secure?',
    answer:
      'Completely. Your conversations are yours—period. All data is encrypted, stored only in your private account, and never shared with anyone or used to train AI models. If you use voice features, audio is transcribed securely and then immediately deleted from processing servers. You have full control to export or delete your data at any time. We built RelationFlips on the belief that vulnerability requires safety, and we take that seriously at every level.',
  },
];
