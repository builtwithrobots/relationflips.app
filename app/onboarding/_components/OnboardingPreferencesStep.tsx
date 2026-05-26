// File: app/onboarding/_components/OnboardingPreferencesStep.tsx
// Created: 2026-05-26
// Version: 1.0.0
// RelationFlips™ - Onboarding Step 4 (vibe + foundations)
// Purpose: Two-section composer. Top section: 3 vibe cards (Chill/Bold/Wild),
//   each previews a real prompt so the user self-selects on content rather than
//   abstract labels. Bottom section: the 12-Foundation grid — pick exactly 3.
//   Save-as-you-go: default_vibe writes on tap, preferred_foundations writes on
//   Continue. Both go through POST /api/onboarding/preferences which accepts
//   either field independently.

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Logo } from '@/components/brand/Logo';
import { FOUNDATIONS_ARRAY } from '@/lib/constants/foundations';
import { track } from '@/lib/telemetry/events';
import { ProgressDots } from './ProgressDots';

type Vibe = 'chill' | 'bold' | 'wild';

interface VibeOption {
  key: Vibe;
  label: string;
  description: string;
  prompt: string;
  accent: string;
}

// Stage-neutral preview prompts so the same copy works for partner/friend/
// family/solo/group. When the questions table grows tagged previews these can
// move into the DB.
const VIBES: VibeOption[] = [
  {
    key: 'chill',
    label: 'Chill',
    description: 'Warm, low-pressure prompts',
    prompt: 'What’s something small that made you smile this week?',
    accent: 'from-emerald-50 to-emerald-100/40 border-emerald-200',
  },
  {
    key: 'bold',
    label: 'Bold',
    description: 'Honest, a little vulnerable',
    prompt: 'When was the last time you felt truly seen?',
    accent: 'from-coral-50 to-coral-100/40 border-coral-200',
  },
  {
    key: 'wild',
    label: 'Wild',
    description: 'Deep — go where it counts',
    prompt: 'Tell me the version of yourself you’ve never shown anyone.',
    accent: 'from-purple-50 to-purple-100/40 border-purple-200',
  },
];

const REQUIRED_FOUNDATIONS = 3;

interface OnboardingPreferencesStepProps {
  initialVibe: Vibe | null;
  initialFoundations: string[];
}

