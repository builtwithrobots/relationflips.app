// File: components/universal-flip-card/DiscardPile.tsx
// Created: 2024-12-05
// Version: 1.2.0
// Last Version: 1.1.6
// RelationFlips™ - Universal Discard Pile Component
// COMPLETE REWRITE: Cleaner separation of settled vs dropping cards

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
    pile?: Partial<typeof ANIMATION_CONFIG.pile>;
    exit?: Partial<typeof ANIMATION_CONFIG.exit>;
  };
}

const DEFAULT_MAX_VISIBLE = 20;
const DEFAULT_SPACING = 3;
const DEFAULT_Y_OFFSET = 20;

export const DiscardPile = memo(function DiscardPile({ 
  discardPile, 
  droppingCard,
  isMobile = false,
  maxVisible = DEFAULT_MAX_VISIBLE,
  spacing = DEFAULT_SPACING,
  yOffset = DEFAULT_Y_OFFSET,
  animationOverrides
}: DiscardPileProps) {
  const pileConfig = animationOverrides?.pile 
    ? { ...ANIMATION_CONFIG.pile, ...animationOverrides.pile }
    : ANIMATION_CONFIG.pile;
    
  const exitConfig = animationOverrides?.exit
    ? { ...ANIMATION_CONFIG.exit, ...animationOverrides.exit }
    : ANIMATION_CONFIG.exit;

  const visibleCards = discardPile.slice(-maxVisible);
  
  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Settled cards in pile (frozen) */}
      {visibleCards.map((card, index) => {
        const stackPosition = index;
        const zIndex = index;
        
        return (
          <SettledCard
            key={card.id}
            card={card}
            stackPosition={stackPosition}
            zIndex={zIndex}
            isMobile={isMobile}
            spacing={spacing}
            yOffset={yOffset}
          />
        );
      })}
      
      {/* Currently dropping card (animating) */}
      {droppingCard && (
        <DroppingCard
          card={droppingCard}
          stackPosition={visibleCards.length}
          zIndex={visibleCards.length}
          isMobile={isMobile}
          spacing={spacing}
          yOffset={yOffset}
          pileConfig={pileConfig}
          exitConfig={exitConfig}
        />
      )}
    </div>
  );
});

// Settled card - no animation, static position
interface SettledCardProps {
  card: DiscardCard;
  stackPosition: number;
  zIndex: number;
  isMobile: boolean;
  spacing: number;
  yOffset: number;
}

const SettledCard = memo(function SettledCard({
  card,
  stackPosition,
  zIndex,
  isMobile,
  spacing,
  yOffset
}: SettledCardProps) {
  const fontSize = isMobile 
    ? { foundation: 'text-lg', vibe: 'text-xl' }
    : { foundation: 'text-xl', vibe: 'text-2xl' };
  
  const padding = isMobile ? 'p-6' : 'p-8';
  const iconSize = isMobile ? 'w-8 h-8' : 'w-10 h-10';
  const brandSize = isMobile ? 'w-3 h-3' : 'w-4 h-4';

  const foundationColor = getFoundationColor(card.foundation);
  
  const position = {
    y: yOffset + (stackPosition * spacing) + (card.offset?.y || 0),
    x: card.offset?.x || 0,
    rotateX: -3,
    rotateZ: 0,
    scale: 0.92
  };

  return (
    <div
      className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden shadow-lg"
      style={{ 
        backgroundColor: foundationColor,
        transform: `translate3d(${position.x}px, ${position.y}px, 0) rotateX(${position.rotateX}deg) scale(${position.scale})`,
        zIndex: zIndex
      }}
    >
      <div className={`w-full h-full flex flex-col items-center justify-between ${padding} relative`}>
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
              {card.foundation.includes(' ') ? (
                <>
                  {card.foundation.split(' ')[0]}<br />
                  {card.foundation.split(' ').slice(1).join(' ')}
                </>
              ) : (
                card.foundation
              )}
            </h3>
            <p 
              className={`${fontSize.vibe} text-white font-normal text-right`}
              style={{...vibeFont, textShadow: '0 2px 8px rgba(0,0,0,0.15)'}}
            >
              {card.vibe}
            </p>
          </div>
        </div>
        <div className="flex items-center justify-center gap-1 pb-2">
          <MessageSquareHeart className={`${brandSize} text-white/60`} />
          <p className="text-xs text-white/60">RelationFlips™</p>
        </div>
      </div>
    </div>
  );
});

// Dropping card - animates from active position to pile
interface DroppingCardProps {
  card: CardData;
  stackPosition: number;
  zIndex: number;
  isMobile: boolean;
  spacing: number;
  yOffset: number;
  pileConfig: typeof ANIMATION_CONFIG.pile;
  exitConfig: typeof ANIMATION_CONFIG.exit;
}

const DroppingCard = memo(function DroppingCard({
  card,
  stackPosition,
  zIndex,
  isMobile,
  spacing,
  yOffset,
  pileConfig,
  exitConfig
}: DroppingCardProps) {
  const fontSize = isMobile 
    ? { foundation: 'text-lg', vibe: 'text-xl' }
    : { foundation: 'text-xl', vibe: 'text-2xl' };
  
  const padding = isMobile ? 'p-6' : 'p-8';
  const iconSize = isMobile ? 'w-8 h-8' : 'w-10 h-10';
  const brandSize = isMobile ? 'w-3 h-3' : 'w-4 h-4';

  const foundationColor = getFoundationColor(card.foundation);
  
  // Generate random offset for this card
  const offset = {
    x: Math.random() * 12 - 6,
    y: Math.random() * 8 - 4
  };

  return (
    <motion.div
      className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden shadow-lg"
      initial={{
        y: exitConfig.distance,
        x: 0,
        rotateX: 0,
        rotateZ: 0,
        scale: exitConfig.scale
      }}
      animate={{
        y: yOffset + (stackPosition * spacing) + offset.y,
        x: offset.x,
        rotateX: -3,
        rotateZ: 0,
        scale: 0.92
      }}
      transition={{
        duration: pileConfig.duration,
        ease: pileConfig.ease
      }}
      style={{ 
        backgroundColor: foundationColor,
        zIndex: zIndex,
        willChange: 'transform'
      }}
    >
      <div className={`w-full h-full flex flex-col items-center justify-between ${padding} relative`}>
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
              {card.foundation.includes(' ') ? (
                <>
                  {card.foundation.split(' ')[0]}<br />
                  {card.foundation.split(' ').slice(1).join(' ')}
                </>
              ) : (
                card.foundation
              )}
            </h3>
            <p 
              className={`${fontSize.vibe} text-white font-normal text-right`}
              style={{...vibeFont, textShadow: '0 2px 8px rgba(0,0,0,0.15)'}}
            >
              {card.vibe}
            </p>
          </div>
        </div>
        <div className="flex items-center justify-center gap-1 pb-2">
          <MessageSquareHeart className={`${brandSize} text-white/60`} />
          <p className="text-xs text-white/60">RelationFlips™</p>
        </div>
      </div>
    </motion.div>
  );
});
