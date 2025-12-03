// File: components/cards/variants/SessionCard.tsx
// Created: 2024-12-03
// Version: 1.0.0
// RelationFlips™ - Session Card Variant
// Purpose: User-controlled card for actual flip sessions

'use client';

import { useState, useCallback } from 'react';
import type { DisplayCard, VibeLevel } from '@/app/(features)/flip-session/types';
import type { CardAnimationState } from '@/lib/card-system';
import { CardSystem } from '@/lib/card-system';
import { FlipCard } from '../FlipCard';
import { DiscardPile } from '../DiscardPile';

interface SessionCardProps {
  cards: DisplayCard[];
  currentIndex: number;
  onNextCard: () => void;
  onCardFlip?: (flipped: boolean) => void;
  className?: string;
}

export function SessionCard({
  cards,
  currentIndex,
  onNextCard,
  onCardFlip,
  className = '',
}: SessionCardProps) {
  const [cardRotation, setCardRotation] = useState(0);
  const [animationState, setAnimationState] = useState<CardAnimationState>('idle');
  const [discardPile, setDiscardPile] = useState<DisplayCard[]>([]);
  const [isFlipped, setIsFlipped] = useState(false);

  const behavior = CardSystem.behaviors.session;
  const animations = CardSystem.animations;

  const currentCard = cards[currentIndex];

  // Manual flip control
  const handleFlip = useCallback(() => {
    const newRotation = cardRotation === 0 ? 180 : 0;
    setCardRotation(newRotation);
    setAnimationState('flipping');
    setIsFlipped(newRotation === 180);
    onCardFlip?.(newRotation === 180);

    // Reset state after flip
    setTimeout(() => {
      setAnimationState('idle');
    }, animations.flip.duration * 1000);
  }, [cardRotation, onCardFlip, animations.flip.duration]);

  // Handle next card (called by parent)
  const handleNextCard = useCallback(() => {
    if (!currentCard) return;

    // Start exit animation
    setAnimationState('exiting');

    // After exit, add to pile and notify parent
    setTimeout(() => {
      setDiscardPile((prev) => [...prev, currentCard]);
      setCardRotation(0);
      setIsFlipped(false);
      setAnimationState('entering');
      onNextCard();

      // Reset to idle after entry completes
      setTimeout(() => {
        setAnimationState('idle');
      }, animations.entry.duration * 1000);
    }, animations.exit.duration * 1000);
  }, [currentCard, onNextCard, animations]);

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
        variant="session"
        onFlip={behavior.clickToFlip ? handleFlip : undefined}
      />

      {/* Session Controls (optional - can be passed as children or separate) */}
      {/* This is where you'd add action buttons, voice controls, etc. */}
    </div>
  );
}
