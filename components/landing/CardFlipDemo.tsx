// File: components/landing/CardFlipDemo.tsx
// Created: 2026-01-25
// Version: 7.0.0
// Last Version: 6.0.0
// RelationFlips™ - Landing Page Card Flip Demo
// CHANGES v7.0.0: Remove animation API call, use hardcoded config only
// Purpose: Interactive card flip demonstration for hero section

'use client';

import { useMemo } from 'react';
import { UniversalFlipCard, DiscardPile } from '@/components/universal-flip-card';
import { useCardAnimation } from '@/components/universal-flip-card/hooks';
import { getShuffledSampleQuestions, DEFAULT_ANIMATION_CONFIG } from '@/lib/constants/sample-questions';
import type { CardData } from '@/components/universal-flip-card/hooks/useCardAnimation';

interface CardFlipDemoProps {
  className?: string;
}

export function CardFlipDemo({ className = '' }: CardFlipDemoProps) {
  // Use hardcoded sample questions (no database required)
  // Shuffle on mount for variety across page reloads
  //
  // SCALING NOTE: To switch to database questions in the future:
  // 1. Add useEffect to fetch from /api/questions/landing
  // 2. Replace useMemo with useState
  // 3. Add loading state while fetching
  // 4. Keep sample questions as fallback if API fails
  const questions = useMemo(() => {
    const samples = getShuffledSampleQuestions(12);
    // Transform to CardData format
    return samples.map((q): CardData => ({
      id: q.id,
      question: q.question,
      foundation: q.foundation,
      vibe: q.vibe
    }));
  }, []);

  // Use hardcoded animation config (no API dependency)
  // This ensures /waitlist works instantly without any backend calls
  const config = DEFAULT_ANIMATION_CONFIG;
  const animationOverrides = {
    flip: { duration: config.flip.duration },
    entry: { duration: config.entry.duration },
    exit: { duration: config.exit.duration },
    rest: config.rest,
    pile: {
      stagger: config.pile.stagger,
      randomness: {
        skewY: config.pile.maxSkew,
        rotation: config.pile.maxRotation
      }
    }
  };

  // Use the same hook as deck testing with brand default settings
  const {
    currentCard,
    discardPile,
    droppingCard,
    droppingCardOffset,
    cardRotation,
    animationState,
    handleFlip
  } = useCardAnimation({
    cards: questions,
    autoPlay: true,
    initialPileSize: 0,
    // Pass hardcoded randomness values
    pileRandomness: {
      maxSkew: config.pile.maxSkew,
      maxRotation: config.pile.maxRotation
    },
    // Pass hardcoded animation timing to hook
    animationConfig: {
      entry: {
        duration: config.entry.duration,
        settleDelay: 0.1 // Brief pause after settling before flip
      },
      exit: {
        duration: config.exit.duration,
        delayBeforeNext: 0.15 // Brief pause for pile to settle
      },
      flip: {
        duration: config.flip.duration
      },
      rest: config.rest
    }
  });

  return (
    <div className={`relative ${className}`}>
      {/* Card Container - Desktop size to match deck testing preview */}
      <div className="w-full flex justify-center">
        <div className="relative w-[380px] h-[532px]">
          {currentCard && (
            <>
              <UniversalFlipCard
                question={currentCard.question}
                foundation={currentCard.foundation}
                vibe={currentCard.vibe}
                isMobile={false}
                cardRotation={cardRotation}
                animationState={animationState}
                onFlip={handleFlip}
                // Pass hardcoded animation settings
                animationOverrides={animationOverrides}
              />
              <DiscardPile
                discardPile={discardPile}
                droppingCard={droppingCard}
                droppingCardOffset={droppingCardOffset}
                isMobile={false}
                // Use hardcoded pile settings
                maxVisible={config.pile.maxVisible}
                spacing={config.pile.spacing}
                yOffset={config.pile.yOffset}
                animationOverrides={animationOverrides}
              />
            </>
          )}
        </div>
      </div>

      {/* Click hint */}
      <div className="text-center mt-4 text-sm text-gray-500">
        Click card to flip • Auto-plays with brand animations
      </div>
    </div>
  );
}
