// File: app/onboarding/_components/OnboardingPartnerStep.tsx
// Created: 2026-05-26
// Version: 1.1.0
// Last Version: 1.0.0
// CHANGES v1.1.0: Phase 5d. "I'll do this later" now advances to /onboarding/preferences
//   so partner-stage users still complete vibe + foundations before landing on the dashboard.
// RelationFlips™ - Onboarding Step 3 (partner invite share UI)
// Purpose: Elite share experience. Display the code prominently, one-tap
//   Copy, one-tap SMS on mobile, regenerate with confirm, softer "I'll do
//   this later" escape hatch. Mirrors the calm motion choreography from
//   OnboardingProfileStep.

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Copy, Check, MessageSquare, RefreshCw, X } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { ProgressDots } from './ProgressDots';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';
import { track } from '@/lib/telemetry/events';
import { generateInviteAction } from '../partner/_actions';

const SHARE_MESSAGE = (url: string) =>
  `I want to try something with you. It's a card-based way to have better conversations — takes 2 minutes. → ${url}`;

interface OnboardingPartnerStepProps {
  initialCode: string | null;
  initialJoinUrl: string | null;
}

export function OnboardingPartnerStep({
  initialCode,
  initialJoinUrl,
}: OnboardingPartnerStepProps) {
  const router = useRouter();
  const [code, setCode] = useState(initialCode);
  const [joinUrl, setJoinUrl] = useState(initialJoinUrl);
  const [copied, copy] = useCopyToClipboard();
  const [regenOpen, setRegenOpen] = useState(false);
  const [regenerating, setRegenerating] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Tell the apparent device for the SMS button visibility.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    setIsMobile(isTouch);
  }, []);

  // Telemetry on mount
  useEffect(() => {
    track('onboarding_partner_invite_viewed', { regenerated_already: false });
  }, []);

  const handleCopy = async () => {
    if (!joinUrl) return;
    const success = await copy(joinUrl);
    if (success) {
      track('onboarding_partner_invite_copied', {});
      toast.success('Link copied');
    } else {
      toast.error('Could not copy — try selecting the link manually');
    }
  };

  const handleSms = () => {
    if (!joinUrl) return;
    track('onboarding_partner_invite_sms_opened', {});
    window.location.href = `sms:?&body=${encodeURIComponent(SHARE_MESSAGE(joinUrl))}`;
  };

  const handleRegenerateConfirmed = async () => {
    setRegenerating(true);
    try {
      const result = await generateInviteAction();
      if (result.ok) {
        setCode(result.code);
        setJoinUrl(`${window.location.origin}/join/${result.code}`);
        track('onboarding_partner_invite_regenerated', {});
        toast.success('New link ready');
      } else {
        toast.error(result.error);
      }
    } finally {
      setRegenerating(false);
      setRegenOpen(false);
    }
  };

  const handleSkip = () => {
    track('onboarding_partner_invite_skipped', {});
    router.push('/onboarding/preferences');
  };

  return (
    <main className="min-h-screen flex flex-col">
      <header className="px-6 py-6 flex items-center justify-between max-w-5xl mx-auto w-full">
        <Logo size={28} className="text-coral-500" />
        <ProgressDots total={5} current={3} />
      </header>

      <section className="flex-1 flex items-center justify-center px-6 py-8">
        <div className="max-w-xl w-full mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="text-center mb-8"
          >
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900 mb-3">
              Invite your partner
            </h1>
            <p className="text-base sm:text-lg text-gray-600">
              The good stuff happens with someone else in the room. Send them this link — takes a second.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
            className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-7 shadow-sm"
          >
            {/* The code, large and visible */}
            <p className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-2">
              Your invite link
            </p>
            <div className="font-mono text-base sm:text-lg text-gray-900 break-all bg-gray-50 rounded-lg px-4 py-3 mb-5 select-all">
              {joinUrl ?? <span className="text-gray-400">Generating…</span>}
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={handleCopy}
                disabled={!joinUrl}
                className="group w-full min-h-[56px] flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gray-900 text-white text-base font-semibold hover:bg-gray-800 transition-colors duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-coral-200 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <AnimatePresence mode="wait">
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="inline-flex items-center gap-2"
                    >
                      <Check className="w-4 h-4" />
                      Copied
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="inline-flex items-center gap-2"
                    >
                      <Copy className="w-4 h-4" />
                      Copy link
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              {isMobile && (
                <button
                  type="button"
                  onClick={handleSms}
                  disabled={!joinUrl}
                  className="w-full min-h-[56px] flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-gray-200 bg-white text-gray-900 text-base font-semibold hover:border-gray-900 transition-colors duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-coral-200 disabled:opacity-40"
                >
                  <MessageSquare className="w-4 h-4" />
                  Text it
                </button>
              )}

              <button
                type="button"
                onClick={() => setRegenOpen(true)}
                disabled={!code}
                className="w-full min-h-[44px] flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral-200 rounded-lg disabled:opacity-40"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Get a new link
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3, ease: 'easeOut' }}
            className="mt-8 text-center"
          >
            <button
              type="button"
              onClick={handleSkip}
              className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral-200 rounded px-3 py-1.5"
            >
              I'll do this later
            </button>
          </motion.div>
        </div>
      </section>

      <RegenerateConfirmDialog
        open={regenOpen}
        loading={regenerating}
        onClose={() => !regenerating && setRegenOpen(false)}
        onConfirm={handleRegenerateConfirmed}
      />
    </main>
  );
}

/* ──────────────────────────────────────────────────────────────────────── */
/*  Inline regenerate confirm dialog                                        */
/*  Kept inline (not a separate file) since it's tightly coupled to this    */
/*  step and ~40 LoC. Future toast/dialog needs can use Sonner directly.    */
/* ──────────────────────────────────────────────────────────────────────── */

function RegenerateConfirmDialog({
  open,
  loading,
  onClose,
  onConfirm,
}: {
  open: boolean;
  loading: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !loading) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, loading, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 bg-gray-900/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
          onClick={() => !loading && onClose()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="regen-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-3">
              <h2 id="regen-title" className="text-lg font-semibold text-gray-900">
                Get a new link?
              </h2>
              <button
                type="button"
                onClick={onClose}
                disabled={loading}
                aria-label="Close"
                className="p-1 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-gray-600 mb-5">
              Your current link will stop working. Anyone you've already sent it to
              won't be able to use it.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                disabled={loading}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
              >
                Keep current link
              </button>
              <button
                type="button"
                onClick={onConfirm}
                disabled={loading}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gray-900 hover:bg-gray-800 transition-colors disabled:opacity-60 inline-flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="inline-block w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Generating…
                  </>
                ) : (
                  'Yes, replace it'
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
