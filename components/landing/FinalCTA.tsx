// File: components/landing/FinalCTA.tsx
// Created: 2026-01-25
// Version: 2.4.0
// Last Version: 2.3.0
// RelationFlips™ - Final Call-to-Action Section
// CHANGES v2.4.0:
// - Added conditional button logic based on Early Adopter status
// - Early Adopters see "Access FlipSession™ Beta" instead of purchase button
// CHANGES v2.3.0:
// - "Become Early Adopter" button now initiates Stripe checkout and redirects to /launch-updates
// - Added error handling for checkout failures

'use client';

import { motion } from 'framer-motion';
import { Heart, Mail, Sparkles, Check } from 'lucide-react';
import { useAuth, useClerk } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { InfoPopover } from '@/components/ui/InfoPopover';
import { useEarlyAdopterStatus } from '@/hooks/useEarlyAdopterStatus';

export interface FinalCTAProps {
  className?: string;
}

export function FinalCTA({ className = '' }: FinalCTAProps) {
  const { isSignedIn } = useAuth();
  const { openSignUp } = useClerk();
  const router = useRouter();
  const { isEarlyAdopter, loading } = useEarlyAdopterStatus();

  // Handle Stay Updated button - opens Clerk sign up modal or goes to /launch-updates if signed in
  const handleStayUpdated = () => {
    if (isSignedIn) {
      // Signed in - go to launch updates page
      router.push('/launch-updates');
    } else {
      // Not signed in - open Clerk sign up modal
      openSignUp();
    }
  };

  // Handle Early Adopter button - Stripe API then redirect to /launch-updates
  const handleEarlyAdopter = async () => {
    // If already an Early Adopter, go to launch updates
    if (isEarlyAdopter) {
      router.push('/launch-updates');
      return;
    }

    if (isSignedIn) {
      // Initiate Stripe checkout for Early Adopter
      try {
        const response = await fetch('/api/checkout/early-adopter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        });

        const data = await response.json();

        if (!response.ok) {
          alert(data.error || 'Failed to create checkout session');
          return;
        }

        // Redirect to Stripe Checkout
        if (data.url) {
          window.location.href = data.url;
        }
      } catch (error) {
        console.error('Early Adopter checkout error:', error);
        alert('Failed to start checkout. Please try again.');
      }
    } else {
      // Not signed in - open Clerk sign up modal
      openSignUp();
    }
  };

  // Info content for popovers
  const infoContent = {
    communityDeck: "Our pre-launch community deck will consist of questions the early adopters will submit and vote on which will be available for all early adopters to use with forever.",
    standardLifetime: "RelationFlips Standard is the base deck with more that 1,000 questions across 12 foundations. Buy once and it's forever yours. Free deck updates and releases keep it fresh.",
    plusTrial: "RelationFlips Plus is our Relationship Intelligence tool that uses AI to give insights to each session you have with your partner. It's like having a relationship coach in your pocket.",
    developerFeedback: "Be part of shaping the creative outcome of the app. Likes, dislikes and what you'd like to see."
  };

  return (
    <section id="cta" className={`relative py-20 overflow-hidden bg-white shadow-[0_12px_24px_-6px_rgba(0,0,0,0.06)] ${className}`}>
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
            Sign up for free pre-launch updates
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Get Started
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose your path to better relationships
          </p>
        </motion.div>

        {/* Two-Path Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* FREE Path - Pre-Launch Updates */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-200 hover:border-gray-300 transition-all flex flex-col"
          >
            {/* Icon & Title */}
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gray-100 rounded-xl">
                <Mail className="w-6 h-6 text-gray-700" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Join the Waitlist</h3>
                <p className="text-sm text-gray-600">Free - No commitment</p>
              </div>
            </div>

            {/* Benefits */}
            <ul className="space-y-3 mb-8 flex-1">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Follow the product development journey</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Free access to the pre-launch updates page</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">No credit card required</span>
              </li>
            </ul>

            {/* CTA Button - FREE - Always at bottom */}
            <button
              onClick={handleStayUpdated}
              className="w-full px-8 py-4 text-lg font-semibold text-gray-900 bg-white border-2 border-gray-300 rounded-xl hover:border-gray-400 hover:bg-gray-50 transition-all duration-200"
            >
              {isSignedIn ? 'View Pre-Launch Updates' : 'Get Started'}
            </button>
          </motion.div>

          {/* PAID Path - Early Adopter */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative bg-gradient-to-br from-coral-50 to-peach-50 rounded-2xl p-8 shadow-xl border-2 border-coral-300 hover:shadow-2xl transition-all flex flex-col"
          >
            {/* Popular Badge */}
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <div className="bg-coral-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg flex items-center gap-1">
                <Sparkles className="w-4 h-4" />
                <span>Most Popular</span>
              </div>
            </div>

            {/* Icon & Title */}
            <div className="flex items-center gap-3 mb-6 mt-2">
              <div className="p-3 bg-coral-500 rounded-xl">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Early Adopter</h3>
                <p className="text-sm text-coral-700 font-semibold">Use sandbox TODAY</p>
              </div>
            </div>

            {/* Pricing */}
            <div className="mb-6">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-gray-900">$15.99</span>
                <span className="text-gray-600 line-through">$24.99</span>
              </div>
              <p className="text-sm text-gray-600">One-time payment • Lifetime access</p>
            </div>

            {/* Benefits */}
            <ul className="space-y-3 mb-8 flex-1">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-coral-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 font-medium">Sandbox access immediately</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-coral-500 flex-shrink-0 mt-0.5" />
                <div className="flex items-center gap-1">
                  <span className="text-gray-700 font-medium">Community Deck</span>
                  <InfoPopover content={infoContent.communityDeck} />
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-coral-500 flex-shrink-0 mt-0.5" />
                <div className="flex items-center gap-1">
                  <span className="text-gray-700 font-medium">RelationFlips Standard Lifetime owner</span>
                  <InfoPopover content={infoContent.standardLifetime} />
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-coral-500 flex-shrink-0 mt-0.5" />
                <div className="flex items-center gap-1">
                  <span className="text-gray-700 font-medium">RelationFlips Plus free for 30 days</span>
                  <InfoPopover content={infoContent.plusTrial} />
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-coral-500 flex-shrink-0 mt-0.5" />
                <div className="flex items-center gap-1">
                  <span className="text-gray-700 font-medium">Submit developer feedback</span>
                  <InfoPopover content={infoContent.developerFeedback} />
                </div>
              </li>
            </ul>

            {/* CTA Button - PAID - Always at bottom */}
            {!loading && (
              <button
                onClick={handleEarlyAdopter}
                className="w-full px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-xl hover:from-coral-600 hover:to-coral-700 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
              >
                {isEarlyAdopter ? 'Go to Updates' : 'Become Early Adopter - $15.99'}
              </button>
            )}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
