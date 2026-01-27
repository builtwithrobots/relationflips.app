// File: components/universal-flip-card/DiscardPile.tsx
// Created: 2024-12-05
// Version: 2.5.0
// Last Version: 2.4.0
// RelationFlips™ - Universal Discard Pile Component
// CHANGE: Added styling overrides support for portable export system

'use client';

import { memo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Pacifico } from 'next/font/google';
import { MessageSquareHeart } from 'lucide-react';
import { getFoundationColor } from './config/foundations';
import { ANIMATION_CONFIG } from './config/animations';
import type { DiscardCard } from './types';
import type { CardData, CardOffset } from './hooks/useCardAnimation';
import { DEFAULT_EXPORT_CONFIG, mergeStyling, type StylingConfiguration, type StylingOverrides } from '@/lib/animation-theme/export-schema';
import {
  getCardBackContainerStyle,
  getFoundationBackStyle,
  getVibeBackStyle,
  getLogoIconSize,
  getLogoIconStyle
} from '@/lib/animation-theme/styling-utils';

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
  stylingOverrides?: StylingOverrides;
}

export const DiscardPile = memo(function DiscardPile({
  discardPile,
  droppingCard,
  droppingCardOffset,
  isMobile,
  maxVisible = 20,
  spacing = 3,
  yOffset = 20,
  animationOverrides,
  stylingOverrides
}: DiscardPileProps) {
  // ADA: Respect user's reduced motion preference
  const prefersReducedMotion = useReducedMotion();

  // Merge with defaults
  const exitConfig = {
    ...ANIMATION_CONFIG.exit,
    ...animationOverrides?.exit
  };

  // Merge styling overrides with defaults
  const styling = mergeStyling(DEFAULT_EXPORT_CONFIG.styling, stylingOverrides);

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
            styling={styling}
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
          styling={styling}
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
  styling: StylingConfiguration;
}

const PileCard = memo(
  function PileCard({
    card,
    position,
    zIndex,
    isMobile,
    spacing,
    yOffset,
    styling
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
          styling={styling}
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
  styling: StylingConfiguration;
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
  prefersReducedMotion,
  styling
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
        styling={styling}
      />
    </motion.div>
  );
});

interface CardContentProps {
  foundation: string;
  vibe: string;
  isMobile?: boolean;
  styling: StylingConfiguration;
}

const CardContent = memo(function CardContent({
  foundation,
  vibe,
  isMobile,
  styling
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

  // Styling: Use configuration from export schema (matches UniversalFlipCard CardBack)
  const logoIconSize = getLogoIconSize(styling, isMobile);
  const logoIconStyle = getLogoIconStyle(styling);
  const foundationStyle = getFoundationBackStyle(styling, isMobile);
  const vibeStyle = getVibeBackStyle(styling, isMobile);

  // Footer icon stays small
  const footerIconClass = "w-4 h-4 text-white/60";

  return (
    <div className="w-full h-full flex flex-col items-center justify-between relative" style={getCardBackContainerStyle(styling, isMobile)}>
      <div></div>
      <div className="flex flex-col items-center w-full">
        <div className="flex justify-center mb-3">
          <MessageSquareHeart
            className="text-white"
            strokeWidth={styling.icons.logo.strokeWidth}
            style={{
              width: logoIconSize.width,
              height: logoIconSize.height,
              ...logoIconStyle
            }}
          />
        </div>
        <div className="w-full text-center">
          <h3
            className="uppercase tracking-wider text-center mb-2 leading-tight"
            style={foundationStyle}
          >
            {formatFoundation(foundation)}
          </h3>
          <p
            className="font-normal text-center"
            style={vibeStyle}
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
