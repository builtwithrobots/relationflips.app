// File: components/landing/CardFlipDemo.tsx
// Created: 2026-01-25
// Version: 5.0.0
// Last Version: 4.0.0
// RelationFlips™ - Landing Page Card Flip Demo
// CHANGES v5.0.0: Fetch real questions from database spanning all 12 foundations
// Purpose: Interactive card flip demonstration for hero section

'use client';

import { useState, useEffect } from 'react';
import { UniversalFlipCard, DiscardPile } from '@/components/universal-flip-card';
import { useCardAnimation } from '@/components/universal-flip-card/hooks';
import type { VibeLevel } from '@/components/universal-flip-card/types';
import type { CardData } from '@/components/universal-flip-card/hooks/useCardAnimation';
import animationConfig from '@/lib/animation-configs/card-flip-demo.json';

interface CardFlipDemoProps {
  className?: string;
}

export function CardFlipDemo({ className = '' }: CardFlipDemoProps) {
  // Fetch questions from database
  const [questions, setQuestions] = useState<CardData[]>([]);
  const [questionsLoading, setQuestionsLoading] = useState(true);
  const [questionsError, setQuestionsError] = useState<string | null>(null);

  // Fetch questions on mount
  useEffect(() => {
    async function fetchQuestions() {
      try {
        setQuestionsLoading(true);
        setQuestionsError(null);

        const response = await fetch('/api/questions/landing');

        if (!response.ok) {
          throw new Error('Failed to fetch questions');
        }

        const data = await response.json();

        // Transform API response to CardData format
        const cards: CardData[] = data.questions.map((q: any) => ({
          id: q.id,
          question: q.question,
          foundation: q.foundation,
          vibe: q.vibe as VibeLevel
        }));

        setQuestions(cards);
      } catch (error) {
        console.error('Error fetching landing questions:', error);
        setQuestionsError('Failed to load questions');
      } finally {
        setQuestionsLoading(false);
      }
    }

    fetchQuestions();
  }, []);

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
    // Pass brand default randomness from JSON config
    pileRandomness: {
      maxSkew: animationConfig.animation.pile.randomness.maxSkew,
      maxRotation: animationConfig.animation.pile.randomness.maxRotation
    },
    // Pass brand default timing from JSON config to hook
    animationConfig: {
      entry: {
        duration: animationConfig.animation.entry.duration,
        settleDelay: animationConfig.animation.entry.settleDelay
      },
      exit: {
        duration: animationConfig.animation.exit.duration,
        delayBeforeNext: animationConfig.animation.exit.delayBeforeNext
      },
      flip: {
        duration: animationConfig.animation.flip.duration
      },
      rest: animationConfig.animation.rest
    }
  });

  // Show loading state while questions load
  if (questionsLoading || questions.length === 0) {
    return (
      <div className={`relative ${className}`}>
        <div className="w-full flex justify-center">
          <div className="relative w-[380px] h-[532px] flex items-center justify-center">
            <div className="text-gray-400">Loading...</div>
          </div>
        </div>
      </div>
    );
  }

  // Show error state if questions failed to load
  if (questionsError) {
    return (
      <div className={`relative ${className}`}>
        <div className="w-full flex justify-center">
          <div className="relative w-[380px] h-[532px] flex items-center justify-center">
            <div className="text-red-500 text-center">
              <p>Failed to load questions</p>
              <p className="text-sm text-gray-500 mt-2">Please refresh the page</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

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
                // Pass brand default settings from JSON config
                animationOverrides={{
                  flip: { duration: animationConfig.animation.flip.duration },
                  entry: { duration: animationConfig.animation.entry.duration },
                  exit: { duration: animationConfig.animation.exit.duration },
                  rest: animationConfig.animation.rest,
                  pile: { stagger: animationConfig.animation.pile.stagger }
                }}
              />
              <DiscardPile
                discardPile={discardPile}
                droppingCard={droppingCard}
                droppingCardOffset={droppingCardOffset}
                isMobile={false}
                // Use brand default pile settings from JSON config
                maxVisible={animationConfig.animation.pile.maxVisible}
                spacing={animationConfig.animation.pile.spacing}
                yOffset={animationConfig.animation.pile.yOffset}
                animationOverrides={{
                  exit: { duration: animationConfig.animation.exit.duration }
                }}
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
