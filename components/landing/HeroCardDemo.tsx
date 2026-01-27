// File: components/landing/HeroCardDemo.tsx
// Created: 2026-01-27
// Version: 1.0.3
// Last Version: 1.0.2
// RelationFlips™ - Hero Section Card Demo
// CHANGE: Reduced card size to 360×504px (maintains 3:4.2 ratio), added z-10 to prevent header overlap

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
    <div className={`flex flex-col items-center gap-6 ${className}`}>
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
      <div className="flex flex-col items-center gap-4 w-full max-w-md">
        {/* Play/Pause Button */}
        <button
          onClick={() => setIsAutoPlaying(!isAutoPlaying)}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-coral-600 border-2 border-coral-500 rounded-xl hover:bg-coral-50 transition-all duration-200 shadow-md hover:shadow-lg font-medium min-w-[140px]"
          aria-label={isAutoPlaying ? 'Pause card demo' : 'Play card demo'}
        >
          {isAutoPlaying ? (
            <>
              <Pause className="w-5 h-5" />
              Pause
            </>
          ) : (
            <>
              <Play className="w-5 h-5" />
              Play
            </>
          )}
        </button>

        {/* Vibe Selector */}
        <div className="flex flex-col items-center gap-2 w-full">
          <p className="text-sm font-medium text-gray-700">Filter by Vibe</p>
          <div className="grid grid-cols-3 gap-2 w-full">
            <button
              onClick={() => setCurrentVibe('chill')}
              className={`flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                currentVibe === 'chill'
                  ? 'bg-blue-500 text-white shadow-lg ring-2 ring-blue-300'
                  : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50'
              }`}
              aria-label="Show chill vibe questions"
              aria-pressed={currentVibe === 'chill'}
            >
              <Snowflake className="w-4 h-4" />
              Chill
            </button>

            <button
              onClick={() => setCurrentVibe('bold')}
              className={`flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                currentVibe === 'bold'
                  ? 'bg-yellow-500 text-white shadow-lg ring-2 ring-yellow-300'
                  : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-yellow-300 hover:bg-yellow-50'
              }`}
              aria-label="Show bold vibe questions"
              aria-pressed={currentVibe === 'bold'}
            >
              <Zap className="w-4 h-4" />
              Bold
            </button>

            <button
              onClick={() => setCurrentVibe('wild')}
              className={`flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                currentVibe === 'wild'
                  ? 'bg-red-500 text-white shadow-lg ring-2 ring-red-300'
                  : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-red-300 hover:bg-red-50'
              }`}
              aria-label="Show wild vibe questions"
              aria-pressed={currentVibe === 'wild'}
            >
              <Flame className="w-4 h-4" />
              Wild
            </button>
          </div>
        </div>

        {/* Hint Text */}
        <p className="text-xs text-gray-500 text-center px-4">
          Click the card to flip • {currentVibe === 'chill' ? '12' : currentVibe === 'bold' ? '12' : '12'} questions in {currentVibe} vibe
        </p>
      </div>
    </div>
  );
}
