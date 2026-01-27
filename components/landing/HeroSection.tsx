// File: components/landing/HeroSection.tsx
// Created: 2026-01-25
// Version: 1.0.0
// RelationFlips™ - Landing Page Hero Section
// Purpose: Main hero with headline, CTA, and card demo

'use client';

import { motion } from 'framer-motion';
import { SignUpButton, SignedIn, SignedOut } from '@clerk/nextjs';
import { Container } from '@/components/ui/Container';

export interface HeroSectionProps {
  className?: string;
}

export function HeroSection({ className = '' }: HeroSectionProps) {
  return (
    <section className={`relative overflow-hidden ${className}`}>
      {/* Animated Coral/Peach Background */}
      <div className="absolute inset-0 relationflips-bg-coral-peach-animated -z-10" />

      <Container className="py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Headline & CTA */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center lg:text-left"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Transform Your Relationship
              <span className="block mt-2 text-coral-600">
                One Card at a Time
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-700 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              RelationFlips™ brings meaningful conversations to your relationship through beautifully designed cards covering 12 essential foundations.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <SignedOut>
                <SignUpButton
                  mode="modal"
                  forceRedirectUrl="/waitlist"
                >
                  <button className="px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-xl hover:from-coral-600 hover:to-coral-700 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105">
                    Join the Waitlist
                  </button>
                </SignUpButton>
              </SignedOut>

              <SignedIn>
                <a
                  href="/dashboard"
                  className="px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-xl hover:from-coral-600 hover:to-coral-700 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 text-center"
                >
                  Go to Dashboard
                </a>
              </SignedIn>

              <button
                onClick={() => {
                  document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-8 py-4 text-lg font-semibold text-gray-900 bg-white border-2 border-gray-200 rounded-xl hover:border-coral-500 hover:text-coral-500 transition-all duration-200"
              >
                Learn More
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-coral-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Research-backed questions</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-coral-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>12 relationship foundations</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="flex justify-center items-center"
          >
            <div className="w-[380px] h-[532px] bg-gradient-to-br from-coral-100 to-primary-100 rounded-2xl shadow-xl flex items-center justify-center">
              <div className="text-center p-8">
                <div className="text-6xl mb-4">💬</div>
                <p className="text-xl font-semibold text-gray-700">Card Demo</p>
                <p className="text-sm text-gray-500 mt-2">Coming Soon</p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
