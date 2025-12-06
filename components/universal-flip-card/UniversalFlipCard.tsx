// File: components/universal-flip-card/UniversalFlipCard.tsx
// Created: 2024-12-05
// Version: 1.0.2
// Last Version: 1.0.1
// RelationFlips™ - Universal Flip Card Component
// FIX: Added h-full class to motion.div to ensure proper height rendering in containers

'use client';

import { memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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

// System fonts for card backs
const montserratFont = {
  fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
  fontWeight: 800
};

// Pacifico font for vibe text on card backs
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
  
  // Merge animation overrides with defaults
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
      {/* Navigation Buttons */}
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

      {/* Card Container with Animation */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`card-${question}`}
          className="absolute inset-0 w-full h-full"
          style={{ 
            zIndex: 10,
            willChange: 'transform, opacity'
          }}
          initial={{ 
            opacity: 1,
            y: animationState === 'entering' ? animConfig.entry.distance : 0,
          }}
          animate={{ 
            opacity: 1,
            y: animationState === 'exiting' ? animConfig.exit.distance : 0,
          }}
          transition={{ 
            opacity: { duration: 0.3 },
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
            rotateY={cardRotation}
            isExiting={isExiting}
            foundationColor={foundationColor}
            animConfig={animConfig}
            onCardClick={handleCardClick}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
});

// Inner card with 3D flip
interface CardInnerProps {
  question: string;
  foundation: string;
  vibe: string;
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
          rotateY,
          scale: isExiting ? animConfig.exit.scale : 1,
        }}
        transition={{ 
          rotateY: { 
            duration: animConfig.flip.duration, 
            ease: animConfig.flip.ease 
          },
          scale: { 
            duration: animConfig.exit.duration, 
            ease: animConfig.exit.ease 
          }
        }}
      >
        {/* FRONT OF CARD */}
        <CardFront 
          question={question}
          foundation={foundation}
          vibe={vibe}
          foundationColor={foundationColor} 
        />

        {/* BACK OF CARD */}
        <CardBack 
          foundation={foundation}
          vibe={vibe}
          foundationColor={foundationColor} 
        />
      </motion.div>
    </div>
  );
});

// Card Front
interface CardFaceProps {
  question: string;
  foundation: string;
  vibe: string;
  foundationColor: string;
}

const CardFront = memo(function CardFront({ 
  question, 
  foundation, 
  vibe, 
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
      {/* Foundation Color Bar */}
      <div 
        className="h-3 sm:h-4" 
        style={{ backgroundColor: foundationColor }} 
      />
      
      {/* Card Content */}
      <div className="flex flex-col h-full p-6 sm:p-8 md:p-10 pt-3 sm:pt-4">
        {/* Header */}
        <div className="flex-shrink-0 mb-4 sm:mb-6">
          <div className="flex items-center justify-between mb-3 sm:mb-4">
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
          
          {/* Question Text */}
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
            {question}
          </h2>
        </div>
        
        {/* Bottom Branding */}
        <div className="flex-grow"></div>
        <div className="flex-shrink-0 flex items-center justify-center gap-1 pb-2">
          <MessageSquareHeart className="w-4 h-4 sm:w-5 sm:h-5 text-gray-300" />
          <p className="text-xs sm:text-sm text-gray-300">RelationFlips™</p>
        </div>
      </div>
    </div>
  );
});

// Card Back
interface CardBackProps {
  foundation: string;
  vibe: string;
  foundationColor: string;
}

const CardBack = memo(function CardBack({ 
  foundation, 
  vibe, 
  foundationColor 
}: CardBackProps) {
  return (
    <div 
      className="absolute inset-0 w-full h-full rounded-2xl shadow-2xl flex flex-col items-center justify-between p-6 sm:p-8"
      style={{ 
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: 'rotateY(180deg)',
        backgroundColor: foundationColor
      }}
    >
      {/* Spacer */}
      <div></div>
      
      {/* Center Content */}
      <div className="flex flex-col items-center">
        {/* Foundation Icon */}
        <div className="flex justify-center mb-3">
          <MessageSquareHeart 
            className="w-10 h-10 sm:w-12 sm:h-12 text-white" 
            strokeWidth={2}
            style={{ filter: 'drop-shadow(0 3px 8px rgba(0, 0, 0, 0.2))' }}
          />
        </div>
        
        {/* Foundation Name and Vibe */}
        <div className="inline-block">
          {/* Foundation Name */}
          <h3 
            className="text-xl sm:text-2xl md:text-3xl text-white uppercase tracking-wider text-center mb-2"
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
          
          {/* Vibe - Pacifico Font */}
          <p 
            className="text-2xl sm:text-3xl md:text-4xl text-white font-normal text-right" 
            style={{...vibeFont, textShadow: '0 4px 12px rgba(0,0,0,0.25)'}}
          >
            {vibe}
          </p>
        </div>
      </div>
      
      {/* Bottom Branding */}
      <div className="flex items-center justify-center gap-1 pb-2">
        <MessageSquareHeart className="w-4 h-4 sm:w-5 sm:h-5 text-white/60" />
        <p className="text-xs sm:text-sm text-white/60">RelationFlips™</p>
      </div>
    </div>
  );
});
