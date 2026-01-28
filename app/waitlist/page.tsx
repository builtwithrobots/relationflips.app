// File: app/waitlist/page.tsx
// Created: 2026-01-25
// Version: 4.0.0
// Last Version: 3.0.0
// RelationFlips™ - Public Waitlist Landing Page
// CHANGES v4.0.0: Added Early Adopter components and viral conversion flow
// Purpose: Pre-launch marketing page with Early Adopter program

import { EarlyAdopterBanner } from '@/components/landing/EarlyAdopterBanner';
import { HeroSection } from '@/components/landing/HeroSection';
import { EarlyAdopterPackage } from '@/components/landing/EarlyAdopterPackage';
import { SandboxHighlight } from '@/components/landing/SandboxHighlight';
import { ProblemSolution } from '@/components/landing/ProblemSolution';
import { CommunityDeckSection } from '@/components/landing/CommunityDeckSection';
import { TimelineSection } from '@/components/landing/TimelineSection';
import { ComparisonSection } from '@/components/landing/ComparisonSection';
import { FoundationsGrid } from '@/components/landing/FoundationsGrid';
import { FeaturesSection } from '@/components/landing/FeaturesSection';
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

      {/* Early Adopter Package - Main Conversion Section */}
      <EarlyAdopterPackage />

      {/* Sandbox Highlight - Test Drive Value */}
      <SandboxHighlight />

      {/* Problem/Solution */}
      <ProblemSolution />

      {/* Community Deck Section - Co-Creation Story */}
      <CommunityDeckSection />

      {/* Timeline Section - Early Adopter Journey */}
      <TimelineSection />

      {/* Traditional vs. RelationFlips Comparison */}
      <ComparisonSection />

      {/* 12 Foundations Grid */}
      <FoundationsGrid />

      {/* Features Showcase */}
      <FeaturesSection />

      {/* Final CTA with Early Adopter Pricing */}
      <FinalCTA />
    </main>
  );
}
