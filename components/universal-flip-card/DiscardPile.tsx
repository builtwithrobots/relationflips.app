// File: components/universal-flip-card/DiscardPile.tsx
// Created: 2024-12-05
// Version: 2.4.0
// Last Version: 2.3.0
// RelationFlips™ - Universal Discard Pile Component
// CHANGE: Added ADA compliance - reduced motion support, ARIA labels for screen readers

'use client';

import { memo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Pacifico } from 'next/font/google';
import { MessageSquareHeart } from 'lucide-react';
import { getFoundationColor } from './config/foundations';
import { ANIMATION_CONFIG } from './config/animations';
import type { DiscardCard } from './types';
import type { CardData, CardOffset } from './hooks/useCardAnimation';

const pacifico = Pacifico({ 
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
});

const montserratFont = {
  fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
  fontWeight: 800
};

const vibeFont = {
  fontFamily: pacifico.style.fontFamily,
  fontWeight: 400
};

interface DiscardPileProps {
  discardPile: DiscardCard[];
  droppingCard?: CardData | null;
  droppingCardOffset?: CardOffset | null;
  isMobile?: boolean;
  maxVisible?: number;
  spacing?: number;
  yOffset?: number;
  animationOverrides?: {
    exit?: Partial<typeof ANIMATION_CONFIG.exit>;
  };
}

export const DiscardPile = memo(function DiscardPile({
  discardPile,
  droppingCard,
  droppingCardOffset,
  isMobile,
  maxVisible = 20,
  spacing = 3,
  yOffset = 20,
  animationOverrides
}: DiscardPileProps) {
  // ADA: Respect user's reduced motion preference
  const prefersReducedMotion = useReducedMotion();

  // Merge with defaults
  const exitConfig = {
    ...ANIMATION_CONFIG.exit,
    ...animationOverrides?.exit
  };

  const visibleCards = discardPile.slice(-maxVisible);

  return (
    <div
      className="absolute inset-0 pointer-events-none"
      role="group"
      aria-label={`Discard pile with ${visibleCards.length} cards`}
    >
      {visibleCards.map((card, arrayIndex) => {
        // Use stable position: arrayIndex relative to visible window
        // This doesn't change when new cards are added (until this card gets sliced)
        const position = arrayIndex;
        // Stable zIndex: based only on arrayIndex, not total count
        // Higher index = more recent = higher zIndex = on top
        const zIndex = 50 + arrayIndex;

        return (
          <PileCard
            key={card.id}
            card={card}
            position={position}
            zIndex={zIndex}
            isMobile={isMobile}
            spacing={spacing}
            yOffset={yOffset}
          />
        );
      })}

      {droppingCard && (
        <DroppingCard
          card={droppingCard}
          targetOffset={droppingCardOffset}
          position={visibleCards.length}
          zIndex={200}
          isMobile={isMobile}
          spacing={spacing}
          yOffset={yOffset}
          exitConfig={exitConfig}
          prefersReducedMotion={prefersReducedMotion ?? false}
        />
      )}
    </div>
  );
});

interface PileCardProps {
  card: DiscardCard;
  position: number;
  zIndex: number;
  isMobile?: boolean;
  spacing: number;
  yOffset: number;
}

const PileCard = memo(
  function PileCard({
    card,
    position,
    zIndex,
    isMobile,
    spacing,
    yOffset
  }: PileCardProps) {
    const foundationColor = getFoundationColor(card.foundation);
    const y = yOffset + (position * spacing);
    const skewY = card.offset?.skewY ?? 0;
    const rotation = card.offset?.rotation ?? 0;

    return (
      <div
        className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden shadow-lg"
        style={{
          backgroundColor: foundationColor,
          transform: `translateY(${y}px) rotate(${rotation}deg) skewY(${skewY}deg)`,
          zIndex,
          // GPU layer isolation - prevents this card from being affected by sibling changes
          willChange: 'transform',
          backfaceVisibility: 'hidden'
        }}
      >
        <CardContent
          foundation={card.foundation}
          vibe={card.vibe}
          isMobile={isMobile}
        />
      </div>
    );
  },
  // Explicit memo comparison - only re-render if these specific values change
  (prevProps, nextProps) => {
    return (
      prevProps.card.id === nextProps.card.id &&
      prevProps.position === nextProps.position &&
      prevProps.zIndex === nextProps.zIndex &&
      prevProps.isMobile === nextProps.isMobile &&
      prevProps.spacing === nextProps.spacing &&
      prevProps.yOffset === nextProps.yOffset
    );
  }
);

interface DroppingCardProps {
  card: CardData;
  targetOffset?: CardOffset | null;
  position: number;
  zIndex: number;
  isMobile?: boolean;
  spacing: number;
  yOffset: number;
  exitConfig: typeof ANIMATION_CONFIG.exit;
  prefersReducedMotion: boolean;
}

