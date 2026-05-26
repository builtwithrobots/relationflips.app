// File: components/universal-flip-card/UniversalFlipCard.tsx
// Created: 2024-12-05
// Version: 1.6.0
// Last Version: 1.5.1
// RelationFlips™ - Universal Flip Card Component
// CHANGES v1.6.0: Phase 5.5 follow-up — restore card animations after the
//   Block 4 swipe regression. Horizontal swipe is now hosted on the same
//   motion wrapper that owns the entry/exit translate, so 3D perspective and
//   pointer events for the flip click stay intact. Driven by new optional
//   onSwipeLeft / onSwipeRight / swipeEnabled props.
// CHANGE: Removed "vibe" text from vibe indicator, now shows only vibe level + icon

'use client';

import { memo, useEffect, useState, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Pacifico } from 'next/font/google';
import { MessageSquareHeart, ArrowLeft, ArrowRight, Snowflake, Zap, Flame, Lightbulb, BookOpen, Shield, ShieldCheck, Target, Award, Heart, Sparkles, Smile, Telescope, Eye, HeartHandshake, Compass, MessageCircle } from 'lucide-react';
import type { UniversalCardProps, CardAnimationState } from './types';
import { getFoundationColor } from './config/foundations';
import { ANIMATION_CONFIG, EASE_OUT_QUART } from './config/animations';
import { DEFAULT_EXPORT_CONFIG, mergeStyling, type StylingConfiguration } from '@/lib/animation-theme/export-schema';
import {
  getCardFrontContainerStyle,
  getCardBackContainerStyle,
  getHeaderBarStyle,
  getQuestionStyle,
  getFoundationFrontStyle,
  getFoundationBackStyle,
  getVibeFrontStyle,
  getVibeBackStyle,
  getLogoIconSize,
  getVibeIconSize,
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

// Get the correct Lucide icon for each vibe level
const getVibeIcon = (vibe: string) => {
  const vibeIcons: Record<string, typeof Snowflake> = {
    chill: Snowflake,
    bold: Zap,
    wild: Flame
  };
  return vibeIcons[vibe.toLowerCase()] || Snowflake;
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

export const UniversalFlipCard = memo(function UniversalFlipCard({
  question,
  foundation,
  vibe,
  questionId,
  participantNames,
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
  onSwipeLeft,
  onSwipeRight,
  swipeEnabled = false,
  onWhyItMattersClick,
  onBookClick,
  className = '',
  animationOverrides,
  stylingOverrides
}: UniversalCardProps) {
  const foundationColor = getFoundationColor(foundation);
  const isExiting = animationState === 'exiting';

  // Merge styling overrides with defaults
  const styling = mergeStyling(DEFAULT_EXPORT_CONFIG.styling, stylingOverrides);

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
        // Swipe-to-navigate. Drag lives on the SAME wrapper that owns the
        // entry/exit translate so the inner CardInner keeps its 3D perspective
        // and its click handler. Disabling drag (false) leaves pointer events
        // unmodified — the previous external wrapper broke both.
        drag={swipeEnabled && (onSwipeLeft || onSwipeRight) ? 'x' : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.18}
        dragMomentum={false}
        onDragEnd={(_, info) => {
          if (!swipeEnabled) return;
          const passed =
            Math.abs(info.offset.x) > 100 || Math.abs(info.velocity.x) > 500;
          if (!passed) return;
          if (info.offset.x < 0) {
            onSwipeLeft?.();
          } else {
            onSwipeRight?.();
          }
        }}
      >
          <CardInner
            question={question}
            foundation={foundation}
            vibe={vibe}
            questionId={questionId}
            participantNames={participantNames}
            whyItMatters={whyItMatters}
            hasBook={hasBook}
            isMobile={isMobile}
            rotateY={cardRotation}
            isExiting={isExiting}
            foundationColor={foundationColor}
            animConfig={animConfig}
            prefersReducedMotion={prefersReducedMotion ?? false}
            styling={styling}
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
  participantNames?: string[];
  whyItMatters?: string | null;
  hasBook?: boolean;
  isMobile?: boolean;
  rotateY: number;
  isExiting: boolean;
  foundationColor: string;
  animConfig: typeof ANIMATION_CONFIG;
  prefersReducedMotion: boolean;
  styling: StylingConfiguration;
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
  participantNames,
  whyItMatters,
  hasBook,
  isMobile,
  rotateY,
  isExiting,
  foundationColor,
  animConfig,
  prefersReducedMotion,
  styling,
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
          styling={styling}
          onWhyItMattersClick={onWhyItMattersClick}
          onBookClick={onBookClick}
        />

        <CardBack
          foundation={foundation}
          vibe={vibe}
          isMobile={isMobile}
          foundationColor={foundationColor}
          styling={styling}
          participantNames={participantNames}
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
  styling: StylingConfiguration;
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
  styling,
  onWhyItMattersClick,
  onBookClick
}: CardFaceProps) {
  // Styling: Use configuration from export schema (with overrides if provided)
  const headerBarStyle = getHeaderBarStyle(styling, isMobile, foundationColor);
  const containerStyle = getCardFrontContainerStyle(styling, isMobile);
  const questionStyle = getQuestionStyle(styling, isMobile);
  const foundationStyle = getFoundationFrontStyle(styling, foundationColor);
  const vibeStyle = getVibeFrontStyle(styling);
  const vibeIconSize = getVibeIconSize(styling, isMobile);

  // Keep basic layout classes (flexbox, spacing) that don't conflict with style config
  const headerMarginClass = isMobile === undefined ? "flex-shrink-0 mb-4 sm:mb-5" : "flex-shrink-0 mb-4";
  const metaMarginClass = isMobile === undefined ? "flex items-center justify-between mb-3 sm:mb-4" : "flex items-center justify-between mb-3";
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
      {/* Header color bar - taller with subtle bottom drop shadow */}
      <div
        style={{
          ...headerBarStyle,
          height: isMobile ? '10px' : '12px',
          boxShadow: '0 3px 6px rgba(0,0,0,0.08)'
        }}
      />

      <div style={{ ...containerStyle, paddingTop: isMobile ? '12px' : '14px', paddingBottom: '20px' }}>
        <div className={headerMarginClass}>
          <div className="flex items-center justify-between mb-5 sm:mb-6">
            <span
              className="uppercase tracking-wide font-semibold"
              style={{ ...foundationStyle, fontSize: isMobile ? '14px' : '16px' }}
            >
              {foundation.replace(/_/g, ' ')}
            </span>
            <span
              className="flex items-center gap-1 uppercase tracking-wide"
              style={{ ...vibeStyle, fontSize: isMobile ? '14px' : '16px' }}
            >
              {vibe}
              {(() => {
                const VibeIcon = getVibeIcon(vibe);
                return <VibeIcon style={{ width: '16px', height: '16px' }} />;
              })()}
            </span>
          </div>

          <h2 className="max-h-[360px] overflow-y-auto px-3" style={questionStyle}>
            {question}
          </h2>
          {questionId && (
            <p className="text-xs text-gray-300 mt-2 font-mono">
              ID: {questionId}
            </p>
          )}
        </div>

        <div className="flex-grow"></div>

        {/* Card enrichment buttons - icon only */}
        {(whyItMatters || hasBook) && (
          <div className="flex-shrink-0 flex items-center justify-center gap-3 mb-4">
            {whyItMatters && onWhyItMattersClick && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onWhyItMattersClick();
                }}
                className="w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-800 flex items-center justify-center transition-all border-2 border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-coral-500/50"
                aria-label="Why this question matters"
                title="Why It Matters"
              >
                <Lightbulb className="w-5 h-5" />
              </button>
            )}
            {hasBook && onBookClick && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onBookClick();
                }}
                className="w-12 h-12 rounded-full bg-coral-50 hover:bg-coral-100 text-coral-600 hover:text-coral-700 flex items-center justify-center transition-all border-2 border-coral-200 hover:border-coral-300 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-coral-500/50"
                aria-label="View book recommendation"
                title="Recommended Read"
              >
                <BookOpen className="w-5 h-5" />
              </button>
            )}
          </div>
        )}

        <div className="flex-shrink-0 flex items-center justify-center gap-1 pb-2">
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
  styling: StylingConfiguration;
  participantNames?: string[];
}

const CardBack = memo(function CardBack({
  foundation,
  vibe,
  isMobile,
  foundationColor,
  styling,
  participantNames
}: CardBackProps) {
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

  // Styling: Use configuration from export schema (with overrides if provided)
  const containerStyle = getCardBackContainerStyle(styling, isMobile, foundationColor);
  const logoIconSize = getLogoIconSize(styling, isMobile);
  const logoIconStyle = getLogoIconStyle(styling);
  const foundationStyle = getFoundationBackStyle(styling, isMobile);
  const vibeStyle = getVibeBackStyle(styling, isMobile);

  // Footer icon stays small
  const footerIconClass = "w-4 h-4 text-white/60";

  return (
    <div
      className="absolute inset-0 w-full h-full rounded-2xl shadow-2xl flex flex-col justify-between"
      style={{
        ...containerStyle,
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: 'rotateY(180deg)',
        padding: '20px'
      }}
    >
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

      {/* Bottom Section - RelationFlips Branding */}
      <div className="flex items-center justify-center gap-1 pb-2">
        <MessageSquareHeart className={footerIconClass} />
        <p className="text-xs text-white/60">RelationFlips™</p>
      </div>
    </div>
  );
});
