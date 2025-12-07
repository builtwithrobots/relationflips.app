// File: components/universal-flip-card/UniversalFlipCard.tsx
// Created: 2024-12-05
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - Universal Flip Card Component
// CHANGE: Added isMobile prop with conditional sizing (replaces responsive breakpoints for testing control)

'use client';

import { memo } from 'react';
import { motion } from 'framer-motion';
import { Pacifico } from 'next/font/google';
import { MessageSquareHeart, ArrowLeft, ArrowRight } from 'lucide-react';
import type { UniversalCardProps, CardAnimationState } from './types';
import { getFoundationColor } from './config/foundations';
import { ANIMATION_CONFIG, EASE_OUT_QUART } from './config/animations';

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

export const UniversalFlipCard = memo(function UniversalFlipCard({
  question,
  foundation,
  vibe,
  cardRotation = 0,
  animationState = 'showing',
  isMobile = false,
  showNavigation = false,
  canNavigateNext = false,
  canNavigatePrev = false,
  onFlip,
  onNext,
  onPrev,
  onDiscard,
  className = '',
  animationOverrides
}: UniversalCardProps) {
  const foundationColor = getFoundationColor(foundation);
  const isExiting = animationState === 'exiting';
  
  const animConfig = animationOverrides ? {
    entry: { ...ANIMATION_CONFIG.entry, ...animationOverrides.entry },
    exit: { ...ANIMATION_CONFIG.exit, ...animationOverrides.exit },
    flip: { ...ANIMATION_CONFIG.flip, ...animationOverrides.flip },
    pile: { ...ANIMATION_CONFIG.pile, ...animationOverrides.pile },
    rest: animationOverrides.rest ?? ANIMATION_CONFIG.rest
  } : ANIMATION_CONFIG;

  const handleCardClick = () => {
    if (onFlip) onFlip();
  };

  return (
    <div className={`relative w-full h-full ${className}`}>
      {showNavigation && (
        <>
          {canNavigatePrev && onPrev && (
            <button
              onClick={onPrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-gray-600 hover:text-gray-900 hover:shadow-xl transition-all duration-200"
              aria-label="Previous question"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}

          {canNavigateNext && onNext && (
            <button
              onClick={onNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-gray-600 hover:text-gray-900 hover:shadow-xl transition-all duration-200"
              aria-label="Next question"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </>
      )}

      <motion.div
        key={`card-${question}`}
        className="absolute inset-0 w-full h-full"
        style={{ 
          zIndex: 1000,
          willChange: 'transform, opacity'
        }}
        initial={{ 
          opacity: 1,
          y: animConfig.entry.distance,
        }}
        animate={{ 
          opacity: animationState === 'exiting' ? 0 : 1,
          y: animationState === 'exiting' ? animConfig.exit.distance : 0,
        }}
        transition={{ 
          opacity: { duration: animationState === 'exiting' ? 0.4 : 0.2 },
          y: { 
            duration: animationState === 'exiting' 
              ? animConfig.exit.duration 
              : animConfig.entry.duration,
            ease: animationState === 'exiting' ? EASE_OUT_QUART : animConfig.entry.ease
          }
        }}
      >
          <CardInner
            question={question}
            foundation={foundation}
            vibe={vibe}
            isMobile={isMobile}
            rotateY={cardRotation}
            isExiting={isExiting}
            foundationColor={foundationColor}
            animConfig={animConfig}
            onCardClick={handleCardClick}
          />
        </motion.div>
    </div>
  );
});

interface CardInnerProps {
  question: string;
  foundation: string;
  vibe: string;
  isMobile: boolean;
  rotateY: number;
  isExiting: boolean;
  foundationColor: string;
  animConfig: typeof ANIMATION_CONFIG;
  onCardClick: () => void;
}

const CardInner = memo(function CardInner({ 
  question,
  foundation,
  vibe,
  isMobile,
  rotateY, 
  isExiting,
  foundationColor,
  animConfig,
  onCardClick
}: CardInnerProps) {
  return (
    <div style={{ perspective: '1500px' }} className="w-full h-full">
      <motion.div
        className="relative w-full h-full cursor-pointer"
        style={{ 
          transformStyle: 'preserve-3d',
          willChange: 'transform'
        }}
        onClick={onCardClick}
        initial={{ rotateY }}
        animate={{ 
          rotateY
        }}
        transition={{ 
          rotateY: { 
            duration: animConfig.flip.duration, 
            ease: animConfig.flip.ease 
          }
        }}
      >
        <CardFront 
          question={question}
          foundation={foundation}
          vibe={vibe}
          isMobile={isMobile}
          foundationColor={foundationColor} 
        />

        <CardBack 
          foundation={foundation}
          vibe={vibe}
          isMobile={isMobile}
          foundationColor={foundationColor} 
        />
      </motion.div>
    </div>
  );
});

interface CardFaceProps {
  question: string;
  foundation: string;
  vibe: string;
  isMobile: boolean;
  foundationColor: string;
}

const CardFront = memo(function CardFront({ 
  question, 
  foundation, 
  vibe,
  isMobile,
  foundationColor 
}: CardFaceProps) {
  return (
    <div 
      className="absolute inset-0 w-full h-full bg-white rounded-2xl shadow-2xl overflow-hidden"
      style={{ 
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: 'rotateY(0deg)'
      }}
    >
      <div 
        className={isMobile ? "h-3" : "h-3 sm:h-4"}
        style={{ backgroundColor: foundationColor }} 
      />
      
      <div className={isMobile ? "flex flex-col h-full p-6 pt-3" : "flex flex-col h-full p-6 sm:p-8 md:p-10 pt-3 sm:pt-4"}>
        <div className={isMobile ? "flex-shrink-0 mb-4" : "flex-shrink-0 mb-4 sm:mb-6"}>
          <div className={isMobile ? "flex items-center justify-between mb-3" : "flex items-center justify-between mb-3 sm:mb-4"}>
            <span 
              className="text-xs sm:text-sm uppercase tracking-wide font-semibold"
              style={{ color: foundationColor }}
            >
              {foundation}
            </span>
            <span className="text-xs sm:text-sm text-gray-500 uppercase tracking-wide">
              {vibe} vibe
            </span>
          </div>
          
          <h2 className={isMobile ? "text-base font-bold text-gray-900 leading-tight" : "text-base sm:text-2xl md:text-3xl font-bold text-gray-900 leading-tight"}>
            {question}
          </h2>
        </div>
        
        <div className="flex-grow"></div>
        <div className="flex-shrink-0 flex items-center justify-center gap-1 pb-2">
          <MessageSquareHeart className={isMobile ? "w-4 h-4 text-gray-300" : "w-4 h-4 sm:w-5 sm:h-5 text-gray-300"} />
          <p className="text-xs sm:text-sm text-gray-300">RelationFlips™</p>
        </div>
      </div>
    </div>
  );
});

interface CardBackProps {
  foundation: string;
  vibe: string;
  isMobile: boolean;
  foundationColor: string;
}

const CardBack = memo(function CardBack({ 
  foundation, 
  vibe,
  isMobile,
  foundationColor 
}: CardBackProps) {
  return (
    <div 
      className={isMobile ? "absolute inset-0 w-full h-full rounded-2xl shadow-2xl flex flex-col items-center justify-between p-6" : "absolute inset-0 w-full h-full rounded-2xl shadow-2xl flex flex-col items-center justify-between p-6 sm:p-8"}
      style={{ 
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: 'rotateY(180deg)',
        backgroundColor: foundationColor
      }}
    >
      <div></div>
      
      <div className="flex flex-col items-center">
        <div className="flex justify-center mb-3">
          <MessageSquareHeart 
            className={isMobile ? "w-10 h-10 text-white" : "w-10 h-10 sm:w-12 sm:h-12 text-white"}
            strokeWidth={2}
            style={{ filter: 'drop-shadow(0 3px 8px rgba(0, 0, 0, 0.2))' }}
          />
        </div>
        
        <div className="inline-block">
          <h3 
            className={isMobile ? "text-lg text-white uppercase tracking-wider text-center mb-2" : "text-lg sm:text-2xl md:text-3xl text-white uppercase tracking-wider text-center mb-2"}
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
            className={isMobile ? "text-xl text-white font-normal text-right" : "text-xl sm:text-3xl md:text-4xl text-white font-normal text-right"}
            style={{...vibeFont, textShadow: '0 4px 12px rgba(0,0,0,0.25)'}}
          >
            {vibe}
          </p>
        </div>
      </div>
      
      <div className="flex items-center justify-center gap-1 pb-2">
        <MessageSquareHeart className={isMobile ? "w-4 h-4 text-white/60" : "w-4 h-4 sm:w-5 sm:h-5 text-white/60"} />
        <p className="text-xs sm:text-sm text-white/60">RelationFlips™</p>
      </div>
    </div>
  );
});
