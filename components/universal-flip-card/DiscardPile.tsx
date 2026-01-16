// File: components/universal-flip-card/DiscardPile.tsx
// Created: 2024-12-05
// Version: 2.2.0
// Last Version: 2.1.0
// RelationFlips™ - Universal Discard Pile Component
// CHANGE: Fixed position/zIndex stability - only dropping card should animate, existing cards stay put

'use client';

import { memo } from 'react';
import { motion } from 'framer-motion';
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
  // Merge with defaults
  const exitConfig = {
    ...ANIMATION_CONFIG.exit,
    ...animationOverrides?.exit
  };

  const visibleCards = discardPile.slice(-maxVisible);

  return (
    <div className="absolute inset-0 pointer-events-none">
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
          zIndex={50 + visibleCards.length}
          isMobile={isMobile}
          spacing={spacing}
          yOffset={yOffset}
          exitConfig={exitConfig}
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

const PileCard = memo(function PileCard({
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
        zIndex
      }}
    >
      <CardContent
        foundation={card.foundation}
        vibe={card.vibe}
        isMobile={isMobile}
      />
    </div>
  );
});

interface DroppingCardProps {
  card: CardData;
  targetOffset?: CardOffset | null;
  position: number;
  zIndex: number;
  isMobile?: boolean;
  spacing: number;
  yOffset: number;
  exitConfig: typeof ANIMATION_CONFIG.exit;
}

const DroppingCard = memo(function DroppingCard({
  card,
  targetOffset,
  position,
  zIndex,
  isMobile,
  spacing,
  yOffset,
  exitConfig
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
        y: exitConfig.distance,
        skewY: 0,
        rotate: 0
      }}
      animate={{
        y: finalY,
        skewY: targetSkewY,
        rotate: targetRotation
      }}
      transition={{
        duration: exitConfig.duration,
        ease: exitConfig.ease
      }}
      style={{
        backgroundColor: foundationColor,
        zIndex,
        willChange: 'transform'
      }}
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
  // Match UniversalFlipCard back sizing exactly - tri-state logic
  const containerClass = isMobile === undefined
    ? "w-full h-full flex flex-col items-center justify-between p-6 sm:p-8 relative"
    : isMobile
      ? "w-full h-full flex flex-col items-center justify-between p-6 relative"
      : "w-full h-full flex flex-col items-center justify-between p-8 relative";
  
  const iconClass = isMobile === undefined 
    ? "w-10 h-10 sm:w-12 sm:h-12 text-white"
    : isMobile 
      ? "w-10 h-10 text-white"
      : "w-12 h-12 text-white";
  
  const foundationClass = isMobile === undefined
    ? "text-lg sm:text-2xl md:text-3xl text-white uppercase tracking-wider text-center mb-2"
    : isMobile
      ? "text-lg text-white uppercase tracking-wider text-center mb-2"
      : "text-2xl text-white uppercase tracking-wider text-center mb-2";
  
  const vibeClass = isMobile === undefined
    ? "text-xl sm:text-3xl md:text-4xl text-white font-normal text-right"
    : isMobile
      ? "text-xl text-white font-normal text-right"
      : "text-3xl text-white font-normal text-right";
  
  const footerIconClass = isMobile === undefined
    ? "w-4 h-4 sm:w-5 sm:h-5 text-white/60"
    : isMobile
      ? "w-4 h-4 text-white/60"
      : "w-5 h-5 text-white/60";
  
  return (
    <div className={containerClass}>
      <div></div>
      <div className="flex flex-col items-center">
        <div className="flex justify-center mb-3">
          <MessageSquareHeart 
            className={iconClass}
            strokeWidth={2}
            style={{ filter: 'drop-shadow(0 3px 8px rgba(0, 0, 0, 0.2))' }}
          />
        </div>
        <div className="inline-block">
          <h3 
            className={foundationClass}
            style={{
              ...montserratFont,
              textShadow: '0 3px 8px rgba(0, 0, 0, 0.2)'
            }}
          >
            {foundation.includes(' ') ? (
              <>
                {foundation.split(' ')[0]}<br />
                {foundation.split(' ').slice(1).join(' ')}
              </>
            ) : (
              foundation
            )}
          </h3>
          <p 
            className={vibeClass}
            style={{...vibeFont, textShadow: '0 4px 12px rgba(0,0,0,0.25)'}}
          >
            {vibe}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-center gap-1 pb-2">
        <MessageSquareHeart className={footerIconClass} />
        <p className="text-xs sm:text-sm text-white/60">RelationFlips™</p>
      </div>
    </div>
  );
});
