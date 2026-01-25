// File: app/page.tsx
// Created: 2026-01-25
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - Pre-Launch Landing Page
// Purpose: Modular landing page with email capture and waitlist redirect
// CHANGES v1.2.0: Only redirect admin users (non-admins see pre-release landing page)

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
  // Only redirect admin users to the dashboard
  // Regular authenticated users should still see the pre-release landing page
  const { userId, getToken } = await auth();

  if (userId) {
    try {
      const token = await getToken({ template: 'rf-defaultv2' });

      if (token) {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
          Buffer.from(base64, 'base64')
            .toString('utf-8')
            .split('')
            .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
            .join('')
        );

        const claims = JSON.parse(jsonPayload);
        const isAdmin = claims.role === 'admin';

        // Only admins get redirected to dashboard
        if (isAdmin) {
          redirect('/dashboard');
        }
      }
    } catch (error) {
      console.error('Error checking admin status:', error);
    }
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
