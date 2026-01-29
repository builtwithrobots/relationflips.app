// File: app/waitlist/page.tsx
// Created: 2026-01-25
// Version: 5.3.0
// Last Version: 5.2.0
// RelationFlips™ - Public Waitlist Landing Page
// CHANGES v5.3.0: Removed FeaturesSection to eliminate redundancy with ComparisonSection
// Purpose: Pre-launch marketing page with streamlined Early Adopter flow

import { HeroSection } from '@/components/landing/HeroSection';
import { ProblemSolution } from '@/components/landing/ProblemSolution';
import { ComparisonSection } from '@/components/landing/ComparisonSection';
import { FoundationsGrid } from '@/components/landing/FoundationsGrid';
import { SandboxHighlight } from '@/components/landing/SandboxHighlight';
import { TimelineSection } from '@/components/landing/TimelineSection';
import { FinalCTA } from '@/components/landing/FinalCTA';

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

      {/* Sandbox Highlight - Test Drive RelationFlips Today */}
      <SandboxHighlight />

      {/* Timeline Section - Your Early Adopter Journey */}
      <TimelineSection />

      {/* Final CTA with Early Adopter Pricing */}
      <FinalCTA />
    </main>
  );
}
