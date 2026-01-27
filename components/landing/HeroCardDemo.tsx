// File: components/landing/HeroCardDemo.tsx
// Created: 2026-01-27
// Version: 1.0.15
// Last Version: 1.0.14
// RelationFlips™ - Hero Section Card Demo
// CHANGE: Updated CSS selector to properly target foundation/vibe container positioning

'use client';

import { useState, useEffect, useMemo } from 'react';
import { Play, Pause, Snowflake, Zap, Flame } from 'lucide-react';
import { UniversalFlipCard, DiscardPile } from '@/components/universal-flip-card';
import { useCardAnimation } from '@/components/universal-flip-card/hooks';
import type { VibeLevel } from '@/components/universal-flip-card/types';
import { HERO_QUESTIONS, shuffleQuestions } from '@/data/hero-questions';

export interface HeroCardDemoProps {
  className?: string;
}

// Scoped CSS for hero card text sizing and positioning
const HERO_CARD_STYLES = `
  .hero-card-compact .uppercase.tracking-wide,
  .hero-card-compact .uppercase.tracking-normal {
    font-size: 14px !important;
    letter-spacing: normal !important;
  }
  
  .hero-card-compact .flex.items-center.justify-between:first-of-type {
    margin-top: -8px !important;
  }
`;

export function HeroCardDemo({ className = '' }: HeroCardDemoProps) {
  // State
  const [currentVibe, setCurrentVibe] = useState<VibeLevel>('chill');
  const [isMobile, setIsMobile] = useState(false);

  // Shuffle questions once on mount
  const shuffledQuestions = useMemo(() => shuffleQuestions(HERO_QUESTIONS), []);

  // Detect mobile/desktop
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Card animation hook
  const {
    currentCard,
    discardPile,
    droppingCard,
    droppingCardOffset,
    cardRotation,
    animationState,
    isAutoPlaying,
    setIsAutoPlaying,
    handleFlip
  } = useCardAnimation({
    cards: shuffledQuestions,
    currentVibe,
    autoPlay: true,
    initialPileSize: 0,
    pileRandomness: {
      maxSkew: 0.5,
      maxRotation: 1.0
    }
  });

  return (
    <>
      {/* Global style for hero cards - reduce foundation/vibe text size */}
      <style dangerouslySetInnerHTML={{ __html: HERO_CARD_STYLES }} />
      
      <div className={`flex flex-col items-center gap-10 ${className}`}>
        {/* Card Container - Fixed aspect ratio with proper z-index */}
        <div className="relative w-[320px] h-[448px] sm:w-[360px] sm:h-[504px] lg:w-[360px] lg:h-[504px] z-10">
          {currentCard && (
            <>
              <UniversalFlipCard
                question={currentCard.question}
                foundation={currentCard.foundation}
                vibe={currentCard.vibe}
                isMobile={isMobile}
                cardRotation={cardRotation}
                animationState={animationState}
                onFlip={handleFlip}
                className="hero-card-compact"
              />
              <DiscardPile
                discardPile={discardPile}
                droppingCard={droppingCard}
                droppingCardOffset={droppingCardOffset}
                isMobile={isMobile}
                maxVisible={5}
                spacing={3}
                yOffset={2}
              />
            </>
          )}
        </div>

        {/* Controls */}
        <div className="flex flex-col items-center gap-2 w-full max-w-md">
          {/* VibeCheck™ Selector with Play/Pause */}
          <div className="flex flex-col items-center gap-2 w-full">
            <p className="text-sm font-semibold text-gray-800">Introducing VibeCheck™ - Now You Control the Vibe!</p>
            <div className="flex gap-2 w-full">
              {/* Play/Pause - Compact */}
              <button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className="flex items-center justify-center w-16 py-4 rounded-xl bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-600 hover:to-coral-700 text-white shadow-lg hover:shadow-xl transition-all"
                aria-label={isAutoPlaying ? 'Pause card demo' : 'Play card demo'}
              >
                {isAutoPlaying ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
              </button>

              {/* Vibe Buttons */}
              <div className="flex-1 grid grid-cols-3 gap-2">
                <button
                  onClick={() => setCurrentVibe('chill')}
                  className={`flex items-center justify-center gap-2 px-4 py-4 rounded-lg text-base font-semibold transition-all ${
                    currentVibe === 'chill'
                      ? 'bg-blue-500 text-white shadow-lg ring-2 ring-blue-300'
                      : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                  }`}
                  aria-label="Show chill vibe questions"
                  aria-pressed={currentVibe === 'chill'}
                >
                  <Snowflake className="w-5 h-5" />
                  Chill
                </button>

                <button
                  onClick={() => setCurrentVibe('bold')}
                  className={`flex items-center justify-center gap-2 px-4 py-4 rounded-lg text-base font-semibold transition-all ${
                    currentVibe === 'bold'
                      ? 'bg-yellow-500 text-white shadow-lg ring-2 ring-yellow-300'
                      : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-yellow-300 hover:bg-yellow-50'
                  }`}
                  aria-label="Show bold vibe questions"
                  aria-pressed={currentVibe === 'bold'}
                >
                  <Zap className="w-5 h-5" />
                  Bold
                </button>

                <button
                  onClick={() => setCurrentVibe('wild')}
                  className={`flex items-center justify-center gap-2 px-4 py-4 rounded-lg text-base font-semibold transition-all ${
                    currentVibe === 'wild'
                      ? 'bg-red-500 text-white shadow-lg ring-2 ring-red-300'
                      : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-red-300 hover:bg-red-50'
                  }`}
                  aria-label="Show wild vibe questions"
                  aria-pressed={currentVibe === 'wild'}
                >
                  <Flame className="w-5 h-5" />
                  Wild
                </button>
              </div>
            </div>
          </div>

          {/* Hint Text */}
          <p className="text-xs text-gray-500 text-center px-4">
            Click the card to flip • 12 questions in {currentVibe} vibe
          </p>
        </div>
      </div>
    </>
  );
}
