// File: components/universal-flip-card/DiscardPile.tsx
// Created: 2024-12-05
// Version: 2.0.4
// Last Version: 2.0.3
// RelationFlips™ - Universal Discard Pile Component
// CHANGE: Added counter-scale to content so text/icons stay same size when card scales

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
  const fontSize = isMobile 
    ? { foundation: 'text-lg', vibe: 'text-xl' }
    : { foundation: 'text-xl', vibe: 'text-2xl' };
  
  const padding = isMobile ? 'p-6' : 'p-8';
  const iconSize = isMobile ? 'w-8 h-8' : 'w-10 h-10';
  const brandSize = isMobile ? 'w-3 h-3' : 'w-4 h-4';

  const foundationColor = getFoundationColor(card.foundation);
  const y = yOffset + (position * spacing);
  const skewY = card.offset?.skewY || 0;

  return (
    <div
      className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden shadow-lg"
      style={{ 
        backgroundColor: foundationColor,
        transform: `translateY(${y}px) rotateX(-3deg) skewY(${skewY}deg) scale(0.92)`,
        zIndex
      }}
    >
      <CardContent 
        foundation={card.foundation}
        vibe={card.vibe}
        fontSize={fontSize}
        padding={padding}
        iconSize={iconSize}
        brandSize={brandSize}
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
  const fontSize = isMobile 
    ? { foundation: 'text-lg', vibe: 'text-xl' }
    : { foundation: 'text-xl', vibe: 'text-2xl' };
  
  const padding = isMobile ? 'p-6' : 'p-8';
  const iconSize = isMobile ? 'w-8 h-8' : 'w-10 h-10';
  const brandSize = isMobile ? 'w-3 h-3' : 'w-4 h-4';

  const foundationColor = getFoundationColor(card.foundation);
  const finalY = yOffset + (position * spacing);

  return (
    <motion.div
      className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden shadow-lg"
      initial={{
        y: exitConfig.distance,
        scale: exitConfig.scale,
        rotateX: 0,
        skewY: 0
      }}
      animate={{
        y: finalY,
        scale: 0.92,
        rotateX: -3,
        skewY: 0 // DroppingCard lands flat, then gets skewY when it becomes PileCard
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
        fontSize={fontSize}
        padding={padding}
        iconSize={iconSize}
        brandSize={brandSize}
      />
    </motion.div>
  );
});

interface CardContentProps {
  foundation: string;
  vibe: string;
  fontSize: { foundation: string; vibe: string };
  padding: string;
  iconSize: string;
  brandSize: string;
}

const CardContent = memo(function CardContent({
  foundation,
  vibe,
  fontSize,
  padding,
  iconSize,
  brandSize
}: CardContentProps) {
  // Counter-scale to compensate for card scale: 1 / 0.92 ≈ 1.087
  const counterScale = 1.087;
  
  return (
    <div 
      className={`w-full h-full flex flex-col items-center justify-between ${padding} relative`}
      style={{ transform: `scale(${counterScale})` }}
    >
      <div></div>
      <div className="flex flex-col items-center">
        <div className="flex justify-center mb-2">
          <MessageSquareHeart 
            className={`${iconSize} text-white`} 
            strokeWidth={2} 
          />
        </div>
        <div className="inline-block">
          <h3 
            className={`${fontSize.foundation} text-white uppercase tracking-wider text-center mb-1`}
            style={montserratFont}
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
            className={`${fontSize.vibe} text-white font-normal text-right`}
            style={{...vibeFont, textShadow: '0 2px 8px rgba(0,0,0,0.15)'}}
          >
            {vibe}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-center gap-1 pb-2">
        <MessageSquareHeart className={`${brandSize} text-white/60`} />
        <p className="text-xs text-white/60">RelationFlips™</p>
      </div>
    </div>
  );
});
