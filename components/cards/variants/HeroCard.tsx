// File: components/cards/variants/HeroCard.tsx
// Created: 2024-12-03
// Version: 1.0.0
// RelationFlips™ - Hero Card Variant
// Purpose: Auto-playing demo card for hero section

'use client';

import { useState, useEffect, useCallback } from 'react';
import type { DisplayCard, VibeLevel } from '@/app/(features)/flip-session/types';
import type { CardAnimationState } from '@/lib/card-system';
import { CardSystem } from '@/lib/card-system';
import { FlipCard } from '../FlipCard';
import { DiscardPile } from '../DiscardPile';

interface HeroCardProps {
  cards: DisplayCard[];
  currentVibe: VibeLevel;
  onVibeChange?: (vibe: VibeLevel) => void;
  className?: string;
}

export function HeroCard({ cards, currentVibe, className = '' }: HeroCardProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardRotation, setCardRotation] = useState(0);
  const [animationState, setAnimationState] = useState<CardAnimationState>('entering');
  const [discardPile, setDiscardPile] = useState<DisplayCard[]>([]);

  const behavior = CardSystem.behaviors.hero;
  const animations = CardSystem.animations;

  // Filter cards by current vibe
  const filteredCards = cards.filter((card) => card.vibe === currentVibe);
  const currentCard = filteredCards[currentIndex % filteredCards.length];

  // Auto-play cycle
  const handleNextCard = useCallback(() => {
    if (!currentCard) return;

    // Start exit animation
    setAnimationState('exiting');

    // After exit animation, add to pile and show next card
    setTimeout(() => {
      setDiscardPile((prev) => [...prev, currentCard]);
      setCurrentIndex((prev) => prev + 1);
      setCardRotation(0);
      setAnimationState('entering');

      // After card settles, flip it
      setTimeout(() => {
        setAnimationState('flipping');
        setCardRotation(180);
      }, animations.entry.duration * 1000 + animations.entry.settleDelay * 1000);
    }, animations.exit.duration * 1000);
  }, [currentCard, animations]);

  // Auto-play timer
  useEffect(() => {
    if (!behavior.autoPlay || !currentCard) return;

    // Wait for rest duration, then advance
    const timer = setTimeout(() => {
      handleNextCard();
    }, animations.rest);

    return () => clearTimeout(timer);
  }, [currentCard, handleNextCard, behavior.autoPlay, animations.rest]);

  if (!currentCard) return null;

  return (
    <div className={`relative ${className}`}>
      {/* Discard Pile */}
      {behavior.showDiscardPile && (
        <DiscardPile cards={discardPile} maxVisible={behavior.maxDiscardVisible} />
      )}

      {/* Active Card */}
      <FlipCard
        card={currentCard}
        rotateY={cardRotation}
        animationState={animationState}
        variant="hero"
      />
    </div>
  );
}
