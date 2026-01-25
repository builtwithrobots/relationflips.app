// File: app/page.tsx
// Created: 2026-01-25
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Pre-Launch Landing Page
// Purpose: Modular landing page with email capture and waitlist redirect
// CHANGES v1.1.0: Redirect authenticated users to /dashboard

import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { HeroSection } from '@/components/landing/HeroSection';
import { FounderBanner } from '@/components/landing/FounderBanner';
import { ProblemSolution } from '@/components/landing/ProblemSolution';
import { ComparisonSection } from '@/components/landing/ComparisonSection';
import { FoundationsGrid } from '@/components/landing/FoundationsGrid';
import { FeaturesSection } from '@/components/landing/FeaturesSection';
import { FinalCTA } from '@/components/landing/FinalCTA';

export default async function LandingPage() {
  // Redirect authenticated users to the dashboard
  const { userId } = await auth();
  if (userId) {
    redirect('/dashboard');
  }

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
