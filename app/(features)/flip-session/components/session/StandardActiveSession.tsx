// File: app/(features)/flip-session/components/session/StandardActiveSession.tsx
// Created: 2026-01-13
// Version: 2.5.0
// Last Version: 2.4.0
// RelationFlips™ - Standard Session with UniversalFlipCard
// CHANGES: Add droppingCard state for proper card back animation during transition

'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Loader2, Heart, Meh, X as Skip, ChevronLeft, ChevronRight, AlertCircle, Users } from 'lucide-react';
import { personalizeQuestion, type DatabaseQuestion } from '@/lib/utils/question-helpers';
import { useAnimationConfig } from '@/hooks/useAnimationConfig';
import { UniversalFlipCard } from '@/components/universal-flip-card/UniversalFlipCard';
import { DiscardPile } from '@/components/universal-flip-card/DiscardPile';
import type { CardAnimationState, DiscardCard, AnimationOverrides } from '@/components/universal-flip-card/types';
import type { CardData, CardOffset } from '@/components/universal-flip-card/hooks/useCardAnimation';
import { ANIMATION_CONFIG } from '@/components/universal-flip-card/config/animations';

const QUESTIONS_PER_SESSION = 20;

interface StandardActiveSessionProps {
  sessionId: string;
  participantNames: string[];
  foundations: string[];
  participantCount: number;
  initialVibe: 'chill' | 'bold' | 'wild';
  onComplete: () => void;
}

type VoteType = 'love' | 'meh' | 'skip' | null;

