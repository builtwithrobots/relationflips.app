// File: components/landing/FinalCTA.tsx
// Created: 2026-01-25
// Version: 2.1.0
// Last Version: 2.0.0
// RelationFlips™ - Final Call-to-Action Section
// CHANGES v2.1.0:
// - Conditional button: "Get Started" for unauthenticated users (Clerk sign up), link to /pre-launch-updates for authenticated
// - Buttons aligned at bottom on all devices
// - Info icons on Early Adopter benefits using InfoPopover component
// - Updated copy: Community Deck, RelationFlips Standard Lifetime owner, RelationFlips Plus free for 30 days
// - Fire icon (Lucide) on "Limited time" text above button

'use client';

import { motion } from 'framer-motion';
import { Heart, Mail, Sparkles, Check, Flame } from 'lucide-react';
import { useAuth } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { InfoPopover } from '@/components/ui/InfoPopover';

export interface FinalCTAProps {
  className?: string;
}

export function FinalCTA({ className = '' }: FinalCTAProps) {
  const { isSignedIn } = useAuth();
  const router = useRouter();

  // Handle Stay Updated button - conditional based on auth state
  const handleStayUpdated = () => {
    if (isSignedIn) {
      // Signed in - go to pre-launch updates page
      router.push('/pre-launch-updates');
    } else {
      // Not signed in - open Clerk sign up modal
      const signUpButton = document.querySelector('[data-clerk-sign-up-button]');
      if (signUpButton instanceof HTMLElement) {
        signUpButton.click();
      }
    }
  };

  // TODO: Wire up Early Adopter button with auth check and payment flow
  const handleEarlyAdopter = () => {
    console.log('TODO: Check auth state, initiate Stripe payment flow');
    alert('Early Adopter payment flow coming in Phase 2!');
  };

  // Info content for popovers
  const infoContent = {
    communityDeck: "Our pre-launch community deck will consist of questions the early adopters will submit and vote on which will be available for all early adopters to use with forever.",
    standardLifetime: "RelationFlips Standard is the base deck with more that 1,000 questions across 12 foundations. Buy once and it's forever yours. Free deck updates and releases keep it fresh.",
    plusTrial: "RelationFlips Plus is our Relationship Intelligence tool that uses AI to give insights to each session you have with your partner. It's like having a relationship coach in your pocket."
  };

  return (
    <section id="cta" className={`py-20 bg-gray-50 ${className}`}>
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
                <h3 className="text-2xl font-bold text-gray-900">Stay Updated</h3>
                <p className="text-sm text-gray-600">Free - No commitment</p>
              </div>
            </div>

            {/* Benefits */}
            <ul className="space-y-3 mb-8 flex-1">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Free pre-launch updates & exclusive content</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">No credit card required</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">First to know about Early Adopter benefits</span>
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
            </ul>

            {/* Limited Time Notice - Above button with fire icon */}
            <div className="text-center mb-3">
              <p className="text-sm text-gray-600 flex items-center justify-center gap-1">
                <Flame className="w-4 h-4 text-coral-500" />
                <span>Limited time Early Adopter pricing</span>
              </p>
            </div>

            {/* CTA Button - PAID - Always at bottom */}
            <button
              onClick={handleEarlyAdopter}
              className="w-full px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-xl hover:from-coral-600 hover:to-coral-700 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
            >
              Become Early Adopter - $15.99
            </button>
          </motion.div>
        </div>

        {/* Bottom Trust Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600">
            Join couples transforming their relationships through meaningful conversations 💕
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
