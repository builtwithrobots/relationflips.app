// File: app/launch-updates/page.tsx
// Created: 2026-01-25
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Pre-Release Launch Updates Page
// CHANGES v2.0.0: Refactored into reusable components matching waitlist styling

import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { NewsletterOptIn } from '@/components/waitlist/NewsletterOptIn';
import {
  SuccessHeader,
  LaunchProgressCard,
  WaitlistStatusCard,
  UpdatesFeed,
} from '@/components/launch-updates';
import { CheckCircle, Code, Bell, TestTube, Users, Rocket, Sparkles, Gift } from 'lucide-react';

export default async function LaunchUpdatesPage() {
  const { userId, getToken } = await auth();

  // Check if user is admin - redirect admins to dashboard
  let isAdmin = false;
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
        isAdmin = claims.role === 'admin';
      }
    } catch (error) {
      console.error('Error checking admin status:', error);
    }

    if (isAdmin) {
      redirect('/dashboard');
    }
  }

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
