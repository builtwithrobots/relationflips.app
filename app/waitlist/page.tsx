// File: app/waitlist/page.tsx
// Created: 2026-01-25
// Version: 1.0.0
// RelationFlips™ - Waitlist Confirmation Page (Clerk Protected)
// Purpose: Post-signup landing page with waitlist status

import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { CheckCircle, Sparkles, Gift, Users, Mail } from 'lucide-react';

export default async function WaitlistPage() {
  const { userId } = await auth();

  // Redirect to sign-in if not authenticated
  if (!userId) {
    redirect('/sign-in?redirect_url=/waitlist');
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-coral-50 via-peach-50 to-white">
      <Container className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto">
          {/* Success Icon */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-coral-500 rounded-full blur-2xl opacity-20 animate-pulse" />
              <div className="relative flex items-center justify-center w-24 h-24 bg-gradient-to-br from-coral-500 to-coral-600 rounded-full shadow-2xl">
                <CheckCircle className="w-14 h-14 text-white" />
              </div>
            </div>
          </div>

          {/* Main Message */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              You're on the List! 🎉
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Welcome to the RelationFlips founding community. We're thrilled to have you join us
              on this journey to transform relationships.
            </p>
          </div>

          {/* Status Card */}
          <div className="bg-white rounded-2xl shadow-xl border-2 border-coral-200 overflow-hidden mb-8">
            {/* Header */}
            <div className="bg-gradient-to-r from-coral-500 to-coral-600 p-6">
              <h2 className="text-2xl font-bold text-white text-center">
                Your Waitlist Status
              </h2>
            </div>

            {/* Content */}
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

              {/* Benefits */}
              <div className="space-y-4 mb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  What's Next?
                </h3>

                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                  <div className="flex-shrink-0 w-10 h-10 bg-coral-100 rounded-full flex items-center justify-center">
                    <Mail className="w-5 h-5 text-coral-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Check Your Email</h4>
                    <p className="text-gray-600 text-sm">
                      We've sent you a confirmation email with important details about early access.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                  <div className="flex-shrink-0 w-10 h-10 bg-coral-100 rounded-full flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-coral-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Early Access Notifications</h4>
                    <p className="text-gray-600 text-sm">
                      You'll be notified when we start onboarding users. Founders get first priority!
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                  <div className="flex-shrink-0 w-10 h-10 bg-coral-100 rounded-full flex items-center justify-center">
                    <Gift className="w-5 h-5 text-coral-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Exclusive Benefits</h4>
                    <p className="text-gray-600 text-sm">
                      Lifetime discount, 40% affiliate commission, and special founder features.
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
                  <button className="px-6 py-3 bg-gradient-to-r from-coral-500 to-coral-600 text-white font-semibold rounded-lg hover:from-coral-600 hover:to-coral-700 transition-all duration-200">
                    Copy Link
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Info */}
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
