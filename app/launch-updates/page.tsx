// File: app/launch-updates/page.tsx
// Created: 2026-01-25
// Version: 2.2.0
// Last Version: 2.1.0
// RelationFlips™ - Pre-Release Launch Updates Page
// CHANGES v2.2.0: FlipSession Beta button now shows for early adopters (not just admins)

'use client';

import { Container } from '@/components/ui/Container';
import { NewsletterOptIn } from '@/components/waitlist/NewsletterOptIn';
import {
  SuccessHeader,
  LaunchProgressCard,
  WaitlistStatusCard,
  UpdatesFeed,
} from '@/components/launch-updates';
import { CheckCircle, Code, Bell, TestTube, Users, Rocket, Sparkles, Gift, Beaker } from 'lucide-react';
import { useUser } from '@clerk/nextjs';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function LaunchUpdatesPage() {
  const { user } = useUser();
  const [isEarlyAdopter, setIsEarlyAdopter] = useState(false);
  const [loading, setLoading] = useState(true);

  // Note: Admins can view this page for testing/preview
  // Middleware still enforces authentication

  // Check if user is admin
  const isAdmin = user?.publicMetadata?.role === 'admin';

  // Fetch early adopter status
  useEffect(() => {
    async function fetchUserStatus() {
      try {
        const response = await fetch('/api/user/status');
        if (response.ok) {
          const data = await response.json();
          setIsEarlyAdopter(data.is_early_adopter || false);
        }
      } catch (error) {
        console.error('Failed to fetch user status:', error);
      } finally {
        setLoading(false);
      }
    }

    if (user) {
      fetchUserStatus();
    }
  }, [user]);

  // Data for components
  // TODO: Fetch from Supabase instead of hardcoded values
  const progressPercentage = 87;

  const statusUpdates = [
    {
      title: 'Core Platform Complete',
      description: 'All 12 foundations, FlipSession™ system, and card mechanics are live and tested.',
      status: 'done' as const,
      icon: CheckCircle,
    },
    {
      title: 'Final Polish & Testing',
      description: 'Fine-tuning UI, running comprehensive tests, and optimizing performance.',
      status: 'in-progress' as const,
      icon: Code,
    },
    {
      title: 'Launch & Early Access',
      description: "You'll receive an email when we start onboarding. First 100 founders get priority!",
      status: 'upcoming' as const,
      icon: Bell,
    },
  ];

  const timelineItems = [
    {
      icon: TestTube,
      label: 'Now',
      timeframe: '',
      description: 'Final testing & refinements',
      color: 'bg-gradient-to-br from-coral-500 to-coral-600',
    },
    {
      icon: Users,
      label: '2-3 Weeks',
      timeframe: '',
      description: 'Founder early access begins',
      color: 'bg-gradient-to-br from-peach-400 to-peach-500',
    },
    {
      icon: Rocket,
      label: '4-6 Weeks',
      timeframe: '',
      description: 'Public launch to everyone',
      color: 'bg-gradient-to-br from-gray-300 to-gray-400',
    },
  ];

  const userPosition = 387;
  const totalWaitlist = 1000;
  const referralCode = 'DEMO-A7X9Q2'; // TODO: Get from user profile

  const benefits = [
    {
      title: 'Lifetime 30% Discount',
      description: 'Lock in founder pricing forever on all RelationFlips products and subscriptions.',
      icon: Sparkles,
      gradient: 'bg-gradient-to-r from-purple-50 to-pink-50',
      borderColor: 'border-purple-200',
      iconBgColor: 'bg-purple-500',
    },
    {
      title: '40% Affiliate Commission',
      description: 'Earn recurring revenue by sharing RelationFlips with friends and couples.',
      icon: Gift,
      gradient: 'bg-gradient-to-r from-green-50 to-emerald-50',
      borderColor: 'border-green-200',
      iconBgColor: 'bg-green-500',
    },
    {
      title: 'Priority Access & Support',
      description: 'First to access new features, exclusive updates, and priority customer support.',
      icon: Bell,
      gradient: 'bg-gradient-to-r from-blue-50 to-cyan-50',
      borderColor: 'border-blue-200',
      iconBgColor: 'bg-blue-500',
    },
  ];

  const updates = [
    {
      date: 'JAN 30, 2026',
      title: 'Components Refactor Complete',
      content: 'Updated launch-updates page with reusable components matching waitlist styling.',
      status: 'published' as const,
    },
    {
      date: 'JAN 25, 2026',
      title: 'Landing Page Launch',
      content: "Welcome! We've just launched our pre-release landing page. Waitlist is now open for founding members.",
      status: 'published' as const,
    },
    {
      date: 'COMING SOON',
      title: 'Beta Testing Begins',
      content: "First 100 founders will get exclusive beta access. We'll notify you via email when it's time!",
      status: 'upcoming' as const,
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-coral-50 via-peach-50 to-white">
      <Container className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <SuccessHeader />

          {/* FlipSession Beta Test Button - Shows for Early Adopters and Admins */}
          {!loading && (isEarlyAdopter || isAdmin) && (
            <div className="mb-8 flex justify-center">
              <Link
                href="/flipsession-beta"
                className="group inline-flex items-center gap-3 px-6 py-3.5 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <Beaker className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                <span className="font-semibold">
                  {isEarlyAdopter ? 'Access FlipSession™ Beta' : 'Test FlipSession Beta'}
                </span>
                {isAdmin && !isEarlyAdopter && (
                  <span className="px-2 py-0.5 bg-white/20 rounded-md text-xs font-medium">ADMIN</span>
                )}
                {isEarlyAdopter && (
                  <span className="px-2 py-0.5 bg-white/20 rounded-md text-xs font-medium">EARLY ADOPTER</span>
                )}
              </Link>
            </div>
          )}

          <LaunchProgressCard
            progressPercentage={progressPercentage}
            statusUpdates={statusUpdates}
            timelineItems={timelineItems}
          />

          <WaitlistStatusCard
            userPosition={userPosition}
            totalWaitlist={totalWaitlist}
            referralCode={referralCode}
            benefits={benefits}
          />

          <NewsletterOptIn />

          <UpdatesFeed updates={updates} />

          {/* Footer */}
          <div className="text-center text-gray-600 mt-8">
            <p className="mb-4">
              Questions? Email us at{' '}
              <a href="mailto:hello@relationflips.app" className="text-coral-600 font-semibold hover:underline">
                hello@relationflips.app
              </a>
            </p>
            <a
              href="/"
              className="text-coral-600 font-semibold hover:underline inline-flex items-center gap-2"
            >
              ← Back to Home
            </a>
          </div>
        </div>
      </Container>
    </main>
  );
}
