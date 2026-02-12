// File: app/launch-updates/page.tsx
// Created: 2026-01-25
// Version: 3.0.0
// Last Version: 2.2.0
// RelationFlips™ - Pre-Release Launch Updates Page
// CHANGES v3.0.0: Complete redesign with 4-container layout, back to home link, scroll to top

'use client';

import { Container } from '@/components/ui/Container';
import { Modal } from '@/components/ui/Modal';
import { ScrollToTop } from '@/components/ScrollToTop';
import { Beaker, TrendingUp, Calendar, Mail, CheckCircle, Circle, HelpCircle, Plus as PlusIcon, Minus as MinusIcon } from 'lucide-react';
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import { prelaunchFaqs } from '@/components/marketing/faqData';
import { useUser } from '@clerk/nextjs';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// Update type definition
interface Update {
  date: string;
  title: string;
  content: string;
  status: 'published' | 'upcoming';
  fullContent?: string; // Optional longer content for modal
}

export default function LaunchUpdatesPage() {
  const { user } = useUser();
  const [isEarlyAdopter, setIsEarlyAdopter] = useState(false);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [selectedUpdate, setSelectedUpdate] = useState<Update | null>(null);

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

  // Animate progress bar to 70% on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setProgress(70);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  // Updates data with full content for modals
  const updates: Update[] = [
    {
      date: 'FEB 10, 2026',
      title: 'FlipSession Beta Access Rolling Out',
      content: 'Early adopters can now access the FlipSession™ beta. Test our AI-powered relationship insights!',
      status: 'published',
      fullContent: `We're excited to announce that FlipSession™ Beta is now available to all early adopters!

This powerful feature uses AI to analyze both partners' responses and provide personalized relationship insights. Here's what you can expect:

• Deep relationship pattern analysis
• Personalized recommendations based on your answers
• VibeCheck™ control for AI assistance levels
• Privacy-first design with secure data handling

To get started, click the "Try FlipSession" button above or visit your dashboard. We'd love to hear your feedback as you explore this new feature!

Questions? Email us at hello@relationflips.app`,
    },
    {
      date: 'JAN 30, 2026',
      title: 'Components Refactor Complete',
      content: 'Updated launch-updates page with reusable components matching waitlist styling.',
      status: 'published',
      fullContent: `We've completed a major refactor of our component architecture to ensure consistency across the platform.

Key improvements:
• Reusable components for better maintainability
• Consistent styling with our design system
• Improved performance and load times
• Better mobile responsiveness

These updates ensure a smoother experience as we approach launch!`,
    },
    {
      date: 'JAN 25, 2026',
      title: 'Landing Page Launch',
      content: "Welcome! We've just launched our pre-release landing page. Waitlist is now open for founding members.",
      status: 'published',
      fullContent: `Welcome to RelationFlips! 🎉

Our pre-release landing page is now live, and the waitlist is officially open for founding members. As an early adopter, you'll receive:

• Lifetime 30% discount on all products
• 40% affiliate commission on referrals
• Priority access to new features
• Exclusive updates and support

Thank you for being part of our founding community. We can't wait to help you and your partner build a stronger, more connected relationship!`,
    },
    {
      date: 'COMING SOON',
      title: 'Full Platform Launch',
      content: "The complete RelationFlips platform will launch to the public. All features unlocked!",
      status: 'upcoming',
      fullContent: `Get ready for the full launch of RelationFlips!

Coming soon:
• All 12 relationship foundations unlocked
• Complete FlipSession™ experience
• 1,500+ conversation prompts
• Advanced analytics and insights
• Mobile app (iOS & Android)
• Couples challenges and games

Stay tuned for the official launch date announcement!`,
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-coral-50 via-peach-50 to-white">
      <Container className="py-12 md:py-16">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Launch Updates
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Track our progress and stay updated on the latest developments
            </p>
          </div>

          {/* Top Row: Sandbox + Launch Progress */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* 1. Sandbox Container */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 flex flex-col items-center justify-center min-h-[280px]"
            >
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Sandbox
                </h2>
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl mb-4">
                  <Beaker className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  FlipSession™ Beta
                </h3>
                <p className="text-gray-600 text-sm">
                  {isEarlyAdopter
                    ? 'Test our AI-powered relationship insights in a safe environment'
                    : 'Join early adopters to unlock exclusive beta access'}
                </p>
              </div>

              {!loading && (
                <>
                  {isEarlyAdopter || isAdmin ? (
                    <Link
                      href="/flipsession-beta"
                      className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 font-semibold text-lg"
                    >
                      <Beaker className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                      Try FlipSession
                    </Link>
                  ) : (
                    <Link
                      href="/waitlist#join"
                      className="inline-flex flex-col items-center px-8 py-4 bg-gradient-to-r from-coral-500 to-coral-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 font-semibold"
                    >
                      <span className="text-sm opacity-90">Become an</span>
                      <span className="text-lg">Early Adopter</span>
                    </Link>
                  )}
                </>
              )}
            </motion.div>

            {/* 2. Launch Progress Container */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 flex flex-col justify-center min-h-[280px]"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Development Status
                </h2>
              </div>

              {/* Progress Bar */}
              <div className="relative mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Launch Progress</span>
                  <span className="text-sm font-bold text-teal-600">{progress}%</span>
                </div>
                <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-teal-500 to-teal-600 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                  />
                </div>
              </div>

              {/* Milestones */}
              <div className="space-y-3">
                {/* Completed Milestone */}
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-500 flex-shrink-0" />
                  <span className="text-sm font-medium text-teal-700">
                    Core Platform & FlipSession Built
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-500 flex-shrink-0" />
                  <span className="text-sm font-medium text-teal-700">
                    Beta Testing Launched
                  </span>
                </div>
                {/* Upcoming Milestones */}
                <div className="flex items-center gap-3">
                  <Circle className="w-5 h-5 text-gray-300 flex-shrink-0" />
                  <span className="text-sm font-medium text-gray-400">
                    Final Polish & Optimization
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Circle className="w-5 h-5 text-gray-300 flex-shrink-0" />
                  <span className="text-sm font-medium text-gray-400">
                    Public Launch
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Latest Updates - Full Width Row */}
          <div className="mb-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-coral-500 to-coral-600 rounded-xl">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Latest Updates</h2>
              </div>

              {/* Scrollable Updates List */}
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                {updates.map((update, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedUpdate(update)}
                    className="w-full text-left p-4 rounded-xl border-2 border-gray-200 hover:border-coral-400 hover:shadow-md transition-all duration-200 group"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-xs font-bold text-coral-600 uppercase tracking-wide">
                            {update.date}
                          </span>
                          {update.status === 'upcoming' && (
                            <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs font-semibold rounded-md">
                              Upcoming
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-coral-600 transition-colors">
                          {update.title}
                        </h3>
                        <p className="text-sm text-gray-600 line-clamp-2">
                          {update.content}
                        </p>
                      </div>
                      <div className="text-coral-500 group-hover:translate-x-1 transition-transform">
                        →
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* FAQ Section - Full Width */}
          <div className="mb-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl">
                  <HelpCircle className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">FAQ</h2>
              </div>
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                {prelaunchFaqs.map((faq, index) => (
                  <Disclosure as="div" key={index} className="border-b border-gray-200 pb-4">
                    {({ open }) => (
                      <>
                        <DisclosureButton className="flex w-full items-start justify-between text-left">
                          <span className="text-base font-semibold text-gray-900">{faq.question}</span>
                          <span className="ml-6 flex h-7 items-center flex-shrink-0">
                            {open ? (
                              <MinusIcon className="h-5 w-5 text-coral-500" />
                            ) : (
                              <PlusIcon className="h-5 w-5 text-gray-400" />
                            )}
                          </span>
                        </DisclosureButton>
                        <DisclosurePanel className="mt-2 pr-12">
                          <p className="text-sm text-gray-600">{faq.answer}</p>
                        </DisclosurePanel>
                      </>
                    )}
                  </Disclosure>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Get Updates Banner - Above Footer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-br from-coral-500 to-coral-600 rounded-2xl shadow-xl p-8 text-white"
          >
            <div className="max-w-3xl mx-auto">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-xl">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold">Get Updates</h2>
              </div>

              <p className="text-white/90 mb-6 text-center">
                Stay in the loop with the latest features, updates, and exclusive early adopter perks.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                />
                <button className="px-6 py-3 bg-white text-coral-600 font-semibold rounded-lg hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl whitespace-nowrap">
                  Subscribe
                </button>
              </div>

              <p className="text-xs text-white/70 mt-4 text-center">
                We respect your privacy. Unsubscribe anytime.
              </p>
            </div>
          </motion.div>

          {/* Footer */}
          <div className="text-center text-gray-600 mt-12">
            <p className="mb-4">
              Questions? Email us at{' '}
              <a href="mailto:hello@relationflips.app" className="text-coral-600 font-semibold hover:underline">
                hello@relationflips.app
              </a>
            </p>
          </div>
        </div>
      </Container>

      {/* Update Details Modal */}
      {selectedUpdate && (
        <Modal
          open={!!selectedUpdate}
          onClose={() => setSelectedUpdate(null)}
          variant="info"
          size="lg"
          title={selectedUpdate.title}
          description={selectedUpdate.fullContent || selectedUpdate.content}
          showCloseButton={true}
          primaryAction={{
            label: 'Close',
            onClick: () => setSelectedUpdate(null),
            variant: 'coral',
          }}
        />
      )}

      {/* Scroll to Top Button */}
      <ScrollToTop />
    </main>
  );
}
