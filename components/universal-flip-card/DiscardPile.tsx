// File: components/universal-flip-card/DiscardPile.tsx
// Created: 2024-12-05
// Version: 2.0.8
// Last Version: 2.0.7
// RelationFlips™ - Universal Discard Pile Component
// CHANGE: Added isMobile conditional sizing - true mobile view in testing window

'use client';

import { memo } from 'react';
import { motion } from 'framer-motion';
import { Pacifico } from 'next/font/google';
import { MessageSquareHeart } from 'lucide-react';
import { getFoundationColor } from './config/foundations';
import { ANIMATION_CONFIG } from './config/animations';
import type { DiscardCard } from './types';
import type { CardData } from './hooks/useCardAnimation';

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
  isMobile = false,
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
      {visibleCards.map((card, index) => {
        const position = index;
        const zIndex = 50 - (visibleCards.length - 1 - index);
        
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
          position={visibleCards.length}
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
  isMobile: boolean;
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
  const skewY = card.offset?.skewY || 0;

  return (
    <div
      className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden shadow-lg"
      style={{ 
        backgroundColor: foundationColor,
        transform: `translateY(${y}px) skewY(${skewY}deg)`,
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
  position: number;
  isMobile: boolean;
  spacing: number;
  yOffset: number;
  exitConfig: typeof ANIMATION_CONFIG.exit;
}

const DroppingCard = memo(function DroppingCard({
  card,
  position,
  isMobile,
  spacing,
  yOffset,
  exitConfig
}: DroppingCardProps) {
  const foundationColor = getFoundationColor(card.foundation);
  const finalY = yOffset + (position * spacing);

  return (
    <motion.div
      className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden shadow-lg"
      initial={{
        y: exitConfig.distance,
        skewY: 0
      }}
      animate={{
        y: finalY,
        skewY: 0
      }}
      transition={{
        duration: exitConfig.duration,
        ease: exitConfig.ease
      }}
      style={{ 
        backgroundColor: foundationColor,
        zIndex: 999,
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
  isMobile: boolean;
}

const CardContent = memo(function CardContent({
  foundation,
  vibe,
  isMobile
}: CardContentProps) {
  // Mobile uses fixed smaller sizes, desktop uses responsive classes
  const foundationSize = isMobile ? 'text-lg' : 'text-xl sm:text-2xl md:text-3xl';
  const vibeSize = isMobile ? 'text-xl' : 'text-2xl sm:text-3xl md:text-4xl';
  const iconSize = isMobile ? 'w-8 h-8' : 'w-10 h-10 sm:w-12 sm:h-12';
  const brandSize = isMobile ? 'w-3 h-3' : 'w-4 h-4 sm:w-5 sm:h-5';
  const brandText = isMobile ? 'text-xs' : 'text-xs sm:text-sm';
  const padding = isMobile ? 'p-6' : 'p-6 sm:p-8';
  
  return (
    <div className={`w-full h-full flex flex-col items-center justify-between ${padding} relative`}>
      <div></div>
      <div className="flex flex-col items-center">
        <div className="flex justify-center mb-3">
          <MessageSquareHeart 
            className={`${iconSize} text-white`}
            strokeWidth={2}
            style={{ filter: 'drop-shadow(0 3px 8px rgba(0, 0, 0, 0.2))' }}
          />
        </div>
        <div className="inline-block">
          <h3 
            className={`${foundationSize} text-white uppercase tracking-wider text-center mb-2`}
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
            className={`${vibeSize} text-white font-normal text-right`}
            style={{...vibeFont, textShadow: '0 4px 12px rgba(0,0,0,0.25)'}}
          >
            {vibe}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-center gap-1 pb-2">
        <MessageSquareHeart className={`${brandSize} text-white/60`} />
        <p className={`${brandText} text-white/60`}>RelationFlips™</p>
      </div>
    </div>
  );
});
