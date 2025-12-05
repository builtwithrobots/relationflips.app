// File: components/universal-flip-card/hooks/useCardAnimation.ts
// Created: 2024-12-05
// Version: 1.0.0
// Last Version: N/A (Initial Release)
// RelationFlips™ - Card Animation Hook
// PURPOSE: Manages card animation state machine

import { useState, useEffect, useCallback } from 'react';
import type { VibeLevel, CardAnimationState, DiscardCard } from '../types';
import { ANIMATION_CONFIG } from '../config/animations';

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
  initialUsedCards?: DiscardCard[];
}

export function useCardAnimation({
  cards,
  currentVibe,
  autoPlay = false,
  initialUsedCards = []
}: UseCardAnimationProps) {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(autoPlay);
  const [discardPile, setDiscardPile] = useState<DiscardCard[]>(initialUsedCards);
  const [cardRotation, setCardRotation] = useState<number>(180);
  const [animationState, setAnimationState] = useState<CardAnimationState>('entering');

  // Filter cards by vibe if specified
  const filteredCards = currentVibe 
    ? cards.filter(card => card.vibe === currentVibe)
    : cards;
  
  const currentCard = filteredCards[currentCardIndex % filteredCards.length];

  // Initial entry sequence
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

  // Auto-cycle logic
  useEffect(() => {
    if (!isAutoPlaying || animationState !== 'showing' || !currentCard) return;

    const timer = setTimeout(() => {
      handleNextCard();
    }, ANIMATION_CONFIG.rest);

    return () => clearTimeout(timer);
  }, [isAutoPlaying, animationState, currentCardIndex, currentCard]);

  // Generate random offset for pile
  const generateRandomOffset = () => ({
    x: Math.random() * 12 - 6,      // ±6px
    y: Math.random() * 8 - 4,       // ±4px
    rotation: Math.random() * 8 - 4 // ±4deg
  });

  const handleNextCard = useCallback(() => {
    if (!currentCard) return;

    const exitingCard = currentCard;
    
    // Flip to back
    setCardRotation(180);
    
    setTimeout(() => {
      // Start drop
      setAnimationState('exiting');
      
      setTimeout(() => {
        // Add to pile
        setDiscardPile(prev => [...prev, { 
          id: `discard-${Date.now()}`,
          foundation: exitingCard.foundation,
          vibe: exitingCard.vibe,
          offset: generateRandomOffset()
        }]);
        
        // Brief pause for pile to settle
        setTimeout(() => {
          setCardRotation(180);
          setCurrentCardIndex(prev => prev + 1);
          setAnimationState('entering');
          
          setTimeout(() => {
            setAnimationState('showing');
            setTimeout(() => {
              setCardRotation(0);
            }, ANIMATION_CONFIG.entry.settleDelay * 1000);
          }, ANIMATION_CONFIG.entry.duration * 1000);
          
        }, ANIMATION_CONFIG.exit.delayBeforeNext * 1000);
        
      }, ANIMATION_CONFIG.exit.duration * 1000);
    }, ANIMATION_CONFIG.flip.duration * 1000);
  }, [currentCard]);

  const handlePrevCard = useCallback(() => {
    if (currentCardIndex === 0) return;
    
    setCardRotation(180);
    
    setTimeout(() => {
      setCurrentCardIndex(prev => prev - 1);
      setTimeout(() => {
        setCardRotation(0);
      }, ANIMATION_CONFIG.flip.duration * 1000);
    }, ANIMATION_CONFIG.flip.duration * 1000);
  }, [currentCardIndex]);

  const handleFlip = useCallback(() => {
    setCardRotation(prev => prev === 0 ? 180 : 0);
  }, []);

  const handleVibeChange = useCallback((newVibe: VibeLevel) => {
    if (!currentCard) return;
    
    const exitingCard = currentCard;
    
    setIsAutoPlaying(false);
    setCardRotation(180);
    
    setTimeout(() => {
      setAnimationState('exiting');
      
      setTimeout(() => {
        setDiscardPile(prev => [...prev, { 
          id: `discard-${Date.now()}`,
          foundation: exitingCard.foundation,
          vibe: exitingCard.vibe,
          offset: generateRandomOffset()
        }]);
        
        setTimeout(() => {
          setCardRotation(180);
          setCurrentCardIndex(0);
          setAnimationState('entering');
          
          setTimeout(() => {
            setAnimationState('showing');
            setTimeout(() => {
              setCardRotation(0);
              setIsAutoPlaying(true);
            }, ANIMATION_CONFIG.entry.settleDelay * 1000);
          }, ANIMATION_CONFIG.entry.duration * 1000);
          
        }, ANIMATION_CONFIG.exit.delayBeforeNext * 1000);
        
      }, ANIMATION_CONFIG.exit.duration * 1000);
    }, ANIMATION_CONFIG.flip.duration * 1000);
  }, [currentCard]);

  return {
    currentCard,
    currentCardIndex,
    isAutoPlaying,
    discardPile,
    cardRotation,
    animationState,
    setIsAutoPlaying,
    handleNextCard,
    handlePrevCard,
    handleFlip,
    handleVibeChange
  };
}
