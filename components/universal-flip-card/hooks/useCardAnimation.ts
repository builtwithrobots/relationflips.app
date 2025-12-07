// File: components/universal-flip-card/hooks/useCardAnimation.ts
// Created: 2024-12-05
// Version: 2.0.5
// Last Version: 2.0.2
// RelationFlips™ - Card Animation Hook
// CHANGE: Fixed entry timing - ensure 'entering' state is set before new card mounts

import { useState, useEffect, useCallback, useRef } from 'react';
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
}

export interface UseCardAnimationProps {
  cards: CardData[];
  currentVibe?: VibeLevel;
  autoPlay?: boolean;
  initialPileSize?: number;
}

// Helper to generate random skewY within configured range
function generateSkewY(): number {
  const maxSkew = ANIMATION_CONFIG.pile.randomness.skewY;
  return (Math.random() - 0.5) * (maxSkew * 2); // -2.5 to +2.5
}

export function useCardAnimation({
  cards,
  currentVibe,
  autoPlay = false,
  initialPileSize = 0
}: UseCardAnimationProps) {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(autoPlay);
  const [discardPile, setDiscardPile] = useState<DiscardCard[]>([]);
  const [cardRotation, setCardRotation] = useState<number>(180);
  const [animationState, setAnimationState] = useState<CardAnimationState>('entering');
  
  const droppingCardRef = useRef<CardData | null>(null);

  const filteredCards = currentVibe 
    ? cards.filter(card => card.vibe === currentVibe)
    : cards;
  
  const currentCard = filteredCards[currentCardIndex % filteredCards.length];

  // Generate initial pile with 12 foundations
  useEffect(() => {
    if (initialPileSize === 0) {
      setDiscardPile([]);
      return;
    }

    const vibes: VibeLevel[] = ['chill', 'bold', 'wild'];
    const initialCards: DiscardCard[] = [];

    for (let i = 0; i < Math.min(initialPileSize, 12); i++) {
      initialCards.push({
        id: `init-${i}`,
        foundation: FOUNDATIONS[i],
        vibe: vibes[i % 3],
        offset: { 
          x: 0, 
          y: 0, 
          rotation: 0,
          skewY: generateSkewY() // Random skew for each initial card
        }
      });
    }

    setDiscardPile(initialCards);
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
      }, ANIMATION_CONFIG.entry.settleDelay * 1000);
    }, ANIMATION_CONFIG.entry.duration * 1000);
  }, [cards.length]);

  // Auto-play
  useEffect(() => {
    if (!isAutoPlaying || animationState !== 'showing' || !currentCard) return;

    const timer = setTimeout(() => {
      handleNextCard();
    }, ANIMATION_CONFIG.rest);

    return () => clearTimeout(timer);
  }, [isAutoPlaying, animationState, currentCardIndex, currentCard]);

  const handleNextCard = useCallback(() => {
    if (!currentCard) return;

    const exitingCard = currentCard;
    
    // Step 1: Flip to back
    setCardRotation(180);
    
    setTimeout(() => {
      // Step 2: Set dropping card and start drop
      droppingCardRef.current = exitingCard;
      setAnimationState('exiting');
      
      // Step 3: After drop animation completes
      setTimeout(() => {
        // Add to pile
        setDiscardPile(prev => [...prev, { 
          id: `discard-${Date.now()}`,
          foundation: exitingCard.foundation,
          vibe: exitingCard.vibe,
          offset: { 
            x: 0, 
            y: 0, 
            rotation: 0,
            skewY: generateSkewY()
          }
        }]);
        
        // Clear dropping card
        droppingCardRef.current = null;
        
        // Step 4: Brief pause, then new card enters
        setTimeout(() => {
          // Reset to entering state FIRST
          setAnimationState('entering');
          setCardRotation(180);
          
          // Then advance to next card (this triggers new card mount)
          setTimeout(() => {
            setCurrentCardIndex(prev => prev + 1);
            
            // After entry animation completes, flip to show question
            setTimeout(() => {
              setAnimationState('showing');
              setTimeout(() => {
                setCardRotation(0);
              }, ANIMATION_CONFIG.entry.settleDelay * 1000);
            }, ANIMATION_CONFIG.entry.duration * 1000);
          }, 50); // Small delay ensures state is set before card mounts
          
        }, ANIMATION_CONFIG.exit.delayBeforeNext * 1000);
        
      }, ANIMATION_CONFIG.exit.duration * 1000);
    }, ANIMATION_CONFIG.flip.duration * 1000);
  }, [currentCard]);

  const handleFlip = useCallback(() => {
    setCardRotation(prev => prev === 0 ? 180 : 0);
  }, []);

  return {
    currentCard,
    currentCardIndex,
    isAutoPlaying,
    discardPile,
    cardRotation,
    animationState,
    droppingCard: droppingCardRef.current,
    setIsAutoPlaying,
    handleNextCard,
    handleFlip
  };
}
