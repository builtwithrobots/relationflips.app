// File: components/cards/DiscardPile.tsx
// Created: 2024-12-03
// Version: 1.0.0
// RelationFlips™ - Universal Discard Pile Component
// Purpose: Reusable card pile visualization for all contexts

'use client';

import { memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { DisplayCard } from '@/app/(features)/flip-session/types';
import { CardSystem } from '@/lib/card-system';

interface DiscardPileProps {
  cards: DisplayCard[];
  maxVisible?: number;
  className?: string;
}

export const DiscardPile = memo(function DiscardPile({
  cards,
  maxVisible = CardSystem.discardPile.maxVisible,
  className = '',
}: DiscardPileProps) {
  // Only show last N cards
  const visibleCards = cards.slice(-maxVisible);
  
  return (
    <div className={`absolute inset-0 ${className}`}>
      <AnimatePresence mode="popLayout">
        {visibleCards.map((card, index) => (
          <PileCard
            key={card.id}
            card={card}
            index={index}
            total={visibleCards.length}
          />
        ))}
      </AnimatePresence>
    </div>
  );
});

interface PileCardProps {
  card: DisplayCard;
  index: number;
  total: number;
}

const PileCard = memo(function PileCard({ card, index, total }: PileCardProps) {
  const foundationColor = CardSystem.getFoundationColor(card.foundation);
  const config = CardSystem.discardPile;
  const animations = CardSystem.animations;
  
  // Calculate transforms for stacking effect
  const offsetX = index * config.offsetX;
  const offsetY = index * config.offsetY;
  const rotation = (Math.random() - 0.5) * config.rotation;
  const scale = Math.pow(config.scale, total - index - 1);
  const opacity = 1 - (total - index - 1) * config.opacityReduction;
  const zIndex = config.baseZIndex + index;

  return (
    <motion.div
      className={`absolute w-full h-full ${CardSystem.styles.borderRadius} ${CardSystem.styles.shadow} overflow-hidden`}
      style={{
        zIndex,
        willChange: 'transform, opacity',
        backgroundColor: foundationColor,
      }}
      initial={{
        x: 0,
        y: animations.exit.distance,
        scale: animations.exit.scale,
        rotate: 0,
        opacity: 0,
      }}
      animate={{
        x: offsetX,
        y: offsetY,
        scale,
        rotate: rotation,
        opacity,
      }}
      exit={{
        opacity: 0,
        scale: 0.8,
        transition: { duration: 0.2 },
      }}
      transition={{
        duration: animations.pile.duration,
        ease: animations.pile.ease,
        delay: index * animations.pile.stagger,
      }}
    >
      {/* Pile cards show back with foundation color */}
      <PileCardContent card={card} foundationColor={foundationColor} />
    </motion.div>
  );
});

interface PileCardContentProps {
  card: DisplayCard;
  foundationColor: string;
}

const PileCardContent = memo(function PileCardContent({
  card,
  foundationColor,
}: PileCardContentProps) {
  const { foundation } = card;
  const { typography } = CardSystem;

  // System fonts for foundation name
  const foundationFont = {
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
    fontWeight: 800,
  };

  return (
    <div
      className="w-full h-full flex items-center justify-center p-6"
      style={{ backgroundColor: foundationColor }}
    >
      <h3
        className={`${typography.foundation.mobile} ${typography.foundation.tablet} ${typography.foundation.desktop} text-white ${typography.foundation.transform} text-center`}
        style={{
          ...foundationFont,
          textShadow: '0 3px 8px rgba(0, 0, 0, 0.2)',
        }}
      >
        {foundation.includes(' ') ? (
          <>
            {foundation.split(' ')[0]}
            <br />
            {foundation.split(' ').slice(1).join(' ')}
          </>
        ) : (
          foundation
        )}
      </h3>
    </div>
  );
});