// Helper to generate random offset for pile cards
// Uses config values for maxSkew and maxRotation (defaults: 2.5, 2.0)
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
  onComplete
}) => {
  const router = useRouter();

  // Fetch animation config - try component-specific first, fall back to universal-flip-card
  const { config: componentConfig, animationOverrides, isLoading: configLoading } = useAnimationConfig('standard-session');
  const { config: universalConfig, isLoading: universalConfigLoading } = useAnimationConfig('universal-flip-card');

  // Wait for BOTH configs to finish loading
  const isConfigReady = !configLoading && !universalConfigLoading;

  // Use component config if available, otherwise universal, otherwise defaults
  const animConfig = componentConfig || universalConfig || null;

  // Build animation overrides from config
  const cardAnimationOverrides: AnimationOverrides | null = animConfig ? {
    flip: { duration: animConfig.flip.duration },
    entry: { duration: animConfig.entry.duration },
    exit: { duration: animConfig.exit.duration },
    rest: animConfig.rest,
    pile: { stagger: animConfig.pile.stagger }
  } : null;

  // Animation timing from config (with fallbacks)
  const flipDuration = animConfig?.flip?.duration ?? ANIMATION_CONFIG.flip.duration;
  const entryDuration = animConfig?.entry?.duration ?? ANIMATION_CONFIG.entry.duration;
  const exitDuration = animConfig?.exit?.duration ?? ANIMATION_CONFIG.exit.duration;
  const restDuration = animConfig?.rest ?? ANIMATION_CONFIG.rest;

  const [questions, setQuestions] = useState<DatabaseQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Animation state
  const [cardRotation, setCardRotation] = useState<number>(180); // Start showing back
  const [animationState, setAnimationState] = useState<CardAnimationState>('entering');
  const [discardPile, setDiscardPile] = useState<DiscardCard[]>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Dropping card state - shows card back animation falling into pile
  const [droppingCard, setDroppingCard] = useState<CardData | null>(null);
  const [droppingCardOffset, setDroppingCardOffset] = useState<CardOffset | null>(null);

  const [votes, setVotes] = useState<Record<number, VoteType>>({});
  const [isVoting, setIsVoting] = useState(false);

  // Use ref instead of state - changing this should NOT trigger re-render/cleanup
  const animationStartedRef = useRef(false);

  const progress = ((currentIndex + 1) / QUESTIONS_PER_SESSION) * 100;
  const currentQuestion = questions[currentIndex];
  const currentVote = votes[currentIndex];

  // Get current question text with personalization (memoized for stable reference)
  const getCurrentQuestionText = useCallback((): string => {
    if (!currentQuestion) return '';
    return personalizeQuestion(currentQuestion.question_text, participantNames);
  }, [currentQuestion, participantNames]);

  // Get foundation display (Title Case) (memoized for stable reference)
  const getFoundationDisplay = useCallback((): string => {
    if (!currentQuestion?.foundation) return '';
    return currentQuestion.foundation
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  }, [currentQuestion?.foundation]);

  // Load questions from API (separate from animation start)
  useEffect(() => {
    async function loadQuestions() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch('/api/questions/standard', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            foundations: foundations.length > 0 ? foundations.map(f => f.toLowerCase()) : null,
            vibe: initialVibe,
            participantCount,
            count: QUESTIONS_PER_SESSION
          })
        });

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.error || 'Failed to load questions');
        }

        const { questions: questionsData } = await response.json();

        if (!questionsData || questionsData.length === 0) {
          throw new Error('No questions found');
        }

        setQuestions(questionsData);
        setLoading(false);
      } catch (err: any) {
        console.error('❌ Failed to load questions:', err);
        setError(err.message || 'Failed to load questions');
        setLoading(false);
      }
    }

    loadQuestions();
  }, [foundations, initialVibe, participantCount]);

  // Start animation only after BOTH questions loaded AND config is ready
  // This prevents jank from config values changing mid-animation
  // IMPORTANT: Using ref for animationStarted so setting it doesn't trigger cleanup
  useEffect(() => {
    console.log('[StandardSession] Effect check:', {
      questionsLoaded: questions.length > 0,
      isConfigReady,
      animationStarted: animationStartedRef.current,
      entryDuration
    });

    // Guard: only start animation once
    if (animationStartedRef.current) {
      console.log('[StandardSession] Animation already started, skipping');
      return;
    }

    if (questions.length > 0 && isConfigReady) {
      console.log('[StandardSession] Starting animation sequence...');
      // Set ref immediately - this does NOT trigger re-render or cleanup
      animationStartedRef.current = true;

      // Capture current entryDuration to avoid closure issues
      const currentEntryDuration = entryDuration;
      console.log('[StandardSession] Using entry duration:', currentEntryDuration);

      // Step 1: After entry animation completes, transition to 'showing' state
      const entryTimer = setTimeout(() => {
        console.log('[StandardSession] Entry complete, setting state to showing');
        setAnimationState('showing');
      }, currentEntryDuration * 1000);

      // Step 2: After entry + small delay, flip to reveal question
      const flipTimer = setTimeout(() => {
        console.log('[StandardSession] Flipping card to show question (rotation -> 0)');
        setCardRotation(0);
      }, (currentEntryDuration * 1000) + 400);

      return () => {
        console.log('[StandardSession] Cleanup running - clearing timers');
        clearTimeout(entryTimer);
        clearTimeout(flipTimer);
      };
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questions.length, isConfigReady]); // Ref doesn't need to be in deps

  // Debug: Log discard pile changes
  useEffect(() => {
    console.log('[StandardSession] Discard pile updated:', discardPile.length, 'cards');
  }, [discardPile.length]);

  // Handle card flip
  const handleFlip = useCallback(() => {
    if (!isTransitioning) {
      setCardRotation(prev => prev === 0 ? 180 : 0);
    }
  }, [isTransitioning]);

  // Handle moving to next card with animation
  const transitionToNextCard = useCallback(() => {
    if (isTransitioning || !currentQuestion) return;

    setIsTransitioning(true);

    // Pre-generate target offset for the dropping card
    const maxSkew = animConfig?.pile?.maxSkew ?? 2.5;
    const maxRotation = animConfig?.pile?.maxRotation ?? 2.0;
    const targetOffset = generateRandomOffset(maxSkew, maxRotation);

    // Store current card data for the dropping animation
    const exitingCard: CardData = {
      id: currentQuestion.id,
      question: getCurrentQuestionText(),
      foundation: getFoundationDisplay(),
      vibe: initialVibe
    };

    // Step 1: Flip to back if showing front
    if (cardRotation === 0) {
      setCardRotation(180);
    }

    // Step 2: After flip completes, start the drop animation
    setTimeout(() => {
      // Set up dropping card BEFORE hiding the active card
      setDroppingCard(exitingCard);
      setDroppingCardOffset(targetOffset);

      // Start exit animation (fades out the active UniversalFlipCard)
      setAnimationState('exiting');

      // Step 3: After drop animation completes
      setTimeout(() => {
        // Add to discard pile
        setDiscardPile(prev => [...prev, {
          id: `discard-${currentQuestion.id}-${Date.now()}`,
          foundation: exitingCard.foundation,
          vibe: exitingCard.vibe,
          offset: targetOffset
        }]);

        // Clear dropping card in next frame to ensure pile card renders first
        requestAnimationFrame(() => {
          setDroppingCard(null);
          setDroppingCardOffset(null);
        });

        // Step 4: Check if session complete
        if (currentIndex >= QUESTIONS_PER_SESSION - 1) {
          router.push('/dashboard');
          onComplete();
          return;
        }

        // Step 5: Brief pause, then new card enters
        setTimeout(() => {
          // Move to next card
          setCurrentIndex(prev => prev + 1);
          setAnimationState('entering');
          setCardRotation(180);

          // Step 6: After entry animation, flip to show question
          setTimeout(() => {
            setAnimationState('showing');
            setTimeout(() => {
              setCardRotation(0);
              setIsTransitioning(false);
            }, 300);
          }, entryDuration * 1000);
        }, 50); // Small delay ensures state is set before card mounts

      }, exitDuration * 1000);
    }, flipDuration * 1000);

  }, [isTransitioning, currentQuestion, cardRotation, currentIndex, initialVibe, router, onComplete, flipDuration, exitDuration, entryDuration, animConfig, getCurrentQuestionText, getFoundationDisplay]);

  const handleVote = async (voteType: VoteType) => {
    if (isVoting || isTransitioning) return;

    setIsVoting(true);
    setVotes(prev => ({ ...prev, [currentIndex]: voteType }));

    // TODO: Save vote to database
    // await saveQuestionVote(sessionId, currentQuestion.id, voteType);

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
      // Remove last card from discard pile
      setDiscardPile(prev => prev.slice(0, -1));
      setCurrentIndex(prev => prev - 1);
      setCardRotation(0);
      setAnimationState('showing');
    }
  };

  const handleExit = () => {
    if (confirm('Exit session? Progress will be saved.')) {
      router.push('/dashboard');
    }
  };

  // Wait for both questions AND config before showing session
  // Wait for both questions AND both config hooks before showing session
  if (loading || !isConfigReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#ffd9c0] via-white to-[#ff6f61]">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
          <Loader2 className="w-16 h-16 mx-auto mb-4 text-primary-500 animate-spin" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Loading Questions</h2>
          <p className="text-gray-600">Preparing your session...</p>
        </motion.div>
      </div>
    );
  }

  if (error || questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#ffd9c0] via-white to-[#ff6f61] p-4">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">
          <AlertCircle className="w-16 h-16 mx-auto mb-4 text-red-500" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Unable to Load Questions</h2>
          <p className="text-gray-600 mb-6">{error || 'No questions available'}</p>
          <button onClick={() => router.push('/dashboard')} className="w-full bg-primary-500 text-white py-3 rounded-xl font-semibold hover:bg-primary-600 transition-colors">
            Return to Dashboard
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#ffd9c0] via-white to-[#ff6f61] relative">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-md z-40 px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Users className="w-5 h-5 text-primary-500" />
            <div>
              <p className="text-sm font-semibold text-gray-900">{participantNames.join(', ')}</p>
              <p className="text-xs text-gray-500">Question {currentIndex + 1} of {QUESTIONS_PER_SESSION}</p>
            </div>
          </div>
          <button onClick={handleExit} className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <Skip className="w-5 h-5" />
          </button>
        </div>
        <div className="max-w-4xl mx-auto mt-2">
          <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
            <motion.div className="h-full bg-gradient-to-r from-primary-500 to-primary-600" initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.5 }} />
          </div>
        </div>
      </div>

      {/* Card Area with Discard Pile */}
      <div className="pt-24 pb-32 px-4">
        <div className="max-w-md mx-auto relative" style={{ aspectRatio: '5/7', maxHeight: '60vh' }}>
          {/* Discard Pile (behind active card) */}
          <DiscardPile
            discardPile={discardPile}
            droppingCard={droppingCard}
            droppingCardOffset={droppingCardOffset}
            maxVisible={animConfig?.pile?.maxVisible ?? 5}
            spacing={animConfig?.pile?.spacing ?? 3}
            yOffset={animConfig?.pile?.yOffset ?? 2}
            animationOverrides={cardAnimationOverrides ? { exit: cardAnimationOverrides.exit } : undefined}
          />

          {/* Active Card */}
          {currentQuestion && (
            <UniversalFlipCard
              question={getCurrentQuestionText()}
              foundation={getFoundationDisplay()}
              vibe={initialVibe}
              cardRotation={cardRotation}
              animationState={animationState}
              onFlip={handleFlip}
              animationOverrides={cardAnimationOverrides ?? undefined}
            />
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 pb-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <motion.button
              onClick={() => handleVote('love')}
              disabled={isVoting || isTransitioning}
              className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${currentVote === 'love' ? 'bg-primary-500 text-white' : 'bg-white border-2 border-gray-300 text-gray-700 hover:border-primary-500'} ${(isVoting || isTransitioning) ? 'opacity-50 cursor-not-allowed' : ''}`}
              whileHover={{ scale: isVoting || isTransitioning ? 1 : 1.05 }}
              whileTap={{ scale: isVoting || isTransitioning ? 1 : 0.95 }}
            >
              <Heart className={`w-5 h-5 ${currentVote === 'love' ? 'fill-white' : ''}`} />
              <span>Love</span>
            </motion.button>
            <motion.button
              onClick={() => handleVote('meh')}
              disabled={isVoting || isTransitioning}
              className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${currentVote === 'meh' ? 'bg-gray-500 text-white' : 'bg-white border-2 border-gray-300 text-gray-700 hover:border-gray-500'} ${(isVoting || isTransitioning) ? 'opacity-50 cursor-not-allowed' : ''}`}
              whileHover={{ scale: isVoting || isTransitioning ? 1 : 1.05 }}
              whileTap={{ scale: isVoting || isTransitioning ? 1 : 0.95 }}
            >
              <Meh className="w-5 h-5" />
              <span>Meh</span>
            </motion.button>
            <motion.button
              onClick={() => handleVote('skip')}
              disabled={isVoting || isTransitioning}
              className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${currentVote === 'skip' ? 'bg-red-500 text-white' : 'bg-white border-2 border-gray-300 text-gray-700 hover:border-red-500'} ${(isVoting || isTransitioning) ? 'opacity-50 cursor-not-allowed' : ''}`}
              whileHover={{ scale: isVoting || isTransitioning ? 1 : 1.05 }}
              whileTap={{ scale: isVoting || isTransitioning ? 1 : 0.95 }}
            >
              <Skip className="w-5 h-5" />
              <span>Pass</span>
            </motion.button>
          </div>
          <div className="flex items-center justify-between">
            <button
              onClick={handlePrevious}
              disabled={currentIndex === 0 || isTransitioning}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${(currentIndex === 0 || isTransitioning) ? 'text-gray-400 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100'}`}
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Previous</span>
            </button>
            <button
              onClick={handleNext}
              disabled={isTransitioning}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${isTransitioning ? 'text-gray-400 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100'}`}
            >
              <span>Next</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
