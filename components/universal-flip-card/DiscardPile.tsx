// File: components/universal-flip-card/DiscardPile.tsx
// Created: 2024-12-05
// Version: 1.0.9
// Last Version: 1.0.8
// RelationFlips™ - Universal Discard Pile Component
// FIX: TypeScript error - consistent motion prop typing

'use client';

import { memo, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Pacifico } from 'next/font/google';
import { MessageSquareHeart } from 'lucide-react';
import { getFoundationColor } from './config/foundations';
import { ANIMATION_CONFIG } from './config/animations';
import type { DiscardCard } from './types';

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

interface CardPosition {
  y: number;
  x: number;
  rotateX: number;
  rotateZ: number;
  scale: number;
  zIndex: number;
}

interface DiscardPileProps {
  discardPile: DiscardCard[];
  isMobile?: boolean;
  maxVisible?: number;
  animationOverrides?: {
    pile?: Partial<typeof ANIMATION_CONFIG.pile>;
    exit?: Partial<typeof ANIMATION_CONFIG.exit>;
  };
}

const DEFAULT_MAX_VISIBLE = 5;

export const DiscardPile = memo(function DiscardPile({ 
  discardPile, 
  isMobile = false,
  maxVisible = DEFAULT_MAX_VISIBLE,
  animationOverrides
}: DiscardPileProps) {
  const prevLengthRef = useRef(discardPile.length);
  const hasInitializedRef = useRef(false);
  
  // Store locked positions per card ID
  const lockedPositionsRef = useRef<Map<string, CardPosition>>(new Map());
  const pileCountRef = useRef(0);

  // Merge animation overrides with defaults
  const pileConfig = animationOverrides?.pile 
    ? { ...ANIMATION_CONFIG.pile, ...animationOverrides.pile }
    : ANIMATION_CONFIG.pile;
    
  const exitConfig = animationOverrides?.exit
    ? { ...ANIMATION_CONFIG.exit, ...animationOverrides.exit }
    : ANIMATION_CONFIG.exit;

  useEffect(() => {
    if (!hasInitializedRef.current) {
      hasInitializedRef.current = true;
      
      // Lock positions for initial cards
      discardPile.forEach((card) => {
        if (!lockedPositionsRef.current.has(card.id)) {
          lockedPositionsRef.current.set(card.id, {
            y: 20 + (pileCountRef.current * 3) + (card.offset?.y || 0),
            x: card.offset?.x || 0,
            rotateX: -3,
            rotateZ: card.offset?.rotation || 0,
            scale: 0.92,
            zIndex: 5 - pileCountRef.current
          });
          pileCountRef.current += 1;
        }
      });
      
      prevLengthRef.current = discardPile.length;
    } else {
      // Lock position for any new card
      discardPile.forEach((card) => {
        if (!lockedPositionsRef.current.has(card.id)) {
          lockedPositionsRef.current.set(card.id, {
            y: 20 + (pileCountRef.current * 3) + (card.offset?.y || 0),
            x: card.offset?.x || 0,
            rotateX: -3,
            rotateZ: card.offset?.rotation || 0,
            scale: 0.92,
            zIndex: 5 - pileCountRef.current
          });
          pileCountRef.current += 1;
        }
      });
      
      prevLengthRef.current = discardPile.length;
    }
  }, [discardPile]);

  const visibleCards = discardPile.slice(-maxVisible);
  
  return (
    <div className="absolute inset-0 pointer-events-none">
      {visibleCards.map((card) => {
        const currentIndex = discardPile.findIndex(c => c.id === card.id);
        const isNewestCard = hasInitializedRef.current && 
                             currentIndex === discardPile.length - 1 && 
                             discardPile.length > prevLengthRef.current;
        
        const lockedPosition = lockedPositionsRef.current.get(card.id);
        if (!lockedPosition) return null;
        
        const foundationColor = getFoundationColor(card.foundation);
        
        return (
          <DiscardCardItem
            key={card.id}
            card={card}
            lockedPosition={lockedPosition}
            isNewestCard={isNewestCard}
            foundationColor={foundationColor}
            isMobile={isMobile}
            pileConfig={pileConfig}
            exitConfig={exitConfig}
          />
        );
      })}
    </div>
  );
});

interface DiscardCardItemProps {
  card: DiscardCard;
  lockedPosition: CardPosition;
  isNewestCard: boolean;
  foundationColor: string;
  isMobile: boolean;
  pileConfig: typeof ANIMATION_CONFIG.pile;
  exitConfig: typeof ANIMATION_CONFIG.exit;
}

const DiscardCardItem = memo(function DiscardCardItem({
  card,
  lockedPosition,
  isNewestCard,
  foundationColor,
  isMobile,
  pileConfig,
  exitConfig
}: DiscardCardItemProps) {
  const fontSize = isMobile 
    ? { foundation: 'text-lg', vibe: 'text-xl' }
    : { foundation: 'text-xl', vibe: 'text-2xl' };
  
  const padding = isMobile ? 'p-6' : 'p-8';
  const iconSize = isMobile ? 'w-8 h-8' : 'w-10 h-10';
  const brandSize = isMobile ? 'w-3 h-3' : 'w-4 h-4';

  // For newest card: start from exit position, animate to locked position
  // For existing cards: no animation, just render at locked position
  if (isNewestCard) {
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
          y: lockedPosition.y,
          x: lockedPosition.x,
          rotateX: lockedPosition.rotateX,
          rotateZ: lockedPosition.rotateZ,
          scale: lockedPosition.scale
        }}
        transition={{
          duration: pileConfig.duration,
          ease: pileConfig.ease
        }}
        style={{ 
          backgroundColor: foundationColor,
          zIndex: lockedPosition.zIndex,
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
  }

  // Existing card - no animation, static position
  return (
    <div
      className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden shadow-lg"
      style={{ 
        backgroundColor: foundationColor,
        transform: `translate3d(${lockedPosition.x}px, ${lockedPosition.y}px, 0) rotateX(${lockedPosition.rotateX}deg) rotateZ(${lockedPosition.rotateZ}deg) scale(${lockedPosition.scale})`,
        zIndex: lockedPosition.zIndex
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