const DroppingCard = memo(function DroppingCard({
  card,
  targetOffset,
  position,
  zIndex,
  isMobile,
  spacing,
  yOffset,
  exitConfig,
  prefersReducedMotion
}: DroppingCardProps) {
  const foundationColor = getFoundationColor(card.foundation);
  const finalY = yOffset + (position * spacing);

  // Get target values from pre-generated offset, or fallback to 0
  const targetSkewY = targetOffset?.skewY ?? 0;
  const targetRotation = targetOffset?.rotation ?? 0;

  return (
    <motion.div
      className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden shadow-lg"
      initial={{
        // ADA: Skip animation start position if user prefers reduced motion
        y: prefersReducedMotion ? finalY : exitConfig.distance,
        skewY: prefersReducedMotion ? targetSkewY : 0,
        rotate: prefersReducedMotion ? targetRotation : 0
      }}
      animate={{
        y: finalY,
        skewY: targetSkewY,
        rotate: targetRotation
      }}
      transition={{
        // ADA: Use instant transition if user prefers reduced motion
        duration: prefersReducedMotion ? 0.01 : exitConfig.duration,
        ease: exitConfig.ease
      }}
      style={{
        backgroundColor: foundationColor,
        zIndex,
        willChange: prefersReducedMotion ? 'auto' : 'transform'
      }}
      aria-hidden="true"
    >
      <CardContent
        foundation={card.foundation}
        vibe={card.vibe}
        isMobile={isMobile}
      />
    </motion.div>
  );
});

interface CardContentProps {
  foundation: string;
  vibe: string;
  isMobile?: boolean;
}

const CardContent = memo(function CardContent({
  foundation,
  vibe,
  isMobile
}: CardContentProps) {
  // Helper to split "Emotional Intelligence" into two lines - matches UniversalFlipCard
  const formatFoundation = (foundation: string) => {
    if (foundation === 'Emotional Intelligence') {
      return (
        <>
          <span className="block">Emotional</span>
          <span className="block">Intelligence</span>
        </>
      );
    }
    return foundation;
  };

  // EXACT MATCH to UniversalFlipCard CardBack sizing
  // CONSISTENT SIZING: Mobile-first with larger desktop sizes
  const containerClass = isMobile === undefined
    ? "w-full h-full flex flex-col items-center justify-between p-6 sm:p-8 relative"
    : isMobile
      ? "w-full h-full flex flex-col items-center justify-between p-6 relative"
      : "w-full h-full flex flex-col items-center justify-between p-8 relative";

  // FIXED within breakpoint: w-11 h-11 on mobile, w-16 h-16 on desktop (LARGER)
  const iconClass = isMobile === undefined
    ? "w-11 h-11 sm:w-16 sm:h-16 text-white"
    : isMobile
      ? "w-11 h-11 text-white"
      : "w-16 h-16 text-white";

  // FIXED within breakpoint: text-lg on mobile, text-3xl on desktop (LARGER)
  const foundationClass = isMobile === undefined
    ? "text-lg sm:text-3xl text-white uppercase tracking-wider text-center mb-2 leading-tight"
    : isMobile
      ? "text-lg text-white uppercase tracking-wider text-center mb-2 leading-tight"
      : "text-3xl text-white uppercase tracking-wider text-center mb-2 leading-tight";

  // FIXED within breakpoint: text-xl on mobile, text-3xl on desktop (SMALLER, was text-2xl/text-5xl)
  const vibeClass = isMobile === undefined
    ? "text-xl sm:text-3xl text-white font-normal text-center"
    : isMobile
      ? "text-xl text-white font-normal text-center"
      : "text-3xl text-white font-normal text-center";

  // Footer icon stays small
  const footerIconClass = "w-4 h-4 text-white/60";

  return (
    <div className={containerClass}>
      <div></div>
      <div className="flex flex-col items-center w-full">
        <div className="flex justify-center mb-3">
          <MessageSquareHeart
            className={iconClass}
            strokeWidth={2}
            style={{ filter: 'drop-shadow(0 3px 8px rgba(0, 0, 0, 0.2))' }}
          />
        </div>
        <div className="w-full text-center">
          <h3
            className={foundationClass}
            style={{
              ...montserratFont,
              textShadow: '0 3px 8px rgba(0, 0, 0, 0.2)'
            }}
          >
            {formatFoundation(foundation)}
          </h3>
          <p
            className={vibeClass}
            style={{...vibeFont, textShadow: '0 3px 8px rgba(0, 0, 0, 0.2)', transform: 'rotate(-3deg)'}}
          >
            {vibe}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-center gap-1 pb-2">
        <MessageSquareHeart className={footerIconClass} />
        <p className="text-xs text-white/60">RelationFlips™</p>
      </div>
    </div>
  );
});
