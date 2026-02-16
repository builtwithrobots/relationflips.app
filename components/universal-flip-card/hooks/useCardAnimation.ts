// File: components/universal-flip-card/hooks/useCardAnimation.ts
// Created: 2024-12-05
// Version: 2.4.0
// Last Version: 2.3.0
// RelationFlips™ - Card Animation Hook
// CHANGE v2.4.0: Added reset() function to clear discard pile and restart animation from scratch
// CHANGE v2.3.0: Added animationConfig parameter to support centralized brand default settings

import { useState, useEffect, useCallback } from 'react';
import type { VibeLevel, CardAnimationState, DiscardCard } from '../types';
import { ANIMATION_CONFIG } from '../config/animations';

const FOUNDATIONS = [
  'Trust', 'Communication', 'Intimacy', 'Safety', 'Boundaries',
  'Respect', 'Playfulness', 'Vision', 'Honesty', 'Humor',
  'Emotional Intelligence', 'Integrity'
];

export interface CardData {
  id: string;
  question: string;
  foundation: string;
  vibe: VibeLevel;
  participantNames?: string[];  // Names of participants for card back personalization
}

// Offset data for pile card positioning
export interface CardOffset {
  x: number;
  y: number;
  rotation: number;
  skewY: number;
}

export interface PileRandomnessConfig {
  maxSkew?: number;      // Max skewY in degrees (default: 2.5)
  maxRotation?: number;  // Max rotation in degrees (default: 2)
}

export interface AnimationConfigOverride {
  entry?: {
    duration: number;
    settleDelay?: number;
  };
  exit?: {
    duration: number;
    delayBeforeNext?: number;
  };
  flip?: {
    duration: number;
  };
  rest?: number;
}

export interface UseCardAnimationProps {
  cards: CardData[];
  currentVibe?: VibeLevel;
  autoPlay?: boolean;
  initialPileSize?: number;
  pileRandomness?: PileRandomnessConfig;
  animationConfig?: AnimationConfigOverride;
}

// Helper to generate random skewY for pile cards
function generateSkewY(maxSkew: number = ANIMATION_CONFIG.pile.randomness.skewY): number {
  return (Math.random() - 0.5) * (maxSkew * 2);
}

// Helper to generate random offset for "thrown card" look
function generateRandomOffset(config?: PileRandomnessConfig): CardOffset {
  const maxSkew = config?.maxSkew ?? ANIMATION_CONFIG.pile.randomness.skewY;
  const maxRotation = config?.maxRotation ?? 2;
  return {
    x: 0,
    y: 0,
    rotation: (Math.random() - 0.5) * (maxRotation * 2),
    skewY: generateSkewY(maxSkew)
  };
}

