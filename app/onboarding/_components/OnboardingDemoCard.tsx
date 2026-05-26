// File: app/onboarding/_components/OnboardingDemoCard.tsx
// Created: 2026-05-26
// Version: 1.0.0
// RelationFlips™ - Onboarding Demo Card (Welcome step)
// Purpose: A single elegant flip card used during /onboarding step 1 to give the
//   user the "aha" moment of flipping a card *before* they enter the flow. Uses
//   Framer Motion 3D rotation directly — no dependency on the production
//   UniversalFlipCard component (which is tightly coupled to flip-session state).
//
// Design intent: Linear/Stripe/Notion — calm, intentional motion. No auto-play,
// no controls. The card invites a single tap. After the tap, parent component
// reveals the "Try it for yourself" CTA.

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

export interface OnboardingDemoCardProps {
  front: string;
  back: string;
  onFlip?: () => void;
}

export function OnboardingDemoCard({ front, back, onFlip }: OnboardingDemoCardProps) {
  const [flipped, setFlipped] = useState(false);

  const handleClick = () => {
    if (flipped) return;
    setFlipped(true);
    onFlip?.();
  };

  // Respect prefers-reduced-motion
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const listener = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, []);

  const flipDuration = reducedMotion ? 0.15 : 0.7;

  return (
    <div
      className="relative w-full max-w-md mx-auto"
      style={{ aspectRatio: '5/7', perspective: '1500px' }}
    >
      <motion.button
        type="button"
        onClick={handleClick}
        aria-label={flipped ? 'Card flipped — showing back' : 'Tap to flip card'}
        aria-pressed={flipped}
        className="absolute inset-0 w-full h-full rounded-3xl outline-none focus-visible:ring-4 focus-visible:ring-coral-300 cursor-pointer"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: flipDuration, ease: [0.4, 0.0, 0.2, 1] }}
        whileHover={{ scale: flipped ? 1 : 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        {/* Front face */}
        <CardFace
          gradient="from-coral-400 via-coral-500 to-coral-600"
          label="A real RelationFlips prompt"
          text={front}
          hint="Tap to flip"
          showHint={!flipped}
        />

        {/* Back face */}
        <CardFace
          gradient="from-purple-500 via-pink-500 to-coral-500"
          label="Now you try"
          text={back}
          rotated
        />
      </motion.button>

      {/* Subtle pulse hint on first render */}
      <AnimatePresence>
        {!flipped && !reducedMotion && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: [0, 0.3, 0], scale: [0.95, 1.05, 1.1] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 0.8, ease: 'easeOut' }}
            className="absolute inset-0 rounded-3xl border-2 border-coral-300 pointer-events-none"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function CardFace({
  gradient,
  label,
  text,
  hint,
  showHint,
  rotated,
}: {
  gradient: string;
  label: string;
  text: string;
  hint?: string;
  showHint?: boolean;
  rotated?: boolean;
}) {
  return (
    <div
      className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${gradient} shadow-2xl flex flex-col p-8 sm:p-10`}
      style={{
        backfaceVisibility: 'hidden',
        transform: rotated ? 'rotateY(180deg)' : undefined,
      }}
    >
      {/* Top label */}
      <div className="flex items-center gap-2 text-white/80 text-xs font-semibold uppercase tracking-wider mb-auto">
        <Sparkles className="w-3.5 h-3.5" />
        <span>{label}</span>
      </div>

      {/* Main text */}
      <p className="text-white text-2xl sm:text-3xl font-semibold leading-tight tracking-tight">
        {text}
      </p>

      {/* Hint footer */}
      <div className="h-6 mt-6 text-white/70 text-sm">
        {showHint && hint && <span>{hint} →</span>}
      </div>
    </div>
  );
}
