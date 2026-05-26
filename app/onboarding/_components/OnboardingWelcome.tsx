// File: app/onboarding/_components/OnboardingWelcome.tsx
// Created: 2026-05-26
// Version: 1.0.0
// RelationFlips™ - Onboarding Step 1: Welcome
// Purpose: First screen new users see after sign-up. Sets context for the flow,
//   gives a "Get started" CTA, and an optional "Skip for now" escape hatch that
//   sends to /dashboard without marking onboarded_at.

'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Heart, Sparkles, MessageCircle, Brain } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { ProgressDots } from './ProgressDots';

export function OnboardingWelcome() {
  const router = useRouter();
  const [skipping, setSkipping] = useState(false);

  const handleSkip = async () => {
    setSkipping(true);
    router.push('/dashboard');
  };

  const handleContinue = () => {
    // PR 5b will wire this to step 2 (profile). Until then, dashboard.
    router.push('/dashboard');
  };

  return (
    <main className="min-h-screen flex flex-col">
      {/* Top: logo + step indicator */}
      <header className="px-6 py-6 flex items-center justify-between">
        <Logo size={32} className="text-coral-500" />
        <ProgressDots total={5} current={1} />
      </header>

      {/* Center content */}
      <section className="flex-1 flex items-center justify-center px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-2xl w-full text-center"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-coral-500 rounded-2xl mb-6 shadow-lg">
            <Heart className="w-8 h-8 text-white" />
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Welcome to RelationFlips
          </h1>
          <p className="text-lg text-gray-700 mb-10 max-w-xl mx-auto">
            Let's set up your account so your first conversation lands on the
            topics that matter most to you. Takes about 2 minutes.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 mb-12 text-left">
            <Feature icon={MessageCircle} title="Real conversations" body="1,000+ prompts across 12 Foundations." />
            <Feature icon={Brain} title="Psychology-backed" body="Built on Gottman, attachment theory, and emotional intelligence research." />
            <Feature icon={Sparkles} title="VibeCheck™ control" body="Dial intensity from Chill to Wild — never awkward, always intentional." />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={handleContinue}
              className="px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-xl hover:from-coral-600 hover:to-coral-700 shadow-lg hover:shadow-xl transition-all duration-200"
            >
              Let's get started
            </button>
            <button
              onClick={handleSkip}
              disabled={skipping}
              className="px-8 py-4 text-base font-medium text-gray-600 hover:text-gray-900 transition-colors disabled:opacity-50"
            >
              {skipping ? 'Taking you in…' : 'Skip for now'}
            </button>
          </div>
        </motion.div>
      </section>
    </main>
  );
}

function Feature({
  icon: Icon,
  title,
  body,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-coral-100 p-5 shadow-sm">
      <div className="w-10 h-10 bg-coral-50 rounded-lg flex items-center justify-center mb-3">
        <Icon className="w-5 h-5 text-coral-600" />
      </div>
      <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-gray-600">{body}</p>
    </div>
  );
}