export function OnboardingPreferencesStep({
  initialVibe,
  initialFoundations,
}: OnboardingPreferencesStepProps) {
  const router = useRouter();
  const [vibe, setVibe] = useState<Vibe | null>(initialVibe);
  const [vibeSaving, setVibeSaving] = useState<Vibe | null>(null);
  const [foundations, setFoundations] = useState<string[]>(
    initialFoundations.slice(0, REQUIRED_FOUNDATIONS)
  );
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    track('onboarding_preferences_viewed', {});
  }, []);

  const handleVibeSelect = async (key: Vibe) => {
    if (vibeSaving) return;
    setVibe(key);
    setVibeSaving(key);
    track('onboarding_vibe_selected', { vibe: key });
    try {
      const res = await fetch('/api/onboarding/preferences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ default_vibe: key }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error || 'Could not save your vibe.');
      }
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Could not save your vibe.');
    } finally {
      setVibeSaving(null);
    }
  };

  const toggleFoundation = (id: string) => {
    setFoundations((prev) => {
      if (prev.includes(id)) {
        track('onboarding_foundation_toggled', {
          foundation: id,
          action: 'remove',
          selected_count: prev.length - 1,
        });
        return prev.filter((f) => f !== id);
      }
      if (prev.length >= REQUIRED_FOUNDATIONS) {
        toast('Tap one you’ve picked to swap it out.', { duration: 2200 });
        return prev;
      }
      track('onboarding_foundation_toggled', {
        foundation: id,
        action: 'add',
        selected_count: prev.length + 1,
      });
      return [...prev, id];
    });
  };

  const canContinue =
    !!vibe && foundations.length === REQUIRED_FOUNDATIONS && !submitting;

  const handleContinue = async () => {
    if (!canContinue || !vibe) return;
    setSubmitting(true);
    try {
      const res = await fetch('/api/onboarding/preferences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ preferred_foundations: foundations }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error || 'Could not save your picks.');
      }
      track('onboarding_preferences_completed', { vibe, foundations });
      // 5e wires the first-session handoff. Until then land on dashboard with
      // the skip flag so the dashboard nudge doesn't loop them back here.
      router.push('/dashboard?skip_onboarding=1');
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Could not save your picks.');
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col">
      <header className="px-6 py-6 flex items-center justify-between max-w-5xl mx-auto w-full">
        <Logo size={28} className="text-coral-500" />
        <ProgressDots total={5} current={4} />
      </header>

      <section className="flex-1 px-6 pb-16">
        <div className="max-w-3xl w-full mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="text-center mb-10"
          >
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900 mb-3">
              Pick your starting point.
            </h1>
            <p className="text-base sm:text-lg text-gray-600">
              Almost there — we&apos;ll line up a session you&apos;ll actually want to do.
            </p>
          </motion.div>

          {/* ── Vibe selector ─────────────────────────────────────────── */}
          <section aria-labelledby="vibe-heading" className="mb-12">
            <h2
              id="vibe-heading"
              className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-4"
            >
              How deep do you want to go?
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              {VIBES.map((opt, i) => {
                const isSelected = vibe === opt.key;
                const isOtherSelected = vibe !== null && !isSelected;
                const isSaving = vibeSaving === opt.key;
                return (
                  <motion.li
                    key={opt.key}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: 0.1 + i * 0.06,
                      ease: 'easeOut',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleVibeSelect(opt.key)}
                      aria-pressed={isSelected}
                      aria-busy={isSaving}
                      className={[
                        'group w-full h-full text-left rounded-2xl border bg-white p-5 transition-all duration-200',
                        'min-h-[180px] flex flex-col',
                        'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-coral-200',
                        'active:scale-[0.99]',
                        isSelected
                          ? 'border-coral-500 ring-4 ring-coral-100 shadow-md scale-[1.01]'
                          : isOtherSelected
                            ? 'border-gray-200 opacity-50'
                            : 'border-gray-200 hover:border-gray-900 hover:shadow-sm',
                      ].join(' ')}
                    >
                      <div className="flex items-baseline justify-between mb-2">
                        <span className="text-lg font-semibold text-gray-900">
                          {opt.label}
                        </span>
                        {isSaving ? (
                          <span
                            className="inline-block w-3.5 h-3.5 border-2 border-coral-500 border-t-transparent rounded-full animate-spin"
                            aria-hidden="true"
                          />
                        ) : (
                          isSelected && (
                            <motion.span
                              initial={{ scale: 0.6, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ duration: 0.2 }}
                              className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-coral-500 text-white text-[10px] font-bold"
                              aria-hidden="true"
                            >
                              ✓
                            </motion.span>
                          )
                        )}
                      </div>
                      <p className="text-sm text-gray-500 mb-4">{opt.description}</p>
                      <div
                        className={[
                          'mt-auto rounded-xl border bg-gradient-to-br p-3.5',
                          opt.accent,
                        ].join(' ')}
                      >
                        <p className="text-[11px] uppercase tracking-wider font-semibold text-gray-500 mb-1.5">
                          Sample
                        </p>
                        <p className="text-sm text-gray-800 leading-snug">
                          &ldquo;{opt.prompt}&rdquo;
                        </p>
                      </div>
                    </button>
                  </motion.li>
                );
              })}
            </ul>
          </section>

          {/* ── Foundations picker ────────────────────────────────────── */}
          <AnimatePresence>
            {vibe && (
              <motion.section
                key="foundations"
                aria-labelledby="foundations-heading"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="mb-12"
              >
                <div className="flex items-baseline justify-between mb-4">
                  <h2
                    id="foundations-heading"
                    className="text-xs uppercase tracking-wider font-semibold text-gray-500"
                  >
                    Pick 3 Foundations to start with
                  </h2>
                  <span
                    className={[
                      'text-xs font-medium tabular-nums',
                      foundations.length === REQUIRED_FOUNDATIONS
                        ? 'text-coral-600'
                        : 'text-gray-500',
                    ].join(' ')}
                    aria-live="polite"
                  >
                    {foundations.length} of {REQUIRED_FOUNDATIONS} picked
                  </span>
                </div>
                <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 sm:gap-3">
                  {FOUNDATIONS_ARRAY.map((f, i) => {
                    const Icon = f.icon;
                    const isSelected = foundations.includes(f.id);
                    const atLimit =
                      foundations.length >= REQUIRED_FOUNDATIONS && !isSelected;
                    return (
                      <motion.li
                        key={f.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.28,
                          delay: 0.04 * i,
                          ease: 'easeOut',
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => toggleFoundation(f.id)}
                          aria-pressed={isSelected}
                          className={[
                            'group w-full min-h-[88px] p-3 rounded-xl border bg-white text-left transition-all duration-150',
                            'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-coral-200',
                            'active:scale-[0.98]',
                            isSelected
                              ? 'shadow-sm'
                              : atLimit
                                ? 'border-gray-200 opacity-50 hover:opacity-70'
                                : 'border-gray-200 hover:border-gray-900',
                          ].join(' ')}
                          style={
                            isSelected
                              ? { borderColor: f.color, boxShadow: `0 0 0 3px ${f.color}1a` }
                              : undefined
                          }
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <span
                              className="inline-flex items-center justify-center w-7 h-7 rounded-lg flex-shrink-0 transition-colors"
                              style={{
                                backgroundColor: isSelected ? f.color : '#f3f4f6',
                                color: isSelected ? '#fff' : '#374151',
                              }}
                            >
                              <Icon className="w-3.5 h-3.5" />
                            </span>
                            <span className="text-sm font-semibold text-gray-900 leading-tight">
                              {f.name}
                            </span>
                          </div>
                          <p className="text-[11px] text-gray-500 leading-snug line-clamp-2">
                            {f.description}
                          </p>
                        </button>
                      </motion.li>
                    );
                  })}
                </ul>
              </motion.section>
            )}
          </AnimatePresence>

          {/* ── Continue ──────────────────────────────────────────────── */}
          <div className="sticky bottom-4 sm:static">
            <motion.button
              type="button"
              onClick={handleContinue}
              disabled={!canContinue}
              aria-busy={submitting}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1, ease: 'easeOut' }}
              className={[
                'w-full min-h-[56px] flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold transition-all duration-200',
                'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-coral-200',
                canContinue
                  ? 'bg-gray-900 text-white hover:bg-gray-800 active:scale-[0.99] shadow-md'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed',
              ].join(' ')}
            >
              {submitting ? (
                <>
                  <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Saving…
                </>
              ) : (
                <>Continue</>
              )}
            </motion.button>
            {!vibe && (
              <p className="mt-2 text-center text-xs text-gray-400">
                Pick a vibe to keep going.
              </p>
            )}
            {vibe && foundations.length < REQUIRED_FOUNDATIONS && (
              <p className="mt-2 text-center text-xs text-gray-400">
                Pick {REQUIRED_FOUNDATIONS - foundations.length} more Foundation
                {REQUIRED_FOUNDATIONS - foundations.length === 1 ? '' : 's'}.
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
