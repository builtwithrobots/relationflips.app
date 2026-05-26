// File: components/landing/FinalCTA.tsx
// Created: 2026-01-25
// Version: 3.0.0
// Last Version: 2.4.0
// RelationFlips™ - Final Call-to-Action Section
// CHANGES v3.0.0: Phase 2 of EA wind-down. Replaced two-path "Free / $15.99 EA" with
//   a single "Free to start, upgrade later" CTA. Removed Stripe EA checkout call,
//   useEarlyAdopterStatus, /launch-updates redirect.

'use client';

import { motion } from 'framer-motion';
import { Sparkles, Check } from 'lucide-react';
import { SignUpButton, SignedIn, SignedOut } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { Container } from '@/components/ui/Container';

export interface FinalCTAProps {
  className?: string;
}

export function FinalCTA({ className = '' }: FinalCTAProps) {
  const router = useRouter();

  return (
    <section id="cta" className={`relative py-20 bg-white shadow-md ${className}`}>
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm text-gray-600 mb-4 uppercase tracking-wide">
            Free to start — upgrade when you're ready
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Get Started
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Sign up free and start flipping cards with your partner today. Unlock RelationFlips Plus™ for AI-powered insights when you want more.
          </p>
        </motion.div>

        {/* Single CTA card */}
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative bg-gradient-to-br from-coral-50 to-peach-50 rounded-2xl p-8 shadow-xl border-2 border-coral-300"
          >
            {/* Sparkle Badge */}
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <div className="bg-coral-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg flex items-center gap-1">
                <Sparkles className="w-4 h-4" />
                <span>Free to Start</span>
              </div>
            </div>

            {/* Benefits */}
            <ul className="space-y-3 mt-6 mb-8">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-coral-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Start with a free RelationFlips account</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-coral-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Conversation cards across the 12 Foundations</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-coral-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">VibeCheck™ control over question intensity</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-coral-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Upgrade to Plus anytime for AI pattern insights</span>
              </li>
            </ul>

            {/* CTA — Free signup */}
            <SignedOut>
              <SignUpButton mode="modal">
                <button className="w-full px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-xl hover:from-coral-600 hover:to-coral-700 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105">
                  Create Your Free Account
                </button>
              </SignUpButton>
            </SignedOut>

            <SignedIn>
              <button
                onClick={() => router.push('/dashboard')}
                className="w-full px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-xl hover:from-coral-600 hover:to-coral-700 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
              >
                Go to Dashboard
              </button>
            </SignedIn>

            <p className="text-xs text-gray-500 text-center mt-4">
              No credit card required. Upgrade anytime.
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
