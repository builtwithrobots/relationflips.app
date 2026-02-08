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
import { MessageSquareHeart, Shield, ShieldCheck, Target, Award, Heart, Sparkles, Smile, Telescope, Eye, HeartHandshake, Compass, MessageCircle, Lightbulb } from 'lucide-react';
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

// Get the correct Lucide icon for each foundation
const getFoundationIcon = (foundation: string) => {
  // Normalize foundation name: replace underscores with spaces and convert to title case
  const normalizedFoundation = foundation
    .replace(/_/g, ' ')
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');

  const foundationIcons: Record<string, typeof Shield> = {
    'Trust': Shield,
    'Safety': ShieldCheck,
    'Boundaries': Target,
    'Communication': MessageCircle,
    'Respect': Award,
    'Intimacy': Heart,
    'Playfulness': Sparkles,
    'Humor': Smile,
    'Vision': Telescope,
    'Honesty': Eye,
    'Emotional Intelligence': Lightbulb,
    'Integrity': Compass
  };
  return foundationIcons[normalizedFoundation] || MessageSquareHeart;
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
          backfaceVisibility: 'hidden',
          // Smooth transition when position changes as new cards are added
          transition: 'transform 0.3s cubic-bezier(0.33, 1, 0.68, 1)'
        }}
      >
        <CardContent
          foundation={card.foundation}
          vibe={card.vibe}
          participantNames={card.participantNames}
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
        participantNames={card.participantNames}
        isMobile={isMobile}
        styling={styling}
      />
    </motion.div>
  );
});

interface CardContentProps {
  foundation: string;
  vibe: string;
  participantNames?: string[];
  isMobile?: boolean;
  styling: StylingConfiguration;
}

const CardContent = memo(function CardContent({
  foundation,
  vibe,
  participantNames,
  isMobile,
  styling
}: CardContentProps) {
  // Helper to format foundation names for display on card back
  const formatFoundation = (foundation: string) => {
    // Split long foundation names into two lines for better readability
    // Handle both "Emotional Intelligence" and "Emotional_Intelligence"
    if (foundation === 'Emotional Intelligence' || foundation === 'Emotional_Intelligence') {
      return (
        <>
          <span className="block">EMOTIONAL</span>
          <span className="block">INTELLIGENCE</span>
        </>
      );
    }
    // Replace underscores with spaces before converting to uppercase
    return foundation.replace(/_/g, ' ').toUpperCase();
  };

  // Styling: Use configuration from export schema (matches UniversalFlipCard CardBack)
  const foundationStyle = getFoundationBackStyle(styling, isMobile);
  const vibeStyle = getVibeBackStyle(styling, isMobile);

  // Footer icon stays small
  const footerIconClass = "w-4 h-4 text-white/60";

  return (
    <div className="w-full h-full flex flex-col items-center justify-between relative" style={getCardBackContainerStyle(styling, isMobile)}>
      {/* Top Section - Icon, Foundation and Vibe */}
      <div className="flex flex-col items-center pt-6">
        {(() => {
          const FoundationIcon = getFoundationIcon(foundation);
          return (
            <div
              className="flex items-center justify-center rounded-full bg-white/20 mb-4"
              style={{
                width: isMobile ? '70px' : '84px',
                height: isMobile ? '70px' : '84px'
              }}
            >
              <FoundationIcon
                className="text-white drop-shadow-lg"
                style={{
                  width: isMobile ? '35px' : '42px',
                  height: isMobile ? '35px' : '42px'
                }}
              />
            </div>
          );
        })()}

        <div className="w-full text-center space-y-3">
          <h3
            className="tracking-wider text-center px-2 drop-shadow-lg leading-tight"
            style={{
              ...foundationStyle,
              fontSize: isMobile ? '24px' : '30px',
              fontWeight: 700
            }}
          >
            {formatFoundation(foundation)}
          </h3>

          <p
            className="font-normal text-center drop-shadow-md"
            style={{
              ...vibeStyle,
              fontSize: isMobile ? '22px' : '26px'
            }}
          >
            {vibe}
          </p>
        </div>
      </div>

      {/* Center Section - Participant Names */}
      {participantNames && participantNames.length >= 2 && (() => {
        const name1 = participantNames[0];
        const name2 = participantNames[1];
        const combinedLength = name1.length + name2.length;
        const shouldSplit = combinedLength > 20;

        return (
          <div className="flex flex-col items-center justify-center flex-grow py-6 text-center px-4">
            {/* Top separator line */}
            <div className="w-40 h-px bg-white/30 shadow-sm mb-6"></div>

            {shouldSplit ? (
              <>
                <p className="text-white/90 text-xl sm:text-2xl font-semibold tracking-wide drop-shadow-md uppercase">
                  {name1} &
                </p>
                <p className="text-white/90 text-xl sm:text-2xl font-semibold tracking-wide drop-shadow-md uppercase mt-2">
                  {name2}
                </p>
              </>
            ) : (
              <p className="text-white/90 text-xl sm:text-2xl font-semibold tracking-wide drop-shadow-md uppercase">
                {name1} & {name2}
              </p>
            )}

            {/* Bottom separator line */}
            <div className="w-40 h-px bg-white/30 shadow-sm mt-6"></div>
          </div>
        );
      })()}

      {!participantNames && <div></div>}

      {/* Bottom Section - RelationFlips Branding */}
      <div className="flex items-center justify-center gap-1 pb-2">
        <MessageSquareHeart className={footerIconClass} />
        <p className="text-xs text-white/60">RelationFlips™</p>
      </div>
    </div>
  );
});
