// File: app/waitlist/page.tsx
// Created: 2026-01-25
// Version: 5.5.0
// Last Version: 5.4.0
// RelationFlips™ - Public Waitlist Landing Page
// CHANGES v5.5.0: Added comprehensive SEO metadata with keywords, Open Graph, and Twitter Card
// Purpose: Pre-launch marketing page with streamlined Early Adopter flow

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
  title: "Join the Waitlist - Early Adopter Access",
  description: "AI analyzes both partners' answers to reveal relationship patterns you can't see alone. Psychology-backed intelligence with VibeCheck™ control, 1,500+ prompts. Join early adopters.",

  keywords: [
    "date night conversation cards",
    "date night question cards",
    "conversation cards for couples",
    "relationship conversation cards",
    "psychology backed conversation cards",
    "smart conversation cards",
    "couples question cards",
    "early adopter program"
  ],

  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://relationflips.app/waitlist',
    siteName: 'RelationFlips',
    title: 'RelationFlips™ - Join the Early Adopter Program',
    description: 'AI analyzes both partners\' answers to reveal relationship patterns. Psychology-backed intelligence with VibeCheck™ control.',
    images: [
      {
        url: '/og/main.png',
        width: 1200,
        height: 630,
        alt: 'RelationFlips - Relationship Intelligence Platform',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'RelationFlips™ - Early Adopter Access',
    description: 'AI-powered conversation cards that reveal relationship patterns you can\'t see alone.',
    images: ['/og/main.png'],
    creator: '@relationflips',
  },

  alternates: {
    canonical: 'https://relationflips.app/waitlist',
  },
};

export default function WaitlistPage() {
  // Public pre-launch landing page with Early Adopter program
  // Everyone can see this during pre-release
  // After signup, users are redirected to /launch-updates
  // Note: EarlyAdopterBanner now renders in layout.tsx above header

  return (
    <main className="min-h-screen">
      {/* Hero Section with Card Demo */}
      <HeroSection />

      {/* Problem/Solution - Relationship Growth Shouldn't Be This Hard */}
      <ProblemSolution />

      {/* Traditional vs. RelationFlips Comparison - Beyond Physical Cards */}
      {/* Interactive feature showcase with VibeCheck™ & InsightEngine™ highlighting */}
      <ComparisonSection />

      {/* 12 Foundations Grid - Psychology-backed framework */}
      <FoundationsGrid />

      {/* Timeline Section - Test Drive Today + Early Adopter Journey */}
      {/* Merged: Sandbox messaging + Timeline visualization */}
      <TimelineSection />

      {/* Final CTA with Early Adopter Pricing */}
      <FinalCTA />

      {/* FAQ Section - Full Width at Bottom */}
      <FAQ />

      {/* Scroll to Top Button */}
      <ScrollToTop />
    </main>
  );
}
