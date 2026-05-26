// File: app/(features)/flip-session/components/session/StandardActiveSession.tsx
// Created: 2026-01-13
// Version: 5.5.0
// Last Version: 5.4.0
// RelationFlips™ - Standard Session with UniversalFlipCard & VibeCheck
// CHANGES v5.5.0: Phase 5.5 follow-up — de-crowd + restore card animations.
//   - Deleted the wrapping motion.div drag layer that broke 3D perspective +
//     pointer events. Swipe gesture now lives inside UniversalFlipCard's own
//     motion wrapper (which owns perspective + entry/exit translate), exposed
//     via swipeEnabled / onSwipeLeft / onSwipeRight props.
//   - Floating control panel collapsed from a two-row labeled block (~120px)
//     to a single rounded-full row (~56px) holding VibeCheck on the left and
//     ProgressDots on the right. Labels and divider removed (icons + dots are
//     self-evident). Card-area top anchor shifted from +160px to +116px.
//   - Header pb-3→pb-2, footer pt-3→pt-2, vote buttons min-h-[56px]→[52px]
//     (still above the 44px touch-target floor) to reclaim ~12px more.
//   - Total chrome reclaimed: ~76px on a 667px viewport (~11% extra card
//     real-estate), eliminating the cramped feel.
// CHANGES v5.4.0: Phase 5.5 Blocks 3 + 4.
//   - Block 3: error state restyled with on-brand icon-in-circle, primary
//     "Try again" CTA (window.reload) + secondary "Back to dashboard". Mirrors
//     onboarding's coral-button-over-soft-secondary pattern.
//   - Block 4: active card wrapped in a drag-x motion layer. Horizontal swipes
//     past 100px (or with velocity > 500) advance to the next card; swiping
//     right when index > 0 goes back. Drag is disabled while a transition is
//     in flight, when a modal is open, or when prefers-reduced-motion is set.
//   - Block 4: 10th-card completion now routes to a SessionRecapCard (in-place
//     phase swap, no navigation) showing vote breakdown + foundations + vibes
//     + total time. Primary CTA goes to /dashboard; secondary starts another
//     session. onComplete() fires when the user accepts the recap.
// CHANGES v5.3.0: Phase 5.5 Block 2 (motion + state feedback polish).
//   - Vote / vibe-change / session-complete moments now fire Sonner toasts plus
//     navigator.vibrate haptics via the new lib/haptics.ts helper (gated on
//     prefers-reduced-motion). Silent feedback was the biggest "feels like a
//     web page, not an app" tell.
//   - Loading state swapped from a coral spinner to a SkeletonCard rendered in
//     the actual card aspect-ratio frame so the layout never jumps when the
//     first question arrives.
// CHANGES v5.2.0: Phase 5.5 Block 1 (app chrome & touch foundation).
//   - Header pads for safe-area-inset-top and icon buttons grow to 44×44.
//   - Floating control panel uses max-w-[min(22rem,calc(100vw-24px))] so the
//     22rem fixed width never overflows on 320px phones.
//   - Footer pads for safe-area-inset-bottom; vote buttons become min-h-[56px]
//     equal flex columns with active:scale-[0.99] press feedback. Prev/Next
//     turn into 48×48 rounded-full icon steppers — mobile-app shape.
//   - Card-area top/bottom anchors switched to dvh-aware values via inline
//     calc() so the centered card never hides behind the new chrome.
// CHANGES v5.1.0: Phase 5e. Optional onFirstFlip callback fires once when the
//   user makes their first deliberate card flip — onboarding mode uses this to
//   set profiles.onboarded_at without needing a "Finish" button.
// CHANGES v5.0.0: Updated header to use ProgressDots instead of "1/10" format

'use client';

import React, { useState, useEffect, useCallback, useRef, Fragment } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Dialog, Transition } from '@headlessui/react';
import { toast } from 'sonner';
import { Heart, Meh, X as Skip, ChevronLeft, ChevronRight, AlertCircle, Users, HelpCircle, Snowflake, Zap, Flame, Lightbulb, BookOpen } from 'lucide-react';
import { ProgressDots } from '@/components/navigation';
import { personalizeQuestion, type DatabaseQuestion } from '@/lib/utils/question-helpers';
import { UniversalFlipCard } from '@/components/universal-flip-card/UniversalFlipCard';
import { DiscardPile } from '@/components/universal-flip-card/DiscardPile';
import { VibeCheckPillCompact } from '@/components/vibe-check';
import { WhyItMattersModal } from '@/components/cards/WhyItMattersModal';
import { CardBookModal } from '@/components/cards/CardBookModal';
import { getFoundationColor } from '@/components/universal-flip-card/config/foundations';
import { Skeleton } from '@/components/ui/Skeleton';
import * as haptics from '@/lib/haptics';
import { SessionRecapCard, type RecapStats } from '@/components/session/SessionRecapCard';
import { recordSessionCompletion } from '@/components/pwa/InstallPrompt';
import type { CardAnimationState, DiscardCard, AnimationOverrides, VibeLevel } from '@/components/universal-flip-card/types';
import type { CardData, CardOffset } from '@/components/universal-flip-card/hooks/useCardAnimation';
import { ANIMATION_CONFIG } from '@/components/universal-flip-card/config/animations';
import animationConfig from '@/lib/animation-configs/standard-session.json';

