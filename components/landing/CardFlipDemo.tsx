// File: components/landing/CardFlipDemo.tsx
// Created: 2026-01-25
// Version: 1.0.0
// RelationFlips™ - Landing Page Card Flip Demo
// Purpose: Interactive card flip demonstration for hero section

'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { MessageSquareHeart } from 'lucide-react';
import { CardSystem } from '@/lib/card-system';
import type { DisplayCard } from '@/app/(features)/flip-session/types';

interface CardFlipDemoProps {
  className?: string;
}

// Demo cards for landing page
const DEMO_CARDS: DisplayCard[] = [
  {
    id: '1',
    question: 'What moment in our relationship are you most grateful for?',
    foundation: 'Communication',
    vibe: 'chill',
  },
  {
    id: '2',
    question: 'How can we make date nights more intentional?',
    foundation: 'Playfulness',
    vibe: 'bold',
  },
  {
    id: '3',
    question: 'What does feeling safe together mean to you?',
    foundation: 'Safety',
    vibe: 'chill',
  },
];

export function CardFlipDemo({ className = '' }: CardFlipDemoProps) {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentCard = DEMO_CARDS[currentCardIndex];
  const foundationColor = CardSystem.getFoundationColor(currentCard.foundation);

  // Auto-flip and cycle cards
  useEffect(() => {
    const flipTimer = setTimeout(() => {
      setRotateY(180);
      setIsFlipped(true);
    }, 2000); // Show front for 2s

    const cycleTimer = setTimeout(() => {
      setRotateY(0);
      setIsFlipped(false);
      setCurrentCardIndex((prev) => (prev + 1) % DEMO_CARDS.length);
    }, 4500); // Show back for 2.5s, then cycle

    return () => {
      clearTimeout(flipTimer);
      clearTimeout(cycleTimer);
    };
  }, [currentCardIndex]);

  // Manual flip on click
  const handleFlip = useCallback(() => {
    setRotateY((prev) => (prev === 0 ? 180 : 0));
    setIsFlipped((prev) => !prev);
  }, []);

  return (
    <div className={`relative ${className}`}>
      {/* Card Container */}
      <div
        style={{ perspective: CardSystem.styles.perspective }}
        className="w-full h-full max-w-[320px] md:max-w-[380px] mx-auto"
      >
        <motion.div
          className="relative w-full h-[420px] md:h-[500px] cursor-pointer"
          style={{
            transformStyle: 'preserve-3d',
          }}
          animate={{ rotateY }}
          transition={{
            duration: CardSystem.animations.flip.duration,
            ease: CardSystem.animations.flip.ease,
          }}
          onClick={handleFlip}
        >
          {/* FRONT OF CARD */}
          <div
            className={`absolute inset-0 w-full h-full bg-white ${CardSystem.styles.borderRadius} ${CardSystem.styles.shadow} overflow-hidden`}
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(0deg)',
            }}
          >
            {/* Foundation Color Bar */}
            <div
              className="h-4"
              style={{ backgroundColor: foundationColor }}
            />

            {/* Card Content */}
            <div className="flex flex-col h-full p-8 pt-4">
              {/* Header */}
              <div className="flex-shrink-0 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="text-sm font-semibold uppercase tracking-wide"
                    style={{ color: foundationColor }}
                  >
                    {currentCard.foundation}
                  </span>
                  <span className="text-sm text-gray-500 uppercase tracking-wide">
                    {currentCard.vibe} vibe
                  </span>
                </div>

                {/* Question Text */}
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
                  {currentCard.question}
                </h2>
              </div>

              {/* Bottom Branding */}
              <div className="flex-grow"></div>
              <div className="flex-shrink-0 flex items-center justify-center gap-1 pb-2">
                <MessageSquareHeart className="w-5 h-5 text-gray-300" />
                <p className="text-sm text-gray-300">RelationFlips™</p>
              </div>
            </div>
          </div>

          {/* BACK OF CARD */}
          <div
            className={`absolute inset-0 w-full h-full ${CardSystem.styles.borderRadius} ${CardSystem.styles.shadow} flex flex-col items-center justify-between p-8`}
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              backgroundColor: foundationColor,
            }}
          >
            {/* Spacer */}
            <div></div>

            {/* Center Content */}
            <div className="flex flex-col items-center">
              {/* Foundation Icon */}
              <div className="flex justify-center mb-4">
                <MessageSquareHeart
                  className="w-16 h-16 text-white"
                  strokeWidth={2}
                  style={{ filter: 'drop-shadow(0 3px 8px rgba(0, 0, 0, 0.2))' }}
                />
              </div>

              {/* Foundation Name */}
              <h3
                className="text-3xl md:text-4xl text-white uppercase tracking-wider text-center mb-2 font-extrabold"
                style={{
                  textShadow: '0 3px 8px rgba(0, 0, 0, 0.2)',
                }}
              >
                {currentCard.foundation.includes(' ') ? (
                  <>
                    {currentCard.foundation.split(' ')[0]}
                    <br />
                    {currentCard.foundation.split(' ').slice(1).join(' ')}
                  </>
                ) : (
                  currentCard.foundation
                )}
              </h3>

              {/* Vibe Text */}
              <p
                className="text-3xl md:text-4xl text-white text-right"
                style={{
                  fontFamily: 'Pacifico, cursive',
                  textShadow: '0 4px 12px rgba(0,0,0,0.25)',
                }}
              >
                {currentCard.vibe}
              </p>
            </div>

            {/* Bottom Branding */}
            <div className="flex items-center justify-center gap-1 pb-2">
              <MessageSquareHeart className="w-5 h-5 text-white/60" />
              <p className="text-sm text-white/60">RelationFlips™</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Click hint */}
      <motion.div
        className="text-center mt-4 text-sm text-gray-500"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Click card to flip manually
      </motion.div>
    </div>
  );
}
