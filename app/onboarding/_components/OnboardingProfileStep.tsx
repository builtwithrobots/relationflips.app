// File: app/onboarding/_components/OnboardingProfileStep.tsx
// Created: 2026-05-26
// Version: 1.1.0
// Last Version: 1.0.0
// CHANGES v1.1.0: Phase 5d. Solo path now routes to /onboarding/preferences
//   instead of the dashboard skip flag.
// RelationFlips™ - Onboarding Step 2: Relationship stage
// Purpose: Single-tap tile selector for "who are you here with?" Each tile commits
//   the choice to profiles.relationship_stage and advances. No "Continue" button —
//   the tap IS the action. Linear/Stripe/Notion aesthetic: large whitespace, calm
//   motion, restrained palette, single primary intent.

'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Heart, Users, Home, User, Sparkles } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { ProgressDots } from './ProgressDots';

type StageKey = 'partner' | 'friend' | 'family' | 'solo' | 'group';

interface StageOption {
  key: StageKey;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const OPTIONS: StageOption[] = [
  {
    key: 'partner',
    label: 'My partner',
    description: 'Dating, married, or somewhere in between',
    icon: Heart,
  },
  {
    key: 'friend',
    label: 'A friend',
    description: 'Closer conversations with someone you care about',
    icon: Sparkles,
  },
  {
    key: 'family',
    label: 'A family member',
    description: 'A sibling, parent, or chosen family',
    icon: Home,
  },
  {
    key: 'solo',
    label: 'Just me',
    description: 'For solo reflection — partner stuff later',
    icon: User,
  },
  {
    key: 'group',
    label: 'A small group',
    description: 'Up to 8 people — friends, couples, or family',
    icon: Users,
  },
];

export function OnboardingProfileStep() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState<StageKey | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSelect = async (key: StageKey) => {
    if (submitting) return;
    setSubmitting(key);
    setError(null);

    try {
      const res = await fetch('/api/onboarding/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ relationship_stage: key }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error || 'Could not save. Try again.');
      }

      // Solo users skip the partner-invite step entirely (nobody to invite).
      // Everyone else goes to /onboarding/partner first.
      const next = key === 'solo' ? '/onboarding/preferences' : '/onboarding/partner';
      router.push(next);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.');
      setSubmitting(null);
    }
  };

  return (
    <main className="min-h-screen flex flex-col">
      <header className="px-6 py-6 flex items-center justify-between max-w-5xl mx-auto w-full">
        <Logo size={28} className="text-coral-500" />
        <ProgressDots total={5} current={2} />
      </header>

      <section className="flex-1 flex items-center justify-center px-6 py-8">
        <div className="max-w-2xl w-full mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="text-center mb-10"
          >
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900 mb-3">
              Who are you here with?
            </h1>
            <p className="text-base sm:text-lg text-gray-600">
              We'll tune your first session to match.
            </p>
          </motion.div>

          <ul className="space-y-3">
            {OPTIONS.map((opt, i) => {
              const isLoading = submitting === opt.key;
              const isDisabled = submitting !== null && !isLoading;
              return (
                <motion.li
                  key={opt.key}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.1 + i * 0.05, ease: 'easeOut' }}
                >
                  <button
                    type="button"
                    onClick={() => handleSelect(opt.key)}
                    disabled={isDisabled}
                    aria-busy={isLoading}
                    className={[
                      'group w-full flex items-center gap-4 p-5 rounded-2xl border bg-white text-left transition-all duration-150',
                      'min-h-[72px]', // tap target ≥ 56px
                      isDisabled
                        ? 'opacity-40 cursor-not-allowed border-gray-200'
                        : 'border-gray-200 hover:border-gray-900 hover:shadow-sm focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-coral-200 active:scale-[0.99]',
                      isLoading && 'border-coral-400 ring-4 ring-coral-100',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    <span
                      className={[
                        'flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center transition-colors',
                        isLoading
                          ? 'bg-coral-500 text-white'
                          : 'bg-gray-100 text-gray-700 group-hover:bg-gray-900 group-hover:text-white',
                      ].join(' ')}
                    >
                      <opt.icon className="w-5 h-5" />
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block text-base font-semibold text-gray-900">{opt.label}</span>
                      <span className="block text-sm text-gray-500 mt-0.5">{opt.description}</span>
                    </span>
                    <span className="flex-shrink-0 text-gray-400 group-hover:text-gray-900 transition-colors" aria-hidden="true">
                      {isLoading ? (
                        <span className="inline-block w-4 h-4 border-2 border-coral-500 border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                          <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </ul>

          {error && (
            <p role="alert" className="mt-4 text-sm text-red-600 text-center">
              {error}
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
