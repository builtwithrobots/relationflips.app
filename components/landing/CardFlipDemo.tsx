// File: components/landing/CardFlipDemo.tsx
// Created: 2026-01-25
// Version: 6.0.0
// Last Version: 5.0.0
// RelationFlips™ - Landing Page Card Flip Demo
// CHANGES v6.0.0: Use hardcoded questions for waitlist hero with new animation config
// Purpose: Interactive card flip demonstration for hero section

'use client';

import { useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import { UniversalFlipCard, DiscardPile } from '@/components/universal-flip-card';
import { useCardAnimation } from '@/components/universal-flip-card/hooks';
import type { CardData } from '@/components/universal-flip-card/hooks/useCardAnimation';
import { WAITLIST_DEMO_QUESTIONS } from '@/lib/data/waitlist-demo-questions';
import animationConfig from '@/lib/animation-configs/waitlist-hero.json';

interface CardFlipDemoProps {
  className?: string;
}

export function CardFlipDemo({ className = '' }: CardFlipDemoProps) {
  // Use hardcoded questions for the demo
  const questions: CardData[] = useMemo(() => {
    return WAITLIST_DEMO_QUESTIONS.map((q) => ({
      id: q.id,
      question: q.question,
      foundation: q.foundation,
      vibe: q.vibe
    }));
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

  return (
    <div className={`relative ${className}`}>
      {/* Card Container - Desktop size to match deck testing preview */}
      <div className="w-full flex justify-center">
        <div className="relative w-[380px] h-[532px]">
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

          <AnimatePresence mode="wait">
            {currentCard && (
              <UniversalFlipCard
                key={currentCard.id}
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
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Click hint */}
      <div className="text-center mt-4 text-sm text-gray-500">
        Click card to flip • Auto-plays with brand animations
      </div>
    </div>
  );
}
