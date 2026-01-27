// File: components/universal-flip-card/UniversalFlipCard.tsx
// Created: 2024-12-05
// Version: 1.4.0
// Last Version: 1.3.0
// RelationFlips™ - Universal Flip Card Component
// CHANGE: Added ADA compliance (reduced motion, keyboard nav, ARIA labels, focus states) and improved responsiveness

'use client';

import { memo, useEffect, useState, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Pacifico } from 'next/font/google';
import { MessageSquareHeart, ArrowLeft, ArrowRight, Snowflake, Zap, Flame, Lightbulb, BookOpen } from 'lucide-react';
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

// Get the correct Lucide icon for each vibe level
const getVibeIcon = (vibe: string) => {
  const vibeIcons: Record<string, typeof Snowflake> = {
    chill: Snowflake,
    bold: Zap,
    wild: Flame
  };
  return vibeIcons[vibe.toLowerCase()] || Snowflake;
};

export const UniversalFlipCard = memo(function UniversalFlipCard({
  question,
  foundation,
  vibe,
  questionId,
  whyItMatters,
  hasBook,
  cardRotation = 0,
  animationState = 'showing',
  isMobile,
  showNavigation = false,
  canNavigateNext = false,
  canNavigatePrev = false,
  onFlip,
  onNext,
  onPrev,
  onDiscard,
  onWhyItMattersClick,
  onBookClick,
  className = '',
  animationOverrides
}: UniversalCardProps) {
  const foundationColor = getFoundationColor(foundation);
  const isExiting = animationState === 'exiting';

  // ADA: Respect user's reduced motion preference
  const prefersReducedMotion = useReducedMotion();

  // ADA: Announce card changes to screen readers
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    // Announce new question to screen readers
    const isShowingFront = cardRotation === 0;
    if (isShowingFront && animationState === 'showing') {
      setAnnouncement(`New question: ${question}. Foundation: ${foundation}. Vibe: ${vibe}`);
    } else if (!isShowingFront) {
      setAnnouncement(`Card flipped. Foundation: ${foundation}. Vibe: ${vibe}`);
    }
  }, [question, foundation, vibe, cardRotation, animationState]);

  const animConfig = animationOverrides ? {
    entry: { ...ANIMATION_CONFIG.entry, ...animationOverrides.entry },
    exit: { ...ANIMATION_CONFIG.exit, ...animationOverrides.exit },
    flip: { ...ANIMATION_CONFIG.flip, ...animationOverrides.flip },
    pile: {
      ...ANIMATION_CONFIG.pile,
      ...animationOverrides.pile,
      randomness: {
        ...ANIMATION_CONFIG.pile.randomness,
        ...animationOverrides.pile?.randomness
      }
    },
    rest: animationOverrides.rest ?? ANIMATION_CONFIG.rest
  } : ANIMATION_CONFIG;

  // ADA: If user prefers reduced motion, use instant transitions
  const getAnimationDuration = (duration: number) => {
    return prefersReducedMotion ? 0.01 : duration;
  };

  const handleCardClick = () => {
    if (onFlip) onFlip();
  };

  // ADA: Keyboard navigation handler
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (onFlip) onFlip();
        break;
      case 'ArrowRight':
        e.preventDefault();
        if (canNavigateNext && onNext) onNext();
        break;
      case 'ArrowLeft':
        e.preventDefault();
        if (canNavigatePrev && onPrev) onPrev();
        break;
    }
  }, [onFlip, onNext, onPrev, canNavigateNext, canNavigatePrev]);

  return (
    <div
      className={`relative w-full h-full ${className}`}
      role="region"
      aria-label="Question card"
    >
      {/* ADA: Screen reader announcements */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {announcement}
      </div>

      {showNavigation && (
        <>
          {canNavigatePrev && onPrev && (
            <button
              onClick={onPrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-gray-600 hover:text-gray-900 hover:shadow-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-coral-500 focus:ring-offset-2"
              aria-label="Previous question"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}

          {canNavigateNext && onNext && (
            <button
              onClick={onNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-gray-600 hover:text-gray-900 hover:shadow-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-coral-500 focus:ring-offset-2"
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
          willChange: prefersReducedMotion ? 'auto' : 'transform, opacity'
        }}
        initial={{
          opacity: 1,
          y: prefersReducedMotion ? 0 : animConfig.entry.distance,
        }}
        animate={{
          opacity: animationState === 'exiting' ? 0 : 1,
          y: animationState === 'exiting'
            ? (prefersReducedMotion ? 0 : animConfig.exit.distance)
            : 0,
        }}
        transition={{
          opacity: { duration: getAnimationDuration(animationState === 'exiting' ? 0.4 : 0.2) },
          y: {
            duration: getAnimationDuration(
              animationState === 'exiting'
                ? animConfig.exit.duration
                : animConfig.entry.duration
            ),
            ease: animationState === 'exiting' ? EASE_OUT_QUART : animConfig.entry.ease
          }
        }}
      >
          <CardInner
            question={question}
            foundation={foundation}
            vibe={vibe}
            questionId={questionId}
            whyItMatters={whyItMatters}
            hasBook={hasBook}
            isMobile={isMobile}
            rotateY={cardRotation}
            isExiting={isExiting}
            foundationColor={foundationColor}
            animConfig={animConfig}
            prefersReducedMotion={prefersReducedMotion ?? false}
            onCardClick={handleCardClick}
            onKeyDown={handleKeyDown}
            onWhyItMattersClick={onWhyItMattersClick}
            onBookClick={onBookClick}
          />
        </motion.div>
    </div>
  );
});

interface CardInnerProps {
  question: string;
  foundation: string;
  vibe: string;
  questionId?: string;
  whyItMatters?: string | null;
  hasBook?: boolean;
  isMobile?: boolean;
  rotateY: number;
  isExiting: boolean;
  foundationColor: string;
  animConfig: typeof ANIMATION_CONFIG;
  prefersReducedMotion: boolean;
  onCardClick: () => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  onWhyItMattersClick?: () => void;
  onBookClick?: () => void;
}

const CardInner = memo(function CardInner({
  question,
  foundation,
  vibe,
  questionId,
  whyItMatters,
  hasBook,
  isMobile,
  rotateY,
  isExiting,
  foundationColor,
  animConfig,
  prefersReducedMotion,
  onCardClick,
  onKeyDown,
  onWhyItMattersClick,
  onBookClick
}: CardInnerProps) {
  const isShowingBack = rotateY !== 0;

  return (
    <div style={{ perspective: '1500px' }} className="w-full h-full">
      <motion.div
        className="relative w-full h-full cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-coral-500 focus-visible:ring-offset-2 rounded-2xl"
        style={{
          transformStyle: 'preserve-3d',
          willChange: prefersReducedMotion ? 'auto' : 'transform'
        }}
        onClick={onCardClick}
        onKeyDown={onKeyDown}
        tabIndex={0}
        role="button"
        aria-pressed={isShowingBack}
        aria-label={isShowingBack
          ? `Card showing ${foundation} foundation, ${vibe} vibe. Press Enter or Space to flip and see question.`
          : `Question: ${question}. Press Enter or Space to flip card.`
        }
        initial={{ rotateY: prefersReducedMotion ? rotateY : rotateY }}
        animate={{ rotateY }}
        transition={{
          rotateY: {
            duration: prefersReducedMotion ? 0.01 : animConfig.flip.duration,
            ease: animConfig.flip.ease
          }
        }}
      >
        <CardFront
          question={question}
          foundation={foundation}
          vibe={vibe}
          questionId={questionId}
          whyItMatters={whyItMatters}
          hasBook={hasBook}
          isMobile={isMobile}
          foundationColor={foundationColor}
          onWhyItMattersClick={onWhyItMattersClick}
          onBookClick={onBookClick}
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
  questionId?: string;
  whyItMatters?: string | null;
  hasBook?: boolean;
  isMobile?: boolean;
  foundationColor: string;
  onWhyItMattersClick?: () => void;
  onBookClick?: () => void;
}

const CardFront = memo(function CardFront({
  question,
  foundation,
  vibe,
  questionId,
  whyItMatters,
  hasBook,
  isMobile,
  foundationColor,
  onWhyItMattersClick,
  onBookClick
}: CardFaceProps) {
  // Mobile-first responsive (production) with testing override
  const headerBarClass = isMobile === undefined ? "h-3 sm:h-4" : isMobile ? "h-3" : "h-4";
  const containerClass = isMobile === undefined
    ? "flex flex-col h-full p-5 sm:p-6 md:p-8 pt-8 sm:pt-10"
    : isMobile
      ? "flex flex-col h-full p-5 pt-8"
      : "flex flex-col h-full p-8 pt-10";
  const headerMarginClass = isMobile === undefined ? "flex-shrink-0 mb-4 sm:mb-5" : "flex-shrink-0 mb-4";
  const metaMarginClass = isMobile === undefined ? "flex items-center justify-between mb-3 sm:mb-4" : "flex items-center justify-between mb-3";
  const questionClass = isMobile === undefined
    ? "text-2xl sm:text-3xl font-bold text-gray-900 leading-snug"
    : isMobile
      ? "text-2xl font-bold text-gray-900 leading-snug"
      : "text-3xl font-bold text-gray-900 leading-snug";
  const iconClass = isMobile === undefined ? "w-4 h-4 sm:w-5 sm:h-5 text-gray-300" : "w-4 h-4 text-gray-300";

  return (
    <div
      className="absolute inset-0 w-full h-full bg-white rounded-2xl shadow-2xl overflow-hidden"
      style={{
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: 'rotateY(0deg)'
      }}
    >
      <div className={headerBarClass} style={{ backgroundColor: foundationColor }} />

      <div className={containerClass}>
        <div className={headerMarginClass}>
          <div className={metaMarginClass}>
            <span
              className="text-base uppercase tracking-wide font-semibold"
              style={{ color: foundationColor }}
            >
              {foundation}
            </span>
            <span className="flex items-center gap-1.5 text-base text-gray-500 uppercase tracking-wide">
              {vibe} vibe
              {(() => {
                const VibeIcon = getVibeIcon(vibe);
                return <VibeIcon className="w-4 h-4" />;
              })()}
            </span>
          </div>

          <h2 className={`${questionClass} max-h-[280px] overflow-y-auto`}>
            {question}
          </h2>
          {questionId && (
            <p className="text-xs text-gray-300 mt-2 font-mono">
              ID: {questionId}
            </p>
          )}
        </div>

        <div className="flex-grow"></div>

        {/* Card enrichment buttons */}
        {(whyItMatters || hasBook) && (
          <div className="flex-shrink-0 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 mb-4">
            {whyItMatters && onWhyItMattersClick && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onWhyItMattersClick();
                }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-800 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-coral-500/50"
                aria-label="Why this question matters"
              >
                <Lightbulb className="w-4 h-4" />
                <span>Why It Matters</span>
              </button>
            )}
            {hasBook && onBookClick && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onBookClick();
                }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-coral-50 hover:bg-coral-100 text-coral-600 hover:text-coral-700 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-coral-500/50"
                aria-label="View book recommendation"
              >
                <BookOpen className="w-4 h-4" />
                <span>Recommended Read</span>
              </button>
            )}
          </div>
        )}

        <div className="flex-shrink-0 flex items-center justify-center gap-1.5 pb-1">
          <MessageSquareHeart className={iconClass} />
          <p className="text-xs sm:text-sm text-gray-300">RelationFlips™</p>
        </div>
      </div>
    </div>
  );
});

interface CardBackProps {
  foundation: string;
  vibe: string;
  isMobile?: boolean;
  foundationColor: string;
}

const CardBack = memo(function CardBack({
  foundation,
  vibe,
  isMobile,
  foundationColor
}: CardBackProps) {
  // Helper to split "Emotional Intelligence" into two lines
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

  // CONSISTENT SIZING: Mobile-first with larger desktop sizes
  // These sizes match DiscardPile exactly and are consistent within each breakpoint
  const containerClass = isMobile === undefined
    ? "absolute inset-0 w-full h-full rounded-2xl shadow-2xl flex flex-col items-center justify-between px-6 py-6 sm:px-10 sm:py-8"
    : isMobile
      ? "absolute inset-0 w-full h-full rounded-2xl shadow-2xl flex flex-col items-center justify-between px-6 py-6"
      : "absolute inset-0 w-full h-full rounded-2xl shadow-2xl flex flex-col items-center justify-between px-10 py-8";

  // FIXED within breakpoint: w-11 h-11 on mobile, w-16 h-16 on desktop (LARGER)
  const iconClass = isMobile === undefined
    ? "w-11 h-11 sm:w-16 sm:h-16 text-white"
    : isMobile
      ? "w-11 h-11 text-white"
      : "w-16 h-16 text-white";

  // FIXED within breakpoint: text-lg on mobile, text-3xl on desktop (LARGER)
  const foundationClass = isMobile === undefined
    ? "text-lg sm:text-3xl text-white uppercase tracking-wider text-center mb-2 px-2 leading-tight"
    : isMobile
      ? "text-lg text-white uppercase tracking-wider text-center mb-2 px-2 leading-tight"
      : "text-3xl text-white uppercase tracking-wider text-center mb-2 px-2 leading-tight";

  // FIXED within breakpoint: text-xl on mobile, text-3xl on desktop (SMALLER, was text-2xl/text-5xl)
  const vibeClass = isMobile === undefined
    ? "text-xl sm:text-3xl text-white font-normal text-center"
    : isMobile
      ? "text-xl text-white font-normal text-center"
      : "text-3xl text-white font-normal text-center";

  // Footer icon stays small
  const footerIconClass = "w-4 h-4 text-white/60";

  return (
    <div
      className={containerClass}
      style={{
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: 'rotateY(180deg)',
        backgroundColor: foundationColor
      }}
    >
      <div></div>

      <div className="flex flex-col items-center w-full">
        <div className="flex justify-center mb-3">
          <MessageSquareHeart
            className={iconClass}
            strokeWidth={2}
            style={{ filter: 'drop-shadow(0 3px 8px rgba(0, 0, 0, 0.2))' }}
          />
        </div>

        <div className="w-full text-center">
          <h3
            className={foundationClass}
            style={{
              ...montserratFont,
              textShadow: '0 3px 8px rgba(0, 0, 0, 0.2)'
            }}
          >
            {formatFoundation(foundation)}
          </h3>

          <p
            className={vibeClass}
            style={{...vibeFont, textShadow: '0 3px 8px rgba(0, 0, 0, 0.2)', transform: 'rotate(-3deg)'}}
          >
            {vibe}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center gap-1 pb-1">
        <MessageSquareHeart className={footerIconClass} />
        <p className="text-xs text-white/60">RelationFlips™</p>
      </div>
    </div>
  );
});
