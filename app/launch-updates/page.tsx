// File: app/launch-updates/page.tsx
// Created: 2026-01-25
// Version: 3.2.0
// Last Version: 3.1.0
// RelationFlips™ - Pre-Release Launch Updates Page
// CHANGES v3.2.0: Updated Sandbox Access section, card content, icons, spacing, and pricing
// CHANGES v3.1.0: Replaced static gradient with animated coral-peach background matching /waitlist hero
// CHANGES v3.0.0: Complete redesign with 4-container layout, back to home link, scroll to top

'use client';

import { Container } from '@/components/ui/Container';
import { Modal } from '@/components/ui/Modal';
import { FeedbackModal } from '@/components/ui/FeedbackModal';
import { ScrollToTop } from '@/components/ScrollToTop';
import { Beaker, TrendingUp, Calendar, Mail, CheckCircle, Circle, HelpCircle, Plus as PlusIcon, Minus as MinusIcon, Sparkles, Check, SmilePlus, Loader2 } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { Badge } from '@/components/ui/Badge';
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
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);

  // Newsletter subscription state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);
  const [newsletterError, setNewsletterError] = useState<string | null>(null);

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
      setProgress(45);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  // Pre-fill newsletter email from Clerk user
  useEffect(() => {
    if (user?.primaryEmailAddress?.emailAddress && !newsletterEmail) {
      setNewsletterEmail(user.primaryEmailAddress.emailAddress);
    }
  }, [user]);

  const handleNewsletterSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      setNewsletterError('Please enter a valid email address');
      return;
    }
    if (!user) {
      setNewsletterError('Please sign in to subscribe');
      return;
    }

    setNewsletterLoading(true);
    setNewsletterError(null);

    try {
      const response = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: newsletterEmail,
          firstName: user.firstName || '',
          lastName: user.lastName || '',
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to subscribe');
      }

      setNewsletterSuccess(true);
    } catch (err) {
      setNewsletterError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setNewsletterLoading(false);
    }
  };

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

  // Product features
  const standardFeatures = [
    'Try the FlipSession™ beta',
    'Test questions - all foundations',
    'Provide developer feedback',
    'Unlimited use in beta',
  ];

  const plusFeatures = [
    'Everything in RelationFlips Standard beta',
    'AI Conversation insights',
    'Gentle Pattern feedback observation',
    'Relationship Intelligence feedback each session',
  ];

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Animated Coral/Peach Background - matches /waitlist hero */}
      <div className="fixed inset-0 relationflips-bg-coral-peach-animated -z-10" />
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

          {/* Product Showcase - Full Width */}
          <div className="space-y-6 mb-6">
            {/* 1. Product Showcase - Two Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6"
            >
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Sandbox Access
                </h2>
                <p className="text-base text-gray-600 mb-6">
                  Preview Our Product Builds - Leave Developer Feedback
                </p>

                {/* Simple Progress Bar */}
                <div className="max-w-md mx-auto mb-8">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-medium text-gray-600">Launch Progress</span>
                    <span className="text-xs font-bold text-teal-600">{progress}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-teal-500 to-teal-600 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 1.5, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* LEFT CARD: RelationFlips™ Standard */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="relative bg-gradient-to-br from-coral-50 to-peach-50 rounded-xl p-6 border-2 border-coral-300 hover:shadow-xl transition-all"
                >
                  {/* Feedback Icon - Upper Right */}
                  <button
                    onClick={() => setShowFeedbackModal(true)}
                    className="absolute top-3 right-3 flex flex-col items-center gap-1 group z-10"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                      className="relative flex items-center justify-center w-10 h-10 rounded-full bg-white/80 border border-coral-200 shadow-sm group-hover:shadow-md group-hover:border-coral-400 transition-all"
                    >
                      <SmilePlus className="w-5 h-5 text-coral-500" />
                    </motion.div>
                    <span className="text-[10px] font-medium text-coral-400 tracking-wide">feedback</span>
                  </button>

                  {/* Badge */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="coral" size="md">Early Adopter Access</Badge>
                  </div>

                  {/* Icon & Title */}
                  <div className="mt-2 mb-4 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-coral-500 to-coral-600 rounded-xl mx-auto mb-3">
                      <Logo className="text-white" size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">RelationFlips™ Standard</h3>
                    <p className="text-sm text-coral-600 font-medium mt-1">Lifetime Access to Full Version</p>
                  </div>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {standardFeatures.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-coral-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Conditional Button */}
                  {!loading && (
                    <>
                      {isEarlyAdopter || isAdmin ? (
                        <Link
                          href="/flipsession-beta"
                          className="block w-full px-6 py-3 bg-gradient-to-r from-coral-500 to-coral-600 text-white rounded-lg shadow-lg hover:shadow-xl hover:from-coral-600 hover:to-coral-700 transition-all duration-300 hover:scale-105 font-semibold text-center"
                        >
                          Try RelationFlips Standard
                        </Link>
                      ) : (
                        <Link
                          href="/waitlist#join"
                          className="block w-full px-6 py-3 bg-white border-2 border-coral-500 text-coral-600 rounded-lg hover:bg-coral-50 transition-all duration-300 font-semibold text-center"
                        >
                          Become an Early Adopter
                        </Link>
                      )}
                    </>
                  )}
                </motion.div>

                {/* RIGHT CARD: RelationFlips™ Plus */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="relative bg-gray-50 rounded-xl p-6 border-2 border-gray-200 opacity-70"
                >
                  {/* Badge */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="gray" size="md">In Development</Badge>
                  </div>

                  {/* Icon & Title */}
                  <div className="mt-2 mb-4 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-gray-400 to-gray-500 rounded-xl mx-auto mb-3">
                      <Logo className="text-white" size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-600">RelationFlips™ Plus</h3>
                    <p className="text-sm text-gray-500 font-medium mt-1">Requires Standard</p>
                  </div>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {plusFeatures.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Disabled Button */}
                  <button
                    disabled
                    className="block w-full px-6 py-3 bg-gray-300 text-gray-500 rounded-lg cursor-not-allowed font-semibold text-center"
                  >
                    Coming Soon
                  </button>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Latest Updates - Full Width Row */}
          <div id="updates" className="mb-6">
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
          <div id="faq" className="mb-6">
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
              <div className="space-y-4">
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
                  {newsletterSuccess ? (
                    <CheckCircle className="w-6 h-6 text-white" />
                  ) : (
                    <Mail className="w-6 h-6 text-white" />
                  )}
                </div>
                <h2 className="text-2xl font-bold">
                  {newsletterSuccess ? "You're Subscribed!" : 'Get Updates'}
                </h2>
              </div>

              {newsletterSuccess ? (
                <p className="text-white/90 text-center">
                  You'll receive launch updates and exclusive early adopter news at{' '}
                  <span className="font-semibold">{newsletterEmail}</span>.
                </p>
              ) : (
                <>
                  <p className="text-white/90 mb-6 text-center">
                    Stay in the loop with the latest features, updates, and exclusive early adopter perks.
                  </p>

                  <form onSubmit={handleNewsletterSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
                    <input
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Enter your email"
                      required
                      className="flex-1 px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                    />
                    <button
                      type="submit"
                      disabled={newsletterLoading}
                      className="px-6 py-3 bg-white text-coral-600 font-semibold rounded-lg hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {newsletterLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Subscribing...
                        </>
                      ) : (
                        'Subscribe'
                      )}
                    </button>
                  </form>

                  {newsletterError && (
                    <p className="text-sm text-white/90 bg-white/10 rounded-lg px-4 py-2 mt-3 max-w-xl mx-auto text-center">
                      {newsletterError}
                    </p>
                  )}

                  <p className="text-xs text-white/70 mt-4 text-center">
                    We respect your privacy. Unsubscribe anytime.
                  </p>
                </>
              )}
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

      {/* Feedback Modal */}
      <FeedbackModal
        open={showFeedbackModal}
        onClose={() => setShowFeedbackModal(false)}
      />

      {/* Scroll to Top Button */}
      <ScrollToTop />
    </main>
  );
}
