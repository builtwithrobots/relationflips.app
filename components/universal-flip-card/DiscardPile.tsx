// File: components/universal-flip-card/DiscardPile.tsx
// Created: 2024-12-05
// Version: 1.0.7
// Last Version: 1.0.6
// RelationFlips™ - Universal Discard Pile Component
// ELITE FIX: Track insertion index per card - positions never recalculate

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
  
  // Track insertion count and index per card ID
  const insertionCountRef = useRef(0);
  const cardInsertionIndexRef = useRef<Map<string, number>>(new Map());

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
      
      // Assign insertion indices to initial cards
      discardPile.forEach((card) => {
        if (!cardInsertionIndexRef.current.has(card.id)) {
          cardInsertionIndexRef.current.set(card.id, insertionCountRef.current);
          insertionCountRef.current += 1;
        }
      });
      
      prevLengthRef.current = discardPile.length;
    } else {
      // Assign insertion index to any new cards
      discardPile.forEach((card) => {
        if (!cardInsertionIndexRef.current.has(card.id)) {
          cardInsertionIndexRef.current.set(card.id, insertionCountRef.current);
          insertionCountRef.current += 1;
        }
      });
      
      prevLengthRef.current = discardPile.length;
    }
  }, [discardPile]);

  const visibleCards = discardPile.slice(-maxVisible);
  
  return (
    <div className="absolute inset-0 pointer-events-none">
      {visibleCards.map((card) => {
        const insertionIndex = cardInsertionIndexRef.current.get(card.id) ?? 0;
        
        // Calculate current index in full pile
        const currentIndex = discardPile.findIndex(c => c.id === card.id);
        const isNewestCard = hasInitializedRef.current && 
                             currentIndex === discardPile.length - 1 && 
                             discardPile.length > prevLengthRef.current;
        
        // Stack position based on insertion order (never changes)
        const stackPosition = insertionCountRef.current - 1 - insertionIndex;
        
        const foundationColor = getFoundationColor(card.foundation);
        
        return (
          <DiscardCardItem
            key={card.id}
            card={card}
            stackPosition={stackPosition}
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
  stackPosition: number;
  isNewestCard: boolean;
  foundationColor: string;
  isMobile: boolean;
  pileConfig: typeof ANIMATION_CONFIG.pile;
  exitConfig: typeof ANIMATION_CONFIG.exit;
}

const DiscardCardItem = memo(function DiscardCardItem({
  card,
  stackPosition,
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

  // Final position based on stack position (calculated once, never changes)
  const finalPosition = {
    y: 20 + (stackPosition * 3) + (card.offset?.y || 0),
    x: card.offset?.x || 0,
    rotateX: -3,
    rotateZ: card.offset?.rotation || 0,
    scale: 0.92
  };

  // Starting position for NEW cards only
  const startPosition = isNewestCard ? {
    y: exitConfig.distance,
    x: 0,
    rotateX: 0,
    rotateZ: 0,
    scale: exitConfig.scale,
    opacity: 1
  } : finalPosition;

  // Only newest card animates
  const shouldAnimate = isNewestCard;

  return (
    <motion.div
      className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden shadow-lg"
      initial={startPosition}
      animate={shouldAnimate ? finalPosition : undefined}
      transition={shouldAnimate ? {
        duration: pileConfig.duration,
        ease: pileConfig.ease
      } : undefined}
      style={{ 
        backgroundColor: foundationColor,
        zIndex: 5 - stackPosition,
        willChange: shouldAnimate ? 'transform' : 'auto',
        ...(!shouldAnimate ? finalPosition : {})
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
