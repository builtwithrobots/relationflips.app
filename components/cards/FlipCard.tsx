// File: components/cards/FlipCard.tsx
// Created: 2024-12-03
// Version: 1.0.0
// RelationFlips™ - Universal Flip Card Component
// Purpose: Core card flip mechanism used across entire site

'use client';

import { memo } from 'react';
import { motion } from 'framer-motion';
import { MessageSquareHeart } from 'lucide-react';
import type { DisplayCard } from '@/app/(features)/flip-session/types';
import { CardSystem, type CardAnimationState } from '@/lib/card-system';

interface FlipCardProps {
  card: DisplayCard;
  rotateY: number;
  animationState: CardAnimationState;
  variant?: keyof typeof CardSystem.behaviors;
  onFlip?: () => void;
  className?: string;
}

export const FlipCard = memo(function FlipCard({
  card,
  rotateY,
  animationState,
  variant = 'session',
  onFlip,
  className = '',
}: FlipCardProps) {
  const foundationColor = CardSystem.getFoundationColor(card.foundation);
  const isExiting = animationState === 'exiting';
  const behavior = CardSystem.behaviors[variant];

  return (
    <motion.div
      key={`card-${card.id}`}
      className={`absolute inset-0 w-full ${className}`}
      style={{
        zIndex: 10,
        willChange: 'transform, opacity',
      }}
      initial={{
        opacity: 1,
        y: animationState === 'entering' ? CardSystem.animations.entry.distance : 0,
      }}
      animate={{
        opacity: 1,
        y: animationState === 'exiting' ? CardSystem.animations.exit.distance : 0,
      }}
      transition={{
        opacity: { duration: 0.3 },
        y: {
          duration: animationState === 'exiting'
            ? CardSystem.animations.exit.duration
            : CardSystem.animations.entry.duration,
          ease: animationState === 'exiting'
            ? CardSystem.easing.outQuart
            : CardSystem.animations.entry.ease,
        },
      }}
    >
      <CardInner
        card={card}
        rotateY={rotateY}
        isExiting={isExiting}
        foundationColor={foundationColor}
        clickable={behavior.clickToFlip}
        onFlip={onFlip}
      />
    </motion.div>
  );
});

// Inner card with 3D flip
interface CardInnerProps {
  card: DisplayCard;
  rotateY: number;
  isExiting: boolean;
  foundationColor: string;
  clickable: boolean;
  onFlip?: () => void;
}

const CardInner = memo(function CardInner({
  card,
  rotateY,
  isExiting,
  foundationColor,
  clickable,
  onFlip,
}: CardInnerProps) {
  return (
    <div style={{ perspective: CardSystem.styles.perspective }} className="w-full h-full">
      <motion.div
        className={`relative w-full h-full ${clickable ? 'cursor-pointer' : ''}`}
        style={{
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
        initial={{ rotateY }}
        animate={{
          rotateY,
          scale: isExiting ? CardSystem.animations.exit.scale : 1,
        }}
        transition={{
          rotateY: {
            duration: CardSystem.animations.flip.duration,
            ease: CardSystem.animations.flip.ease,
          },
          scale: {
            duration: CardSystem.animations.exit.duration,
            ease: CardSystem.animations.exit.ease,
          },
        }}
        onClick={clickable ? onFlip : undefined}
      >
        {/* FRONT OF CARD */}
        <CardFront card={card} foundationColor={foundationColor} />

        {/* BACK OF CARD */}
        <CardBack card={card} foundationColor={foundationColor} />
      </motion.div>
    </div>
  );
});

// Card Front
interface CardFaceProps {
  card: DisplayCard;
  foundationColor: string;
}

const CardFront = memo(function CardFront({ card, foundationColor }: CardFaceProps) {
  const { question, foundation, vibe } = card;
  const { borderRadius, shadow, padding } = CardSystem.styles;
  const { question: questionType, small } = CardSystem.typography;

  return (
    <div
      className={`absolute inset-0 w-full h-full bg-white ${borderRadius} ${shadow} overflow-hidden`}
      style={{
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: 'rotateY(0deg)',
      }}
    >
      {/* Foundation Color Bar */}
      <div
        className={CardSystem.styles.colorBar.height}
        style={{ backgroundColor: foundationColor }}
      />

      {/* Card Content */}
      <div className={`flex flex-col h-full ${padding.sm} sm:${padding.md} md:${padding.lg} pt-3 sm:pt-4`}>
        {/* Header */}
        <div className="flex-shrink-0 mb-4 sm:mb-6">
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <span
              className={`${small.size} ${small.transform} font-semibold`}
              style={{ color: foundationColor }}
            >
              {foundation.replace(/_/g, ' ')}
            </span>
            <span className={`${small.size} text-gray-500 ${small.transform}`}>
              {vibe} vibe
            </span>
          </div>

          {/* Question Text */}
          <h2
            className={`${questionType.mobile} ${questionType.tablet} ${questionType.desktop} ${questionType.weight} ${questionType.color} ${questionType.leading}`}
          >
            {question}
          </h2>
        </div>

        {/* Bottom Branding */}
        <div className="flex-grow"></div>
        <div className="flex-shrink-0 flex items-center justify-center gap-1 pb-2">
          <MessageSquareHeart className="w-4 h-4 sm:w-5 sm:h-5 text-gray-300" />
          <p className="text-xs sm:text-sm text-gray-300">RelationFlips™</p>
        </div>
      </div>
    </div>
  );
});

// Card Back
const CardBack = memo(function CardBack({ card, foundationColor }: CardFaceProps) {
  const { foundation, vibe } = card;
  const { borderRadius, shadow, padding } = CardSystem.styles;
  const { foundation: foundationType, vibe: vibeType } = CardSystem.typography;

  // System fonts for foundation name
  const foundationFont = {
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
    fontWeight: 800,
  };

  // Pacifico font for vibe (would need to import if using)
  const vibeFont = {
    fontFamily: 'Pacifico, cursive',
    fontWeight: 400,
  };

  return (
    <div
      className={`absolute inset-0 w-full h-full ${borderRadius} ${shadow} flex flex-col items-center justify-between ${padding.sm} sm:${padding.md}`}
      style={{
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: 'rotateY(180deg)',
        backgroundColor: foundationColor,
      }}
    >
      {/* Spacer */}
      <div></div>

      {/* Center Content */}
      <div className="flex flex-col items-center">
        {/* Foundation Icon */}
        <div className="flex justify-center mb-3">
          <MessageSquareHeart
            className="w-10 h-10 sm:w-12 sm:h-12 text-white"
            strokeWidth={2}
            style={{ filter: 'drop-shadow(0 3px 8px rgba(0, 0, 0, 0.2))' }}
          />
        </div>

        {/* Foundation Name */}
        <div className="inline-block">
          <h3
            className={`${foundationType.mobile} ${foundationType.tablet} ${foundationType.desktop} text-white ${foundationType.transform} text-center mb-2`}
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

          {/* Vibe Text */}
          <p
            className={`${vibeType.mobile} ${vibeType.tablet} ${vibeType.desktop} text-white ${vibeType.weight} text-right`}
            style={{ ...vibeFont, textShadow: '0 4px 12px rgba(0,0,0,0.25)' }}
          >
            {vibe}
          </p>
        </div>
      </div>

      {/* Bottom Branding */}
      <div className="flex items-center justify-center gap-1 pb-2">
        <MessageSquareHeart className="w-4 h-4 sm:w-5 sm:h-5 text-white/60" />
        <p className="text-xs sm:text-sm text-white/60">RelationFlips™</p>
      </div>
    </div>
  );
});
