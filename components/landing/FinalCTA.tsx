// File: components/landing/FinalCTA.tsx
// Created: 2026-01-25
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Final Call-to-Action Section
// CHANGES v2.0.0: Dual-path CTA (Free Updates vs Paid Early Adopter) with placeholder buttons
// Purpose: Clear differentiation between free waitlist and paid sandbox access

'use client';

import { motion } from 'framer-motion';
import { Heart, Mail, Sparkles, Check } from 'lucide-react';
import { Container } from '@/components/ui/Container';

export interface FinalCTAProps {
  className?: string;
}

export function FinalCTA({ className = '' }: FinalCTAProps) {
  // TODO: Wire up free updates button to redirect to /pre-launch-updates
  const handleFreeUpdates = () => {
    console.log('TODO: Redirect to /pre-launch-updates page');
    alert('Pre-launch updates page coming soon!');
  };

  // TODO: Wire up Early Adopter button with auth check and payment flow
  const handleEarlyAdopter = () => {
    console.log('TODO: Check auth state, initiate Stripe payment flow');
    alert('Early Adopter payment flow coming in Phase 2!');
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
            className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-200 hover:border-gray-300 transition-all"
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
            <ul className="space-y-3 mb-8">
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

            {/* CTA Button - FREE */}
            <button
              onClick={handleFreeUpdates}
              className="w-full px-8 py-4 text-lg font-semibold text-gray-900 bg-white border-2 border-gray-300 rounded-xl hover:border-gray-400 hover:bg-gray-50 transition-all duration-200"
            >
              Join Free Waitlist
            </button>
          </motion.div>

          {/* PAID Path - Early Adopter */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative bg-gradient-to-br from-coral-50 to-peach-50 rounded-2xl p-8 shadow-xl border-2 border-coral-300 hover:shadow-2xl transition-all"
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
            <ul className="space-y-3 mb-8">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-coral-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 font-medium">Sandbox access immediately</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-coral-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 font-medium">Community Deck co-creation</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-coral-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 font-medium">Lifetime Standard + 30-day Plus trial</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-coral-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 font-medium">Early Adopter badge & priority support</span>
              </li>
            </ul>

            {/* CTA Button - PAID */}
            <button
              onClick={handleEarlyAdopter}
              className="w-full px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-xl hover:from-coral-600 hover:to-coral-700 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
            >
              Become Early Adopter - $15.99
            </button>

            {/* Limited Time Notice */}
            <p className="text-center text-sm text-gray-600 mt-4">
              🔥 Limited time Early Adopter pricing
            </p>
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
