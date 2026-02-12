// File: components/landing/HeroSection.tsx
// Created: 2026-01-25
// Version: 2.2.0
// Last Version: 2.1.2
// RelationFlips™ - Landing Page Hero Section
// CHANGES v2.2.0: Added conditional "Go to Updates" button for early adopters
// CHANGES v2.1.2: Reduced shadow opacity to 0.06 for very subtle effect

'use client';

import { motion } from 'framer-motion';
import { SignUpButton, SignedIn, SignedOut } from '@clerk/nextjs';
import { Container } from '@/components/ui/Container';
import { HeroCardDemo } from './HeroCardDemo';
import { useEarlyAdopterStatus } from '@/hooks/useEarlyAdopterStatus';
import { useRouter } from 'next/navigation';

export interface HeroSectionProps {
  className?: string;
}

export function HeroSection({ className = '' }: HeroSectionProps) {
  const router = useRouter();
  const { isEarlyAdopter, loading } = useEarlyAdopterStatus();

  const handlePrimaryButton = () => {
    if (isEarlyAdopter) {
      router.push('/launch-updates');
    } else {
      router.push('/dashboard');
    }
  };

  return (
    <section className={`relative overflow-hidden shadow-[0_12px_24px_-6px_rgba(0,0,0,0.06)] ${className}`}>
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
              Evolved conversation cards powered by relationship intelligence. AI analyzes both partners' answers to reveal patterns you can't see alone with RelationFlips Plus™. Experience curated questions with VibeCheck™ control.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <SignedOut>
                <SignUpButton
                  mode="modal"
                  forceRedirectUrl="/waitlist"
                >
                  <button className="px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-xl hover:from-coral-600 hover:to-coral-700 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105">
                    Pre-Launch Portal
                  </button>
                </SignUpButton>
              </SignedOut>

              <SignedIn>
                {!loading && (
                  <button
                    onClick={handlePrimaryButton}
                    className="px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-xl hover:from-coral-600 hover:to-coral-700 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 text-center"
                  >
                    {isEarlyAdopter ? 'Go to Updates' : 'Go to Dashboard'}
                  </button>
                )}
              </SignedIn>

              <button
                onClick={() => {
                  document.getElementById('problem')?.scrollIntoView({ behavior: 'smooth' });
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
                <span>AI-powered pattern insights</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-coral-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>VibeCheck™ technology</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Card Demo */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="flex justify-center items-center"
          >
            <HeroCardDemo />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
