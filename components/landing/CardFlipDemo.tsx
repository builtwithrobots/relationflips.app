// File: components/landing/CardFlipDemo.tsx
// Created: 2026-01-25
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Landing Page Card Flip Demo
// CHANGES v2.0.0: Updated to use UniversalFlipCard with brand default settings from deck testing
// Purpose: Interactive card flip demonstration for hero section

'use client';

import { UniversalFlipCard, DiscardPile } from '@/components/universal-flip-card';
import { useCardAnimation } from '@/components/universal-flip-card/hooks';
import type { VibeLevel } from '@/components/universal-flip-card/types';

interface CardFlipDemoProps {
  className?: string;
}

// Demo cards for landing page (same foundations as deck testing)
const DEMO_CARDS = [
  // Chill vibe
  { id: '1', question: "What moment in our relationship are you most grateful for?", foundation: "Communication", vibe: 'chill' as VibeLevel },
  { id: '2', question: "What's your favorite memory of us laughing together?", foundation: "Intimacy", vibe: 'chill' as VibeLevel },
  { id: '3', question: "When do you feel most connected to me?", foundation: "Trust", vibe: 'chill' as VibeLevel },

  // Bold vibe
  { id: '4', question: "What does feeling safe together mean to you?", foundation: "Safety", vibe: 'bold' as VibeLevel },
  { id: '5', question: "How can we make date nights more intentional?", foundation: "Honesty", vibe: 'bold' as VibeLevel },
  { id: '6', question: "What boundary do you need me to respect more?", foundation: "Boundaries", vibe: 'bold' as VibeLevel },

  // Wild vibe
  { id: '7', question: "What adventure should we take together?", foundation: "Playfulness", vibe: 'wild' as VibeLevel },
  { id: '8', question: "What's the silliest thing we've ever done?", foundation: "Humor", vibe: 'wild' as VibeLevel },
  { id: '9', question: "Where do you see us in 5 years?", foundation: "Vision", vibe: 'wild' as VibeLevel },
];

export function CardFlipDemo({ className = '' }: CardFlipDemoProps) {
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
    cards: DEMO_CARDS,
    currentVibe: 'chill', // Start with chill vibe
    autoPlay: true,
    initialPileSize: 0 // Brand default from deck testing
  });

  // Brand default discard pile settings from deck testing
  const maxVisible = 20;
  const cardSpacing = 3;
  const pileYOffset = 20;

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
                // No animationOverrides - uses brand defaults
              />
              <DiscardPile
                discardPile={discardPile}
                droppingCard={droppingCard}
                droppingCardOffset={droppingCardOffset}
                isMobile={false}
                maxVisible={maxVisible}
                spacing={cardSpacing}
                yOffset={pileYOffset}
                // No animationOverrides - uses brand defaults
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
