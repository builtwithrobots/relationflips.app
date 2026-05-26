// File: app/onboarding/launching/_components/OnboardingLaunch.tsx
// Created: 2026-05-26
// Version: 1.0.0
// RelationFlips™ - Onboarding launch transition + first-session host
// Purpose: Calls POST /api/onboarding/launch on mount, shows a calm transition
//   while the row is being created, then renders the real StandardActiveSession
//   directly. First card flip fires POST /api/onboarding/complete (set up via
//   the new onFirstFlip prop on StandardActiveSession), which marks the user
//   as onboarded. No "Finish" button — the moment IS the completion.

'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Logo } from '@/components/brand/Logo';
import { StandardActiveSession } from '@/app/(features)/flip-session/components/session/StandardActiveSession';
import { track } from '@/lib/telemetry/events';

type LaunchFailureReason =
  | 'unauthorized'
  | 'profile_missing'
  | 'already_onboarded'
  | 'preferences_incomplete'
  | 'session_create_failed';

interface LaunchSuccess {
  ok: true;
  sessionId: string;
  foundations: string[];
  vibe: 'chill' | 'bold' | 'wild';
  participantNames: string[];
  participantCount: number;
}

type LaunchResponse = LaunchSuccess | { ok: false; reason: LaunchFailureReason };

export function OnboardingLaunch() {
  const router = useRouter();
  const [session, setSession] = useState<LaunchSuccess | null>(null);
  const [error, setError] = useState<string | null>(null);
  const launchedRef = useRef(false);
  const completeFiredRef = useRef(false);

  useEffect(() => {
    if (launchedRef.current) return;
    launchedRef.current = true;
    track('onboarding_launching_viewed', {});

    (async () => {
      try {
        const res = await fetch('/api/onboarding/launch', { method: 'POST' });
        const body = (await res.json().catch(() => null)) as LaunchResponse | null;

        if (res.ok && body && body.ok) {
          track('onboarding_session_created', { session_id: body.sessionId });
          setSession(body);
          return;
        }

        const reason = (body && !body.ok && body.reason) || 'session_create_failed';
        track('onboarding_launch_failed', { reason });

        // Route around expected failures so the user never sees a dead-end.
        if (reason === 'already_onboarded') {
          router.replace('/dashboard');
          return;
        }
        if (reason === 'preferences_incomplete') {
          router.replace('/onboarding/preferences');
          return;
        }
        if (reason === 'unauthorized') {
          router.replace('/sign-in?redirect_url=%2Fonboarding%2Flaunching');
          return;
        }
        setError('We couldn’t set up your session. Try again in a moment.');
      } catch (err) {
        console.error('[onboarding/launch]', err);
        track('onboarding_launch_failed', { reason: 'session_create_failed' });
        setError('We couldn’t set up your session. Try again in a moment.');
      }
    })();
  }, [router]);

  const handleFirstFlip = () => {
    if (completeFiredRef.current) return;
    completeFiredRef.current = true;
    track('onboarding_first_card_flipped', {});
    void fetch('/api/onboarding/complete', { method: 'POST' }).catch((err) => {
      // Non-fatal — the user is mid-session. The dashboard nudge will route
      // them back to /onboarding/launching on next visit, and the launch
      // endpoint will create a fresh session. Logged for visibility.
      console.warn('[onboarding/complete] non-fatal failure:', err);
    });
    toast.success('You’re in. Welcome to RelationFlips.', { duration: 4000 });
  };

  const handleSessionExit = () => {
    router.push('/dashboard');
  };

  return (
    <AnimatePresence mode="wait">
      {!session && !error && <SettingUpTransition key="loading" />}
      {error && (
        <motion.main
          key="error"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="min-h-screen flex items-center justify-center px-6"
        >
          <div className="max-w-sm w-full text-center">
            <p className="text-base text-gray-800 mb-5">{error}</p>
            <button
              type="button"
              onClick={() => {
                launchedRef.current = false;
                setError(null);
                // Re-trigger effect via state churn.
                setSession(null);
                router.refresh();
              }}
              className="inline-flex min-h-[48px] items-center justify-center px-5 py-2.5 rounded-xl bg-gray-900 text-white text-sm font-semibold hover:bg-gray-800 transition-colors"
            >
              Try again
            </button>
          </div>
        </motion.main>
      )}
      {session && (
        <motion.div
          key="session"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <StandardActiveSession
            sessionId={session.sessionId}
            participantNames={session.participantNames}
            participantCount={session.participantCount}
            foundations={session.foundations}
            initialVibe={session.vibe}
            onComplete={handleSessionExit}
            onFirstFlip={handleFirstFlip}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SettingUpTransition() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen flex flex-col items-center justify-center px-6"
    >
      <div className="absolute inset-0 relationflips-bg-coral-peach-static -z-10" aria-hidden="true" />
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="text-center"
      >
        <Logo size={36} className="text-coral-500 mx-auto mb-6" />
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-gray-900 mb-3">
          Setting up your first session…
        </h1>
        <p className="text-base text-gray-600 mb-8 max-w-sm">
          Lining up cards tuned to your picks. This only takes a second.
        </p>
        <div className="flex items-center justify-center gap-1.5" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="w-2 h-2 rounded-full bg-coral-500"
              animate={{ opacity: [0.3, 1, 0.3], y: [0, -4, 0] }}
              transition={{
                duration: 1.1,
                repeat: Infinity,
                delay: i * 0.16,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      </motion.div>
    </motion.main>
  );
}
