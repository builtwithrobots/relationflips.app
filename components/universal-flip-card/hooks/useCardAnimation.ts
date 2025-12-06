// File: components/universal-flip-card/hooks/useCardAnimation.ts
// Created: 2024-12-05
// Version: 1.0.1
// Last Version: 1.0.0
// RelationFlips™ - Card Animation Hook
// FIX: Add card to discardPile AFTER drop animation completes

import { useState, useEffect, useCallback, useRef } from 'react';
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
  initialPileSize?: number;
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

  // Filter cards by vibe if specified
  const filteredCards = currentVibe 
    ? cards.filter(card => card.vibe === currentVibe)
    : cards;
  
  const currentCard = filteredCards[currentCardIndex % filteredCards.length];

  // Generate initial pile
  useEffect(() => {
    if (initialPileSize === 0) {
      setDiscardPile([]);
      return;
    }

    const initialCards: DiscardCard[] = [];
    const foundations = ['Trust', 'Respect', 'Intimacy', 'Communication', 'Safety'];
    const vibes: VibeLevel[] = ['chill', 'bold', 'wild'];

    for (let i = 0; i < initialPileSize; i++) {
      initialCards.push({
        id: `init-${i}`,
        foundation: foundations[i % foundations.length],
        vibe: vibes[i % vibes.length],
        offset: generateRandomOffset()
      });
    }

    setDiscardPile(initialCards);
  }, [initialPileSize]);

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
    x: Math.random() * 12 - 6,
    y: Math.random() * 8 - 4,
    rotation: 0
  });

  const handleNextCard = useCallback(() => {
    if (!currentCard) return;

    const exitingCard = currentCard;
    droppingCardRef.current = exitingCard;
    
    // Flip to back
    setCardRotation(180);
    
    setTimeout(() => {
      // Start drop animation
      setAnimationState('exiting');
      
      // AFTER drop completes, add to pile
      setTimeout(() => {
        setDiscardPile(prev => [...prev, { 
          id: `discard-${Date.now()}`,
          foundation: exitingCard.foundation,
          vibe: exitingCard.vibe,
          offset: generateRandomOffset()
        }]);
        
        droppingCardRef.current = null;
        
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
    droppingCard: droppingCardRef.current,
    setIsAutoPlaying,
    handleNextCard,
    handlePrevCard,
    handleFlip,
    handleVibeChange
  };
}