const QUESTIONS_PER_SESSION = 10;
const QUESTIONS_PER_VIBE = Math.ceil(QUESTIONS_PER_SESSION * 1.5); // Extra buffer per vibe

interface StandardActiveSessionProps {
  sessionId: string;
  participantNames: string[];
  foundations: string[];
  participantCount: number;
  initialVibe: VibeLevel;
  onComplete: () => void;
  /** Fires once on the user's first deliberate card flip. Used by onboarding
   *  mode to set profiles.onboarded_at without a "Finish" button. */
  onFirstFlip?: () => void;
}

type VoteType = 'love' | 'meh' | 'skip' | null;

// Questions organized by vibe for instant switching
interface QuestionsByVibe {
  chill: DatabaseQuestion[];
  bold: DatabaseQuestion[];
  wild: DatabaseQuestion[];
}

// Helper to generate random offset for pile cards
function generateRandomOffset(maxSkew: number = 2.5, maxRotation: number = 2.0) {
  return {
    x: 0,
    y: 0,
    rotation: (Math.random() - 0.5) * (maxRotation * 2),
    skewY: (Math.random() - 0.5) * (maxSkew * 2)
  };
}

export const StandardActiveSession: React.FC<StandardActiveSessionProps> = ({
  sessionId,
  participantNames,
  foundations,
  participantCount,
  initialVibe,
  onComplete,
  onFirstFlip
}) => {
  const router = useRouter();

  // Animation config from JSON
  const cardAnimationOverrides: AnimationOverrides = {
    flip: { duration: animationConfig.animation.flip.duration },
    entry: { duration: animationConfig.animation.entry.duration },
    exit: { duration: animationConfig.animation.exit.duration },
    rest: animationConfig.animation.rest,
    pile: { stagger: animationConfig.animation.pile.stagger }
  };

  // Animation timing from config (with fallbacks)
  const flipDuration = animationConfig.animation.flip.duration ?? ANIMATION_CONFIG.flip.duration;
  const entryDuration = animationConfig.animation.entry.duration ?? ANIMATION_CONFIG.entry.duration;
  const exitDuration = animationConfig.animation.exit.duration ?? ANIMATION_CONFIG.exit.duration;

  // ============================================================================
  // VIBECHECK STATE - Questions organized by vibe for instant switching
  // ============================================================================
  const [questionsByVibe, setQuestionsByVibe] = useState<QuestionsByVibe>({
    chill: [],
    bold: [],
    wild: []
  });
  const [currentVibe, setCurrentVibe] = useState<VibeLevel>(initialVibe);
  const [currentIndex, setCurrentIndex] = useState(0); // Shared index across all vibes (Option A)
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Animation state
  const [cardRotation, setCardRotation] = useState<number>(180);
  const [animationState, setAnimationState] = useState<CardAnimationState>('entering');
  const [discardPile, setDiscardPile] = useState<DiscardCard[]>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Dropping card state
  const [droppingCard, setDroppingCard] = useState<CardData | null>(null);
  const [droppingCardOffset, setDroppingCardOffset] = useState<CardOffset | null>(null);

  const [votes, setVotes] = useState<Record<number, VoteType>>({});
  const [isVoting, setIsVoting] = useState(false);

  // Modal state for card enrichment
  const [isWhyItMattersOpen, setIsWhyItMattersOpen] = useState(false);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);

  // Modal state for exit confirmation and help
  const [isExitModalOpen, setIsExitModalOpen] = useState(false);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);

  // Phase 5.5 Block 4: active → recap phase swap and a count of cards
  // answered per vibe so the recap can show vibe distribution.
  const [phase, setPhase] = useState<'active' | 'recap'>('active');
  const [vibeCounts, setVibeCounts] = useState<Partial<Record<VibeLevel, number>>>({});
  const sessionStartedAtRef = useRef<number>(Date.now());

  const animationStartedRef = useRef(false);

  // ============================================================================
  // COMPUTED VALUES
  // ============================================================================
  const questions = questionsByVibe[currentVibe];
  const currentQuestion = questions[currentIndex % questions.length]; // Wrap around if needed

  // Block 4: swipe-to-next is enabled only when no transition is in flight, no
  // modal is open, and the user hasn't asked for reduced motion. We read the
  // OS preference once on mount; matchMedia changes mid-session are vanishingly
  // rare and not worth the listener cost.
  const reducedMotionRef = useRef<boolean>(false);
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);
  const swipeEnabled =
    !isTransitioning &&
    !isVoting &&
    !isWhyItMattersOpen &&
    !isBookModalOpen &&
    !isExitModalOpen &&
    !isHelpModalOpen &&
    !reducedMotionRef.current;
  const progress = ((currentIndex + 1) / QUESTIONS_PER_SESSION) * 100;
  const currentVote = votes[currentIndex];
  const totalQuestionsLoaded = questionsByVibe.chill.length + questionsByVibe.bold.length + questionsByVibe.wild.length;

  // Get current question text with personalization
  const getCurrentQuestionText = useCallback((): string => {
    if (!currentQuestion) return '';
    return personalizeQuestion(currentQuestion.question_text, participantNames);
  }, [currentQuestion, participantNames]);

  // Get foundation display (Title Case)
  const getFoundationDisplay = useCallback((): string => {
    if (!currentQuestion?.foundation) return '';
    return currentQuestion.foundation
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  }, [currentQuestion?.foundation]);

  // ============================================================================
  // LOAD QUESTIONS - Pre-fetch ALL vibes for instant VibeCheck switching
  // ============================================================================
  useEffect(() => {
    async function loadAllVibeQuestions() {
      setLoading(true);
      setError(null);

      try {
        console.log('[VibeCheck] Pre-fetching questions for all vibes...');

        const response = await fetch('/api/questions/standard', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            foundations: foundations.length > 0 ? foundations.map(f => f.toLowerCase()) : null,
            participantCount,
            count: QUESTIONS_PER_VIBE,
            allVibes: true // Fetch all vibes at once
          })
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to load questions');
        }

        const { questions: vibeQuestions, totalCount } = await response.json();

        if (!vibeQuestions || totalCount === 0) {
          throw new Error('No questions found');
        }

        console.log(`[VibeCheck] Loaded ${totalCount} questions across all vibes:`, {
          chill: vibeQuestions.chill?.length || 0,
          bold: vibeQuestions.bold?.length || 0,
          wild: vibeQuestions.wild?.length || 0
        });

        setQuestionsByVibe({
          chill: vibeQuestions.chill || [],
          bold: vibeQuestions.bold || [],
          wild: vibeQuestions.wild || []
        });
        setLoading(false);
      } catch (err: any) {
        console.error('❌ Failed to load questions:', err);
        setError(err.message || 'Failed to load questions');
        setLoading(false);
      }
    }

    loadAllVibeQuestions();
  }, [foundations, participantCount]);

  // ============================================================================
  // START ANIMATION - After questions loaded AND config ready
  // ============================================================================
  useEffect(() => {
    if (animationStartedRef.current) return;

    if (totalQuestionsLoaded > 0) {
      console.log('[StandardSession] Starting animation sequence...');
      animationStartedRef.current = true;

      const currentEntryDuration = entryDuration;

      const entryTimer = setTimeout(() => {
        setAnimationState('showing');
      }, currentEntryDuration * 1000);

      const flipTimer = setTimeout(() => {
        setCardRotation(0);
      }, (currentEntryDuration * 1000) + 400);

      return () => {
        clearTimeout(entryTimer);
        clearTimeout(flipTimer);
      };
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalQuestionsLoaded]);

  // ============================================================================
  // VIBECHECK - Handle vibe change with smooth transition
  // ============================================================================
  const handleVibeChange = useCallback((newVibe: VibeLevel) => {
    if (newVibe === currentVibe || isTransitioning) return;

    console.log(`[VibeCheck] Switching vibe: ${currentVibe} → ${newVibe}`);
    setIsTransitioning(true);

    // Two-beat haptic + soft toast confirm the context switch — otherwise the
    // pile drop is the only cue and that's a slow, easily-missed signal.
    haptics.change();
    toast(`Switched to ${newVibe.charAt(0).toUpperCase()}${newVibe.slice(1)}`, { duration: 1400 });

    // Pre-generate offset for dropping card
    const maxSkew = animationConfig.animation.pile.randomness.maxSkew;
    const maxRotation = animationConfig.animation.pile.randomness.maxRotation;
    const targetOffset = generateRandomOffset(maxSkew, maxRotation);

    // Store current card for drop animation
    const exitingCard: CardData = {
      id: currentQuestion?.id || 'vibe-change',
      question: getCurrentQuestionText(),
      foundation: getFoundationDisplay(),
      vibe: currentVibe,
      participantNames: participantNames
    };

    // Step 1: Flip current card to back
    if (cardRotation === 0) {
      setCardRotation(180);
    }

    // Step 2: Drop current card, switch vibe, bring in new card
    setTimeout(() => {
      setDroppingCard(exitingCard);
      setDroppingCardOffset(targetOffset);
      setAnimationState('exiting');

      setTimeout(() => {
        // Add to discard pile
        if (currentQuestion) {
          setDiscardPile(prev => [...prev, {
            id: `discard-${currentQuestion.id}-${Date.now()}`,
            foundation: exitingCard.foundation,
            vibe: exitingCard.vibe,
            participantNames: participantNames,
            offset: targetOffset
          }]);
        }

        // Clear dropping card
        requestAnimationFrame(() => {
          setDroppingCard(null);
          setDroppingCardOffset(null);
        });

        // Switch vibe and advance to next question
        setTimeout(() => {
          setCurrentVibe(newVibe);
          setCurrentIndex(prev => prev + 1);
          setAnimationState('entering');
          setCardRotation(180);

          setTimeout(() => {
            setAnimationState('showing');
            setTimeout(() => {
              setCardRotation(0);
              setIsTransitioning(false);
            }, 300);
          }, entryDuration * 1000);
        }, 50);

      }, exitDuration * 1000);
    }, flipDuration * 1000);

  }, [currentVibe, isTransitioning, currentQuestion, cardRotation, getCurrentQuestionText, getFoundationDisplay, flipDuration, exitDuration, entryDuration]);

  // ============================================================================
  // CARD NAVIGATION
  // ============================================================================
  const firstFlipFiredRef = useRef(false);
  const handleFlip = useCallback(() => {
    if (!isTransitioning) {
      setCardRotation(prev => prev === 0 ? 180 : 0);
      if (!firstFlipFiredRef.current) {
        firstFlipFiredRef.current = true;
        onFirstFlip?.();
      }
    }
  }, [isTransitioning, onFirstFlip]);

  const transitionToNextCard = useCallback(() => {
    if (isTransitioning || !currentQuestion) return;

    setIsTransitioning(true);

    const maxSkew = animationConfig.animation.pile.randomness.maxSkew;
    const maxRotation = animationConfig.animation.pile.randomness.maxRotation;
    const targetOffset = generateRandomOffset(maxSkew, maxRotation);

    const exitingCard: CardData = {
      id: currentQuestion.id,
      question: getCurrentQuestionText(),
      foundation: getFoundationDisplay(),
      vibe: currentVibe,
      participantNames: participantNames
    };

    if (cardRotation === 0) {
      setCardRotation(180);
    }

    // Block 4: tally the vibe the user actually answered in so the recap can
    // surface a vibe distribution. Capture before async timers fire.
    const answeredVibe = currentVibe;
    setVibeCounts(prev => ({ ...prev, [answeredVibe]: (prev[answeredVibe] ?? 0) + 1 }));

    setTimeout(() => {
      setDroppingCard(exitingCard);
      setDroppingCardOffset(targetOffset);
      setAnimationState('exiting');

      setTimeout(() => {
        setDiscardPile(prev => [...prev, {
          id: `discard-${currentQuestion.id}-${Date.now()}`,
          foundation: exitingCard.foundation,
          vibe: exitingCard.vibe,
          participantNames: participantNames,
          offset: targetOffset
        }]);

        requestAnimationFrame(() => {
          setDroppingCard(null);
          setDroppingCardOffset(null);
        });

        if (currentIndex >= QUESTIONS_PER_SESSION - 1) {
          haptics.celebrate();
          recordSessionCompletion();
          setPhase('recap');
          setIsTransitioning(false);
          return;
        }

        setTimeout(() => {
          setCurrentIndex(prev => prev + 1);
          setAnimationState('entering');
          setCardRotation(180);

          setTimeout(() => {
            setAnimationState('showing');
            setTimeout(() => {
              setCardRotation(0);
              setIsTransitioning(false);
            }, 300);
          }, entryDuration * 1000);
        }, 50);

      }, exitDuration * 1000);
    }, flipDuration * 1000);

  }, [isTransitioning, currentQuestion, cardRotation, currentIndex, currentVibe, router, onComplete, flipDuration, exitDuration, entryDuration, getCurrentQuestionText, getFoundationDisplay]);

  const handleVote = async (voteType: VoteType) => {
    if (isVoting || isTransitioning) return;

    setIsVoting(true);
    setVotes(prev => ({ ...prev, [currentIndex]: voteType }));

    // App-feel feedback: brief haptic + lightweight toast so the user knows
    // their tap landed before the card animates out.
    haptics.tap();
    if (voteType === 'love') {
      toast.success('Loved', { duration: 1200 });
    } else if (voteType === 'meh') {
      toast('Saved as meh', { duration: 1200 });
    } else if (voteType === 'skip') {
      toast('Passed', { duration: 1200 });
    }

    setTimeout(() => {
      setIsVoting(false);
      transitionToNextCard();
    }, 300);
  };

  const handleNext = () => {
    if (!isTransitioning) {
      transitionToNextCard();
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0 && !isTransitioning) {
      setDiscardPile(prev => prev.slice(0, -1));
      setCurrentIndex(prev => prev - 1);
      setCardRotation(0);
      setAnimationState('showing');
    }
  };

  const handleExit = () => {
    setIsExitModalOpen(true);
  };

  const confirmExit = () => {
    setIsExitModalOpen(false);
    router.push('/dashboard');
  };

  // ============================================================================
  // LOADING STATE
  // ============================================================================
  if (loading) {
    return (
      <div className="relative min-h-[100dvh] flex items-center justify-center px-6">
        <div className="absolute inset-0 relationflips-bg-coral-peach-animated -z-10" />
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="w-full max-w-[22rem] sm:max-w-[26rem]"
        >
          {/* Card-shaped skeleton so the layout doesn't shift when the first
              real question takes its place. */}
          <div
            className="w-full bg-white/80 backdrop-blur-sm rounded-3xl border border-white/60 shadow-lg p-6 space-y-5"
            style={{ aspectRatio: '5/7' }}
            role="status"
            aria-label="Preparing your session"
          >
            <Skeleton className="h-4 w-24" />
            <div className="space-y-3 pt-6">
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-5/6" />
              <Skeleton className="h-6 w-3/4" />
            </div>
            <div className="pt-8 flex gap-2">
              <Skeleton className="h-3 w-3" variant="circular" />
              <Skeleton className="h-3 w-3" variant="circular" />
              <Skeleton className="h-3 w-3" variant="circular" />
            </div>
            <span className="sr-only">Loading questions…</span>
          </div>
          <p className="text-center text-sm text-gray-700 mt-5 font-medium">Setting things up…</p>
        </motion.div>
      </div>
    );
  }

  if (error || totalQuestionsLoaded === 0) {
    return (
      <div className="relative min-h-[100dvh] flex items-center justify-center p-4">
        <div className="absolute inset-0 relationflips-bg-coral-peach-animated -z-10" />
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="bg-white rounded-3xl shadow-xl border border-gray-200 p-7 max-w-md w-full"
        >
          <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 rounded-full bg-red-50">
            <AlertCircle className="w-6 h-6 text-red-500" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2 text-center">Couldn't load questions</h2>
          <p className="text-sm text-gray-600 mb-6 text-center">
            {error || 'No questions available right now. Give it another try in a moment.'}
          </p>
          <div className="flex flex-col gap-2.5">
            <button
              onClick={() => window.location.reload()}
              className="w-full min-h-[56px] rounded-2xl bg-coral-500 text-white font-semibold transition-colors duration-150 hover:bg-coral-600 active:scale-[0.99]"
            >
              Try again
            </button>
            <button
              onClick={() => router.push('/dashboard')}
              className="w-full min-h-[48px] rounded-2xl bg-white border border-gray-200 text-gray-700 font-medium transition-colors duration-150 hover:bg-gray-50 active:scale-[0.99]"
            >
              Back to dashboard
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // ============================================================================
  // RECAP PHASE (Block 4)
  // ============================================================================
  if (phase === 'recap') {
    const loveCount = Object.values(votes).filter(v => v === 'love').length;
    const mehCount = Object.values(votes).filter(v => v === 'meh').length;
    const skipCount = Object.values(votes).filter(v => v === 'skip').length;
    const minutes = Math.max(
      1,
      Math.round((Date.now() - sessionStartedAtRef.current) / 60000)
    );
    const recapStats: RecapStats = {
      total: QUESTIONS_PER_SESSION,
      love: loveCount,
      meh: mehCount,
      skip: skipCount,
      foundations: foundations,
      vibeCounts,
      minutes,
    };

    return (
      <SessionRecapCard
        stats={recapStats}
        participantNames={participantNames}
        onAccept={() => {
          onComplete();
          router.push('/dashboard');
        }}
        onStartAnother={() => {
          onComplete();
          router.push('/flip-session');
        }}
      />
    );
  }

  // ============================================================================
  // RENDER
  // ============================================================================
  return (
    <div className="relative min-h-[100dvh]">
      <div className="absolute inset-0 relationflips-bg-coral-peach-animated -z-10" />

      {/* Header - Single row only. Safe-area aware (pt env() handles iOS notch).
          Bottom padding tightened to pb-2 so the floating control panel below
          sits flush against the header without crowding the card. */}
      <div
        className="fixed top-0 left-0 right-0 bg-white z-40 px-4 pb-2 shadow-[0_2px_8px_rgba(0,0,0,0.04),inset_0_1px_0_rgba(0,0,0,0.06),inset_0_-2px_6px_rgba(0,0,0,0.02)]"
        style={{ paddingTop: 'calc(env(safe-area-inset-top, 0px) + 10px)' }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {/* Coral square icon */}
              <div className="w-8 h-8 bg-coral-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <Users className="w-4 h-4 text-white" />
              </div>
              {/* Participant names - ALL CAPS with & separator, truncated for mobile */}
              <p className="text-sm font-bold text-gray-900 uppercase tracking-wide truncate max-w-[140px] sm:max-w-none">
                {participantNames.join(' & ')}
              </p>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsHelpModalOpen(true)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-gray-500 hover:text-gray-900 hover:bg-gray-100 active:scale-[0.96] rounded-full transition-all duration-150"
                aria-label="Help"
              >
                <HelpCircle className="w-5 h-5" />
              </button>
              <button
                onClick={handleExit}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-gray-500 hover:text-gray-900 hover:bg-gray-100 active:scale-[0.96] rounded-full transition-all duration-150"
                aria-label="Exit session"
              >
                <Skip className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Unified Control Panel - VibeCheck + Progress on a single row. The
          earlier two-row layout with labels ate ~120px of vertical space and
          made the screen feel cramped; the icons + dots are self-evident on
          their own. */}
      <div
        className="fixed left-0 right-0 z-30 flex justify-center px-3 sm:px-6"
        style={{ top: 'calc(env(safe-area-inset-top, 0px) + 60px)' }}
      >
        <div className="w-full max-w-[min(22rem,calc(100vw-24px))] sm:max-w-[26rem] bg-white/90 backdrop-blur-xl rounded-full shadow-lg border border-gray-200 pl-1 pr-4 sm:pr-5 py-1">
          <div className="flex items-center justify-between gap-3">
            <VibeCheckPillCompact
              currentVibe={currentVibe}
              onVibeChange={handleVibeChange}
              disabled={isTransitioning}
            />
            <ProgressDots
              currentStep={currentIndex}
              totalSteps={QUESTIONS_PER_SESSION}
              size="md"
            />
          </div>
        </div>
      </div>

      {/* Card Area with Discard Pile - Positioned directly below control panel.
          Safe-area aware on top/bottom so the card never hides behind the notch
          or the home indicator. */}
      <div
        className="fixed inset-0 flex items-start justify-center px-6 pt-10 pb-4 sm:px-8 sm:pt-14 sm:pb-6"
        style={{
          top: 'calc(env(safe-area-inset-top, 0px) + 116px)',
          bottom: 'calc(env(safe-area-inset-bottom, 0px) + 68px)'
        }}
      >
        <div className="w-full max-w-[22rem] sm:max-w-[26rem] relative" style={{ aspectRatio: '5/7', maxHeight: '100%' }}>
          <DiscardPile
            discardPile={discardPile}
            droppingCard={droppingCard}
            droppingCardOffset={droppingCardOffset}
            maxVisible={animationConfig.animation.pile.maxVisible}
            spacing={animationConfig.animation.pile.spacing}
            yOffset={animationConfig.animation.pile.yOffset}
            animationOverrides={{ exit: cardAnimationOverrides.exit }}
          />

          <AnimatePresence mode="wait">
            {currentQuestion && (
              <UniversalFlipCard
                key={`${currentVibe}-${currentIndex}`}
                question={getCurrentQuestionText()}
                foundation={getFoundationDisplay()}
                vibe={currentVibe}
                participantNames={participantNames}
                whyItMatters={currentQuestion.why_it_matters}
                hasBook={!!currentQuestion.assignedBook}
                cardRotation={cardRotation}
                animationState={animationState}
                onFlip={handleFlip}
                onWhyItMattersClick={() => setIsWhyItMattersOpen(true)}
                onBookClick={() => setIsBookModalOpen(true)}
                animationOverrides={cardAnimationOverrides}
                // Swipe is hosted inside the card so the 3D perspective and
                // tap-to-flip click handler stay intact. Haptic adapters wrap
                // the underlying transition handlers so the swipe path still
                // buzzes.
                swipeEnabled={swipeEnabled}
                onSwipeLeft={() => {
                  haptics.tap();
                  transitionToNextCard();
                }}
                onSwipeRight={() => {
                  if (currentIndex > 0) {
                    haptics.tap();
                    handlePrevious();
                  }
                }}
              />
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Controls - Footer. Safe-area aware (pb env() handles the iOS home indicator).
          Equal flex columns + 52px vote tiles — comfortably above the 44px touch-
          target floor and matches Material 48dp recommendation, while reclaiming
          vertical room for the card stack. */}
      <div
        className="fixed bottom-0 left-0 right-0 bg-white px-3 sm:px-4 pt-2 shadow-[0_-2px_8px_rgba(0,0,0,0.04),inset_0_-1px_0_rgba(0,0,0,0.06),inset_0_2px_6px_rgba(0,0,0,0.02)]"
        style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 10px)' }}
      >
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={handlePrevious}
              disabled={currentIndex === 0 || isTransitioning}
              aria-label="Previous question"
              className={`w-12 h-12 sm:w-12 sm:h-12 flex-shrink-0 flex items-center justify-center rounded-full transition-all duration-150 active:scale-[0.94] ${
                (currentIndex === 0 || isTransitioning)
                  ? 'text-gray-300 cursor-not-allowed'
                  : 'text-gray-700 bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex-1 flex items-center gap-2 sm:gap-3">
              <motion.button
                onClick={() => handleVote('love')}
                disabled={isVoting || isTransitioning}
                className={`flex-1 flex items-center justify-center gap-2 min-h-[52px] px-2 rounded-2xl font-semibold transition-colors duration-150 active:scale-[0.99] ${
                  currentVote === 'love'
                    ? 'bg-primary-500 text-white border-2 border-primary-500 shadow-md'
                    : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-primary-500'
                } ${(isVoting || isTransitioning) ? 'opacity-60 cursor-not-allowed' : ''}`}
                whileTap={{ scale: isVoting || isTransitioning ? 1 : 0.97 }}
                transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                aria-label="Love this question"
              >
                <Heart className={`w-5 h-5 ${currentVote === 'love' ? 'fill-white' : ''}`} />
                <span className="hidden sm:inline">Love</span>
              </motion.button>
              <motion.button
                onClick={() => handleVote('meh')}
                disabled={isVoting || isTransitioning}
                className={`flex-1 flex items-center justify-center gap-2 min-h-[52px] px-2 rounded-2xl font-semibold transition-colors duration-150 active:scale-[0.99] ${
                  currentVote === 'meh'
                    ? 'bg-gray-700 text-white border-2 border-gray-700 shadow-md'
                    : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-gray-500'
                } ${(isVoting || isTransitioning) ? 'opacity-60 cursor-not-allowed' : ''}`}
                whileTap={{ scale: isVoting || isTransitioning ? 1 : 0.97 }}
                transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                aria-label="Meh on this question"
              >
                <Meh className="w-5 h-5" />
                <span className="hidden sm:inline">Meh</span>
              </motion.button>
              <motion.button
                onClick={() => handleVote('skip')}
                disabled={isVoting || isTransitioning}
                className={`flex-1 flex items-center justify-center gap-2 min-h-[52px] px-2 rounded-2xl font-semibold transition-colors duration-150 active:scale-[0.99] ${
                  currentVote === 'skip'
                    ? 'bg-red-500 text-white border-2 border-red-500 shadow-md'
                    : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-red-500'
                } ${(isVoting || isTransitioning) ? 'opacity-60 cursor-not-allowed' : ''}`}
                whileTap={{ scale: isVoting || isTransitioning ? 1 : 0.97 }}
                transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                aria-label="Pass on this question"
              >
                <Skip className="w-5 h-5" />
                <span className="hidden sm:inline">Pass</span>
              </motion.button>
            </div>

            <button
              onClick={handleNext}
              disabled={isTransitioning}
              aria-label="Next question"
              className={`w-12 h-12 sm:w-12 sm:h-12 flex-shrink-0 flex items-center justify-center rounded-full transition-all duration-150 active:scale-[0.94] ${
                isTransitioning
                  ? 'text-gray-300 cursor-not-allowed'
                  : 'text-gray-700 bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Card Enrichment Modals */}
      <WhyItMattersModal
        isOpen={isWhyItMattersOpen}
        onClose={() => setIsWhyItMattersOpen(false)}
        foundation={getFoundationDisplay()}
        vibe={currentVibe}
        whyItMatters={currentQuestion?.why_it_matters || null}
        foundationColor={currentQuestion ? getFoundationColor(getFoundationDisplay()) : undefined}
      />

      <CardBookModal
        isOpen={isBookModalOpen}
        onClose={() => setIsBookModalOpen(false)}
        book={currentQuestion?.assignedBook || null}
      />

      {/* Exit Confirmation Modal */}
      <Transition appear show={isExitModalOpen} as={Fragment}>
        <Dialog as="div" className="relative z-[9999]" onClose={() => setIsExitModalOpen(false)}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-200"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-150"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-hidden">
            <div className="flex min-h-full items-center justify-center p-4">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-200"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-150"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-sm transform overflow-hidden rounded-2xl bg-white shadow-2xl transition-all">
                  <div className="p-6">
                    <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 rounded-full bg-coral-100">
                      <Skip className="w-6 h-6 text-coral-600" />
                    </div>
                    <Dialog.Title className="text-lg font-bold text-gray-900 text-center mb-2">
                      Exit Session?
                    </Dialog.Title>
                    <p className="text-sm text-gray-600 text-center mb-6">
                      This will take you back to your dashboard. Your session progress will be saved and you can continue from where you left off later.
                    </p>
                    <div className="flex gap-3">
                      <button
                        onClick={() => setIsExitModalOpen(false)}
                        className="flex-1 px-4 py-2.5 rounded-xl font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
                      >
                        No, Stay
                      </button>
                      <button
                        onClick={confirmExit}
                        className="flex-1 px-4 py-2.5 rounded-xl font-semibold text-white bg-coral-500 hover:bg-coral-600 transition-colors"
                      >
                        Yes, Exit
                      </button>
                    </div>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>

      {/* Help Modal */}
      <Transition appear show={isHelpModalOpen} as={Fragment}>
        <Dialog as="div" className="relative z-[9999]" onClose={() => setIsHelpModalOpen(false)}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-200"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-150"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-hidden">
            <div className="flex min-h-full items-center justify-center p-4">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-200"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-150"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-md max-h-[85vh] transform overflow-hidden rounded-2xl bg-white shadow-2xl transition-all flex flex-col">
                  {/* Header */}
                  <div className="px-6 pt-6 pb-4 flex-shrink-0">
                    <div className="flex items-center justify-between">
                      <Dialog.Title className="text-xl font-bold text-gray-900">
                        Welcome to RelationFlips
                      </Dialog.Title>
                      <button
                        onClick={() => setIsHelpModalOpen(false)}
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <Skip className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Scrollable Content */}
                  <div className="px-6 py-4 overflow-y-auto flex-1 min-h-0">
                    <div className="space-y-5">
                      {/* The Philosophy - Both Share - PROMINENT */}
                      <div className="bg-gradient-to-br from-coral-50 to-primary-50 rounded-xl p-5 border-2 border-coral-200 shadow-sm">
                        <h3 className="font-bold text-gray-900 mb-2 text-base">
                          How It Works
                        </h3>
                        <p className="text-sm text-gray-700 leading-relaxed">
                          Each question is for <strong>both of you</strong>. Take turns sharing your perspective. One person shares, then the other. It's not about being right. It's about being real.
                        </p>
                      </div>

                      {/* Divider */}
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
                      </div>

                      {/* Vibe Selector */}
                      <div className="py-1">
                        <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                          <span className="flex items-center gap-1">
                            <Snowflake className="w-4 h-4 text-blue-500" />
                            <Zap className="w-4 h-4 text-amber-500" />
                            <Flame className="w-4 h-4 text-red-500" />
                          </span>
                          Set the Vibe
                        </h3>
                        <p className="text-sm text-gray-600">
                          <strong>Chill</strong> for light conversation, <strong>Bold</strong> for deeper topics, <strong>Wild</strong> for the adventurous. Change anytime.
                        </p>
                      </div>

                      {/* Divider */}
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
                      </div>

                      {/* Cards */}
                      <div className="py-1">
                        <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                          <Lightbulb className="w-4 h-4 text-gray-600" />
                          <BookOpen className="w-4 h-4 text-coral-600" />
                          The Cards
                        </h3>
                        <p className="text-sm text-gray-600 mb-3">
                          Tap to flip and explore. Some cards include special features:
                        </p>
                        <div className="space-y-2 text-sm text-gray-600 ml-2">
                          <div className="flex items-start gap-2">
                            <Lightbulb className="w-4 h-4 text-gray-600 mt-0.5 flex-shrink-0" />
                            <div>
                              <strong className="text-gray-700">Why It Matters</strong> — Discover the deeper context and psychology behind the question
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <BookOpen className="w-4 h-4 text-coral-600 mt-0.5 flex-shrink-0" />
                            <div>
                              <strong className="text-gray-700">Recommended Read</strong> — Curated book recommendations to explore this topic further
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Divider */}
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
                      </div>

                      {/* Reactions */}
                      <div className="py-1">
                        <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                          <Heart className="w-4 h-4 text-primary-500" />
                          <Meh className="w-4 h-4 text-gray-400" />
                          <Skip className="w-4 h-4 text-red-400" />
                          Your Reactions
                        </h3>
                        <p className="text-sm text-gray-600">
                          <strong>Love</strong> the questions that spark great conversation. <strong>Meh</strong> or <strong>Pass</strong> to move on.
                        </p>
                      </div>

                      {/* Divider */}
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
                      </div>

                      {/* Pro Tip - Subtle but visible */}
                      <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                        <p className="text-sm text-gray-600">
                          <strong className="text-gray-700">Pro tip:</strong> Don't rush. The best conversations happen when you slow down and really listen to each other.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="px-6 py-4 border-t border-gray-100 flex-shrink-0">
                    <button
                      onClick={() => setIsHelpModalOpen(false)}
                      className="w-full px-4 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-coral-500 to-primary-500 hover:from-coral-600 hover:to-primary-600 transition-all shadow-md"
                    >
                      Let's Begin
                    </button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </div>
  );
};
