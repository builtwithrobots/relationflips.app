// File: app/waitlist/page.tsx
// Created: 2026-01-25
// Version: 5.0.0
// Last Version: 4.0.0
// RelationFlips™ - Public Waitlist Landing Page
// CHANGES v5.0.0: Reorganized component order, removed EarlyAdopterPackage and CommunityDeckSection
// Purpose: Pre-launch marketing page with streamlined Early Adopter flow

import { EarlyAdopterBanner } from '@/components/landing/EarlyAdopterBanner';
import { HeroSection } from '@/components/landing/HeroSection';
import { ProblemSolution } from '@/components/landing/ProblemSolution';
import { FoundationsGrid } from '@/components/landing/FoundationsGrid';
import { FeaturesSection } from '@/components/landing/FeaturesSection';
import { ComparisonSection } from '@/components/landing/ComparisonSection';
import { SandboxHighlight } from '@/components/landing/SandboxHighlight';
import { TimelineSection } from '@/components/landing/TimelineSection';
import { FinalCTA } from '@/components/landing/FinalCTA';

export default function WaitlistPage() {
  // Public pre-launch landing page with Early Adopter program
  // Everyone can see this during pre-release
  // After signup, users are redirected to /launch-updates

  return (
    <main className="min-h-screen">
      {/* Sticky Early Adopter Banner */}
      <EarlyAdopterBanner />

      {/* Hero Section with Card Demo */}
      <HeroSection />

      {/* Problem/Solution - Relationship Growth Shouldn't Be This Hard */}
      <ProblemSolution />

      {/* 12 Foundations Grid - Defaults to Safety & Regulation */}
      <FoundationsGrid />

      {/* Features Showcase - Everything You Need to Grow Together (4 cards) */}
      <FeaturesSection />

      {/* Traditional vs. RelationFlips Comparison - Beyond Physical Cards */}
      <ComparisonSection />

      {/* Sandbox Highlight - Test Drive RelationFlips Today */}
      <SandboxHighlight />

      {/* Timeline Section - Your Early Adopter Journey */}
      <TimelineSection />

      {/* Final CTA with Early Adopter Pricing */}
      <FinalCTA />
    </main>
  );
}
