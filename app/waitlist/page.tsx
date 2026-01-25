// File: app/waitlist/page.tsx
// Created: 2026-01-25
// Version: 3.0.0
// Last Version: 2.0.0
// RelationFlips™ - Public Waitlist Landing Page
// CHANGES v3.0.0: Converted to public marketing landing page (everyone sees this)
// Purpose: Pre-launch marketing page shown to all visitors during pre-release

import { HeroSection } from '@/components/landing/HeroSection';
import { FounderBanner } from '@/components/landing/FounderBanner';
import { ProblemSolution } from '@/components/landing/ProblemSolution';
import { ComparisonSection } from '@/components/landing/ComparisonSection';
import { FoundationsGrid } from '@/components/landing/FoundationsGrid';
import { FeaturesSection } from '@/components/landing/FeaturesSection';
import { FinalCTA } from '@/components/landing/FinalCTA';

export default function WaitlistPage() {
  // Public pre-launch landing page
  // Everyone can see this during pre-release
  // After signup, users are redirected to /launch-updates

  return (
    <main className="min-h-screen">
      {/* Hero Section with Card Demo */}
      <HeroSection />

      {/* Founder's Program Banner */}
      <FounderBanner />

      {/* Problem/Solution */}
      <ProblemSolution />

      {/* Traditional vs. RelationFlips Comparison */}
      <ComparisonSection />

      {/* 12 Foundations Grid */}
      <FoundationsGrid />

      {/* Features Showcase */}
      <FeaturesSection />

      {/* Final CTA with Email Capture */}
      <FinalCTA />
    </main>
  );
}
