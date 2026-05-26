// File: app/onboarding/_components/OnboardingWelcome.tsx
// Created: 2026-05-26
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Onboarding Step 1: Welcome
// CHANGES v2.0.0: Phase 5b. Redesigned around a live card-flip moment. Removed
//   feature cards (tell, don't show) and dropped "Skip for now" from step 1
//   (the steps are short — no escape hatch needed this early). Primary CTA
//   reveals only after the user flips the card.

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Logo } from '@/components/brand/Logo';
import { ProgressDots } from './ProgressDots';
import { OnboardingDemoCard } from './OnboardingDemoCard';

const DEMO_PROMPTS = {
  front: "What's a moment you felt unmistakably loved?",
  back: "Your turn: pick a topic and we'll start with the right kind of question for you both.",
};

export function OnboardingWelcome() {
  const router = useRouter();
  const [hasFlipped, setHasFlipped] = useState(false);

  const handleContinue = () => {
    router.push('/onboarding/profile');
  };

  return (
    <main className="min-h-screen flex flex-col">
      <header className="px-6 py-6 flex items-center justify-between max-w-5xl mx-auto w-full">
        <Logo size={28} className="text-coral-500" />
        <ProgressDots total={5} current={1} />
      </header>

      <section className="flex-1 flex items-center justify-center px-6 py-8">
        <div className="max-w-xl w-full mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-center mb-10"
          >
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900 mb-3">
              First, see how this works.
            </h1>
            <p className="text-base sm:text-lg text-gray-600">
              Tap the card. Then we'll set you up in under a minute.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
          >
            <OnboardingDemoCard
              front={DEMO_PROMPTS.front}
              back={DEMO_PROMPTS.back}
              onFlip={() => setHasFlipped(true)}
            />
          </motion.div>

          <AnimatePresence>
            {hasFlipped && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="mt-10 flex justify-center"
              >
                <button
                  onClick={handleContinue}
                  autoFocus
                  className="px-8 py-3.5 text-base font-medium text-white bg-gray-900 hover:bg-gray-800 rounded-xl transition-colors duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-coral-200 inline-flex items-center gap-2"
                >
                  Try it for yourself
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3.5 8h9m0 0L8.5 4m4 4l-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </main>
  );
}