export function useCardAnimation({
  cards,
  currentVibe,
  autoPlay = false,
  initialPileSize = 0,
  pileRandomness,
  animationConfig
}: UseCardAnimationProps) {
  // Use provided config or fall back to hardcoded defaults
  const config = {
    entry: {
      duration: animationConfig?.entry?.duration ?? ANIMATION_CONFIG.entry.duration,
      settleDelay: animationConfig?.entry?.settleDelay ?? ANIMATION_CONFIG.entry.settleDelay
    },
    exit: {
      duration: animationConfig?.exit?.duration ?? ANIMATION_CONFIG.exit.duration,
      delayBeforeNext: animationConfig?.exit?.delayBeforeNext ?? ANIMATION_CONFIG.exit.delayBeforeNext
    },
    flip: {
      duration: animationConfig?.flip?.duration ?? ANIMATION_CONFIG.flip.duration
    },
    rest: animationConfig?.rest ?? ANIMATION_CONFIG.rest
  };

  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(autoPlay);
  const [discardPile, setDiscardPile] = useState<DiscardCard[]>([]);
  const [cardRotation, setCardRotation] = useState<number>(180);
  const [animationState, setAnimationState] = useState<CardAnimationState>('entering');

  // Use state for droppingCard to ensure proper re-renders and atomic updates
  const [droppingCard, setDroppingCard] = useState<CardData | null>(null);
  const [droppingCardOffset, setDroppingCardOffset] = useState<CardOffset | null>(null);

  const filteredCards = currentVibe 
    ? cards.filter(card => card.vibe === currentVibe)
    : cards;
  
  const currentCard = filteredCards[currentCardIndex % filteredCards.length];

  // Generate initial pile with 12 foundations
  // Note: Only runs when initialPileSize changes, not on pileRandomness changes
  // to avoid clearing the pile when sliders are adjusted
  useEffect(() => {
    if (initialPileSize === 0) {
      // Only clear if this is the initial mount
      return;
    }

    const vibes: VibeLevel[] = ['chill', 'bold', 'wild'];
    const initialCards: DiscardCard[] = [];

    for (let i = 0; i < Math.min(initialPileSize, 12); i++) {
      const offset = generateRandomOffset(pileRandomness);
      initialCards.push({
        id: `init-${i}`,
        foundation: FOUNDATIONS[i],
        vibe: vibes[i % 3],
        offset
      });
    }

    setDiscardPile(initialCards);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPileSize]);

  // Initial entry
  useEffect(() => {
    if (cards.length === 0) return;

    setCardRotation(180);
    setAnimationState('entering');

    setTimeout(() => {
      setAnimationState('showing');
      setTimeout(() => {
        setCardRotation(0);
      }, config.entry.settleDelay * 1000);
    }, config.entry.duration * 1000);
  }, [cards.length, config.entry.duration, config.entry.settleDelay]);

  const handleNextCard = useCallback(() => {
    if (!currentCard) return;

    const exitingCard = currentCard;

    // Pre-generate the target offset - this will be animated TO during drop
    const targetOffset = generateRandomOffset(pileRandomness);

    // Step 1: Flip to back
    setCardRotation(180);

    setTimeout(() => {
      // Step 2: Set dropping card with its target offset and start drop
      setDroppingCard(exitingCard);
      setDroppingCardOffset(targetOffset);
      setAnimationState('exiting');

      // Step 3: After drop animation completes, add to pile and clear dropping card atomically
      setTimeout(() => {
        // Use a single batch update to ensure atomic transition
        // Add to pile first, then clear dropping card in next frame
        setDiscardPile(prev => [...prev, {
          id: `discard-${Date.now()}`,
          foundation: exitingCard.foundation,
          vibe: exitingCard.vibe,
          offset: targetOffset
        }]);

        // Clear dropping card in next frame to ensure pile card is rendered first
        requestAnimationFrame(() => {
          setDroppingCard(null);
          setDroppingCardOffset(null);
        });

        // Step 4: Brief pause, then new card enters
        setTimeout(() => {
          // Advance to next card AND reset animation state atomically
          // This prevents old card from re-animating during state transition
          setCurrentCardIndex(prev => prev + 1);
          setAnimationState('entering');
          setCardRotation(180);

          // After entry animation completes, flip to show question
          setTimeout(() => {
            setAnimationState('showing');
            setTimeout(() => {
              setCardRotation(0);
            }, config.entry.settleDelay * 1000);
          }, config.entry.duration * 1000);
        }, config.exit.delayBeforeNext * 1000);

      }, config.exit.duration * 1000);
    }, config.flip.duration * 1000);
  }, [currentCard, pileRandomness, config]);

  // Auto-play
  useEffect(() => {
    if (!isAutoPlaying || animationState !== 'showing' || !currentCard) return;

    const timer = setTimeout(() => {
      handleNextCard();
    }, config.rest);

    return () => clearTimeout(timer);
  }, [isAutoPlaying, animationState, currentCardIndex, currentCard, config.rest, handleNextCard]);

  const handleFlip = useCallback(() => {
    setCardRotation(prev => prev === 0 ? 180 : 0);
  }, []);

  // Reset all state and restart entry animation from scratch
  const reset = useCallback(() => {
    setCurrentCardIndex(0);
    setDiscardPile([]);
    setDroppingCard(null);
    setDroppingCardOffset(null);
    setCardRotation(180);
    setAnimationState('entering');
    setIsAutoPlaying(true);

    // Trigger entry animation sequence
    setTimeout(() => {
      setAnimationState('showing');
      setTimeout(() => {
        setCardRotation(0);
      }, config.entry.settleDelay * 1000);
    }, config.entry.duration * 1000);
  }, [config.entry.duration, config.entry.settleDelay]);

  return {
    currentCard,
    currentCardIndex,
    isAutoPlaying,
    discardPile,
    cardRotation,
    animationState,
    droppingCard,
    droppingCardOffset,
    setIsAutoPlaying,
    handleNextCard,
    handleFlip,
    reset
  };
}
