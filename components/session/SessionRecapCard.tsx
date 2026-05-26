// File: components/session/SessionRecapCard.tsx
// Created: 2026-05-26
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - End-of-session recap (Phase 5.5 Block 4)
// Purpose: Replaces the silent router.push('/dashboard') exit at question 10
//   with a celebratory recap moment. Shown in-place via a phase swap inside
//   StandardActiveSession (no route change) so it feels like part of the app,
//   not a page navigation.

'use client';

import { memo } from 'react';
import { motion } from 'framer-motion';
import { Heart, Meh, X as Pass, Sparkles, Clock, Layers } from 'lucide-react';

export interface RecapStats {
  total: number;
  love: number;
  meh: number;
  skip: number;
  /** Foundation names actually surfaced during the session. */
  foundations: string[];
  /** Vibe label → count of cards answered in that vibe. */
  vibeCounts: Partial<Record<'chill' | 'bold' | 'wild', number>>;
  /** Wall-clock minutes spent in the session. */
  minutes: number;
}

interface SessionRecapCardProps {
  stats: RecapStats;
  participantNames: string[];
  onAccept: () => void;
  onStartAnother: () => void;
}

function pluralize(count: number, singular: string, plural?: string): string {
  return `${count} ${count === 1 ? singular : plural ?? `${singular}s`}`;
}

export const SessionRecapCard = memo(function SessionRecapCard({
  stats,
  participantNames,
  onAccept,
  onStartAnother,
}: SessionRecapCardProps) {
  const vibesPlayed = (Object.entries(stats.vibeCounts) as [string, number | undefined][])
    .filter(([, count]) => (count ?? 0) > 0)
    .map(([vibe]) => vibe.charAt(0).toUpperCase() + vibe.slice(1));

  return (
    <div className="relative min-h-[100dvh] flex items-center justify-center px-4 py-8">
      <div className="absolute inset-0 relationflips-bg-coral-peach-animated -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-white/60 px-6 py-7 sm:px-8 sm:py-8"
      >
        <div className="flex items-center justify-center w-14 h-14 mx-auto mb-4 rounded-full bg-coral-100">
          <Sparkles className="w-7 h-7 text-coral-500" />
        </div>

        <h2 className="text-2xl font-bold text-gray-900 text-center mb-1">
          Nice work
        </h2>
        <p className="text-sm text-gray-600 text-center mb-6">
          {participantNames.length > 0
            ? `${participantNames.join(' & ')} — ${pluralize(stats.total, 'card')} explored together.`
            : `${pluralize(stats.total, 'card')} explored.`}
        </p>

        {/* Vote breakdown — three pill-shaped tiles */}
        <div className="grid grid-cols-3 gap-2 mb-5">
          <div className="flex flex-col items-center gap-1.5 bg-primary-50 rounded-2xl px-2 py-3">
            <div className="flex items-center gap-1">
              <Heart className="w-4 h-4 text-primary-500 fill-primary-500" />
              <span className="text-lg font-bold text-gray-900 tabular-nums">{stats.love}</span>
            </div>
            <span className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold">Loved</span>
          </div>
          <div className="flex flex-col items-center gap-1.5 bg-gray-100 rounded-2xl px-2 py-3">
            <div className="flex items-center gap-1">
              <Meh className="w-4 h-4 text-gray-500" />
              <span className="text-lg font-bold text-gray-900 tabular-nums">{stats.meh}</span>
            </div>
            <span className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold">Meh</span>
          </div>
          <div className="flex flex-col items-center gap-1.5 bg-red-50 rounded-2xl px-2 py-3">
            <div className="flex items-center gap-1">
              <Pass className="w-4 h-4 text-red-500" />
              <span className="text-lg font-bold text-gray-900 tabular-nums">{stats.skip}</span>
            </div>
            <span className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold">Passed</span>
          </div>
        </div>

        {/* Metadata strip */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-gray-600 mb-7">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-gray-400" />
            {pluralize(Math.max(1, stats.minutes), 'minute')}
          </span>
          {stats.foundations.length > 0 && (
            <span className="inline-flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-gray-400" />
              {pluralize(stats.foundations.length, 'foundation')}
            </span>
          )}
          {vibesPlayed.length > 0 && (
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-gray-400" />
              {vibesPlayed.join(' · ')}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-2.5">
          <button
            onClick={onAccept}
            className="w-full min-h-[56px] rounded-2xl bg-coral-500 text-white font-semibold transition-colors duration-150 hover:bg-coral-600 active:scale-[0.99]"
          >
            Back to dashboard
          </button>
          <button
            onClick={onStartAnother}
            className="w-full min-h-[48px] rounded-2xl bg-white border border-gray-200 text-gray-700 font-medium transition-colors duration-150 hover:bg-gray-50 active:scale-[0.99]"
          >
            Start another
          </button>
        </div>
      </motion.div>
    </div>
  );
});
