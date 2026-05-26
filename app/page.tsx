// File: app/page.tsx
// Created: 2026-01-25
// Version: 3.0.0
// Last Version: 2.1.0
// RelationFlips™ - Live Site Home Page
// CHANGES v3.0.0: Promoted /waitlist content to /. Open landing page for all visitors.
// CHANGES v2.1.0: Removed redirect logic (now handled in middleware to prevent flash)
// Purpose: Public live-site landing page

import { HeroSection } from '@/components/landing/HeroSection';
import { ProblemSolution } from '@/components/landing/ProblemSolution';
import { ComparisonSection } from '@/components/landing/ComparisonSection';
import { FoundationsGrid } from '@/components/landing/FoundationsGrid';
import { TimelineSection } from '@/components/landing/TimelineSection';
import { FinalCTA } from '@/components/landing/FinalCTA';
import { FAQ } from '@/components/marketing/FAQ';
import { ScrollToTop } from '@/components/ScrollToTop';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'RelationFlips™ — Relationship Intelligence Platform',
  description:
    "AI analyzes both partners' answers to reveal relationship patterns you can't see alone. Psychology-backed intelligence with VibeCheck™ control and 1,500+ prompts across 12 Foundations.",

  keywords: [
    'date night conversation cards',
    'date night question cards',
    'conversation cards for couples',
    'relationship conversation cards',
    'psychology backed conversation cards',
    'smart conversation cards',
    'couples question cards',
    'relationship intelligence',
  ],

  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://relationflips.app/',
    siteName: 'RelationFlips',
    title: 'RelationFlips™ — Relationship Intelligence Platform',
    description:
      "AI analyzes both partners' answers to reveal relationship patterns. Psychology-backed intelligence with VibeCheck™ control.",
    images: [
      {
        url: '/og/main.png',
        width: 1200,
        height: 630,
        alt: 'RelationFlips — Relationship Intelligence Platform',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'RelationFlips™ — Relationship Intelligence Platform',
    description:
      "AI-powered conversation cards that reveal relationship patterns you can't see alone.",
    images: ['/og/main.png'],
    creator: '@relationflips',
  },

  alternates: {
    canonical: 'https://relationflips.app/',
  },
};

export default function HomePage() {
  // Public live-site landing page. Open to all visitors.
  // Sign-up CTAs route to /sign-up; new users land at /dashboard (Clerk default).

  return (
    <main className="min-h-screen">
      <HeroSection />
      <ProblemSolution />
      <ComparisonSection />
      <FoundationsGrid />
      <TimelineSection />
      <FinalCTA />
      <FAQ />
      <ScrollToTop />
    </main>
  );
}
