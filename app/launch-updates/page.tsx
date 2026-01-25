// File: app/launch-updates/page.tsx
// Created: 2026-01-25
// Version: 1.0.0
// RelationFlips™ - Pre-Release Launch Updates Page
// Purpose: Authenticated page showing launch progress for waitlist members only

import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { CheckCircle, Sparkles, Gift, Users, Mail, Rocket, Code, TestTube, Bell } from 'lucide-react';
import { NewsletterOptIn } from '@/components/waitlist/NewsletterOptIn';

export default async function LaunchUpdatesPage() {
  const { userId, getToken } = await auth();

  // Note: This page can be accessed by:
  // 1. Authenticated users (waitlist members)
  // 2. Whitelisted IPs (without authentication)
  // Middleware handles the access control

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

    // Redirect admins to dashboard (they have full site access)
    if (isAdmin) {
      redirect('/dashboard');
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-coral-50 via-peach-50 to-white">
      <Container className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          {/* Success Icon */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-coral-500 rounded-full blur-2xl opacity-20 animate-pulse" />
              <div className="relative flex items-center justify-center w-24 h-24 bg-gradient-to-br from-coral-500 to-coral-600 rounded-full shadow-2xl">
                <Rocket className="w-14 h-14 text-white" />
              </div>
            </div>
          </div>

          {/* Main Message */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              You're In! 🎉
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-2">
              Welcome to the RelationFlips founding community
            </p>
            <p className="text-lg text-gray-500">
              We're building something special, and you'll be the first to experience it.
            </p>
          </div>

          {/* Launch Progress Card */}
          <div className="bg-white rounded-2xl shadow-xl border-2 border-coral-200 overflow-hidden mb-8">
            <div className="bg-gradient-to-r from-coral-500 to-coral-600 p-6">
              <h2 className="text-2xl font-bold text-white text-center flex items-center justify-center gap-3">
                <Rocket className="w-7 h-7" />
                Launch Progress
              </h2>
            </div>

            <div className="p-8">
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm font-semibold text-gray-700">Development Status</span>
                  <span className="text-sm font-bold text-coral-600">87% Complete</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-coral-500 to-coral-600 h-4 rounded-full transition-all duration-500"
                    style={{ width: '87%' }}
                  />
                </div>
              </div>

              {/* Status Updates */}
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4 p-4 bg-green-50 border-2 border-green-200 rounded-xl">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-bold text-gray-900">Core Platform Complete</h4>
                      <span className="text-xs font-semibold text-green-600 bg-green-100 px-3 py-1 rounded-full">
                        DONE
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm">
                      All 12 foundations, FlipSession™ system, and card mechanics are live and tested.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-blue-50 border-2 border-blue-200 rounded-xl">
                  <div className="flex-shrink-0 w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                    <Code className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-bold text-gray-900">Final Polish & Testing</h4>
                      <span className="text-xs font-semibold text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
                        IN PROGRESS
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm">
                      Fine-tuning UI, running comprehensive tests, and optimizing performance.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-gray-50 border-2 border-gray-200 rounded-xl">
                  <div className="flex-shrink-0 w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                    <Bell className="w-6 h-6 text-gray-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-bold text-gray-900">Launch & Early Access</h4>
                      <span className="text-xs font-semibold text-gray-600 bg-gray-200 px-3 py-1 rounded-full">
                        UPCOMING
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm">
                      You'll receive an email when we start onboarding. First 100 founders get priority!
                    </p>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="border-t-2 border-gray-200 pt-8">
                <h3 className="text-lg font-bold text-gray-900 mb-6 text-center">
                  Estimated Timeline
                </h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-coral-500 to-coral-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <TestTube className="w-8 h-8 text-white" />
                    </div>
                    <h4 className="font-bold text-gray-900 mb-2">Now</h4>
                    <p className="text-sm text-gray-600">
                      Final testing & refinements
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-peach-400 to-peach-500 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Users className="w-8 h-8 text-white" />
                    </div>
                    <h4 className="font-bold text-gray-900 mb-2">2-3 Weeks</h4>
                    <p className="text-sm text-gray-600">
                      Founder early access begins
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-gray-300 to-gray-400 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Rocket className="w-8 h-8 text-white" />
                    </div>
                    <h4 className="font-bold text-gray-900 mb-2">4-6 Weeks</h4>
                    <p className="text-sm text-gray-600">
                      Public launch to everyone
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Waitlist Status Card */}
          <div className="bg-white rounded-2xl shadow-xl border-2 border-coral-200 overflow-hidden mb-8">
            <div className="bg-gradient-to-r from-coral-500 to-coral-600 p-6">
              <h2 className="text-2xl font-bold text-white text-center">
                Your Waitlist Status
              </h2>
            </div>

            <div className="p-8">
              {/* Position */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-3 bg-coral-50 rounded-full px-8 py-4 mb-4">
                  <Users className="w-6 h-6 text-coral-600" />
                  <div className="text-left">
                    <p className="text-sm text-gray-600 font-medium">Your Position</p>
                    <p className="text-2xl font-bold text-coral-600">#387</p>
                  </div>
                </div>
                <p className="text-gray-600">
                  1,000+ couples already waiting • First 100 get founder benefits
                </p>
              </div>

              {/* Founder Benefits */}
              <div className="space-y-4 mb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4 text-center">
                  Your Founder Benefits
                </h3>

                <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-xl">
                  <div className="flex-shrink-0 w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Lifetime 30% Discount</h4>
                    <p className="text-gray-600 text-sm">
                      Lock in founder pricing forever on all RelationFlips products and subscriptions.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                    <Gift className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">40% Affiliate Commission</h4>
                    <p className="text-gray-600 text-sm">
                      Earn recurring revenue by sharing RelationFlips with friends and couples.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-xl">
                  <div className="flex-shrink-0 w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                    <Bell className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Priority Access & Support</h4>
                    <p className="text-gray-600 text-sm">
                      First to access new features, exclusive updates, and priority customer support.
                    </p>
                  </div>
                </div>
              </div>

              {/* Referral Section */}
              <div className="border-t-2 border-gray-200 pt-8">
                <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">
                  Move Up the List Faster
                </h3>
                <p className="text-gray-600 text-center mb-6">
                  Refer friends and move up 10 spots for each person who joins!
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    readOnly
                    value="https://relationflips.app/ref/YOUR_CODE"
                    className="flex-1 px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-lg text-gray-600 text-sm"
                  />
                  <button className="px-6 py-3 bg-gradient-to-r from-coral-500 to-coral-600 text-white font-semibold rounded-lg hover:from-coral-600 hover:to-coral-700 transition-all duration-200 shadow-md hover:shadow-lg">
                    Copy Link
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter Opt-In */}
          <NewsletterOptIn />

          {/* Latest Updates Section */}
          <div className="bg-white rounded-2xl shadow-xl border-2 border-gray-200 overflow-hidden mb-8 mt-8">
            <div className="bg-gradient-to-r from-gray-700 to-gray-800 p-6">
              <h2 className="text-2xl font-bold text-white text-center flex items-center justify-center gap-3">
                <Mail className="w-7 h-7" />
                Latest Updates
              </h2>
            </div>

            <div className="p-8 space-y-6">
              <div className="border-l-4 border-coral-500 pl-6 py-2">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-bold text-coral-600 bg-coral-100 px-3 py-1 rounded-full">
                    JAN 25, 2026
                  </span>
                  <h3 className="font-bold text-gray-900">Landing Page Launch</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Welcome! We've just launched our pre-release landing page. Waitlist is now open for founding members.
                </p>
              </div>

              <div className="border-l-4 border-gray-300 pl-6 py-2">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-bold text-gray-600 bg-gray-200 px-3 py-1 rounded-full">
                    COMING SOON
                  </span>
                  <h3 className="font-bold text-gray-900">Beta Testing Begins</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  First 100 founders will get exclusive beta access. We'll notify you via email when it's time!
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center text-gray-600">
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
