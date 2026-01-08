// File: app/library/components/LibraryHeroCarousel.tsx
// Created: 2026-01-07
// Version: 3.3.0
// Last Version: 3.2.0
// RelationFlips™ - Library Hero Carousel - Absolute Fixed Sizing
// CHANGES v3.3.0: Enforced absolute fixed sizing with inline styles, flex-shrink-0/grow-0, max-w/h-full on images - containers NEVER vary regardless of book art

'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Pause, Star } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import type { FoundationBook } from '@/lib/books/types';
import { getFoundationById } from '@/lib/constants/foundations';

interface LibraryHeroCarouselProps {
  books: FoundationBook[];
}

// Shuffle array using Fisher-Yates algorithm
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function LibraryHeroCarousel({ books }: LibraryHeroCarouselProps) {
  const [shuffledBooks] = useState(() => shuffleArray(books));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const ROTATION_INTERVAL = 8000; // 8 seconds
  const PROGRESS_UPDATE_INTERVAL = 50; // Update progress bar every 50ms

  const currentBook = shuffledBooks[currentIndex];
  const foundation = getFoundationById(currentBook?.foundation);

  // Navigate to next/previous book
  const goToNext = useCallback(() => {
    setIsTransitioning(true);
    setProgress(0);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % shuffledBooks.length);
      setIsTransitioning(false);
    }, 500);
  }, [shuffledBooks.length]);

  const goToPrevious = useCallback(() => {
    setIsTransitioning(true);
    setProgress(0);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + shuffledBooks.length) % shuffledBooks.length);
      setIsTransitioning(false);
    }, 500);
  }, [shuffledBooks.length]);

  // Auto-rotation effect
  useEffect(() => {
    if (isPaused || isTransitioning) return;

    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          goToNext();
          return 0;
        }
        return prev + (100 / (ROTATION_INTERVAL / PROGRESS_UPDATE_INTERVAL));
      });
    }, PROGRESS_UPDATE_INTERVAL);

    return () => clearInterval(progressTimer);
  }, [isPaused, isTransitioning, goToNext]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToPrevious();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToNext();
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsPaused((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNext, goToPrevious]);

  if (!currentBook) return null;

  return (
    <div 
      className="bg-white rounded-2xl shadow-2xl p-4 md:p-6 border border-gray-200 ring-1 ring-gray-100"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Book Display with Slide Animation - Responsive Layout */}
      <div 
        className={`transition-all duration-500 ${
          isTransitioning 
            ? 'opacity-0 translate-x-8' 
            : 'opacity-100 translate-x-0'
        }`}
      >
        {/* MOBILE: Vertical Stack (<768px) */}
        <div className="md:hidden flex flex-col items-center gap-4">
          {/* Book Cover - Mobile - FIXED SIZE ALWAYS */}
          <div className="relative flex-shrink-0 flex-grow-0" style={{ width: '280px', height: '373px' }}>
            <div className="w-full h-full bg-gray-50 rounded-lg overflow-hidden flex items-center justify-center">
              {currentBook.cover_image_url ? (
                <img
                  src={currentBook.cover_image_url}
                  alt={`${currentBook.title} by ${currentBook.author}`}
                  className="max-w-full max-h-full w-auto h-auto object-contain"
                />
              ) : (
                <div className="w-full h-full bg-coral-500 flex items-center justify-center p-4">
                  <div className="text-center">
                    <h3 className="text-base font-bold text-white mb-2">{currentBook.title}</h3>
                    <p className="text-white/90 text-xs">{currentBook.author}</p>
                  </div>
                </div>
              )}

              {/* Pause Indicator */}
              {isPaused && (
                <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm rounded-full p-1.5 z-10">
                  <Pause className="w-3 h-3 text-white" />
                </div>
              )}
            </div>
          </div>

          {/* Book Info - Mobile (No Summary) */}
          <div className="w-full max-w-[280px] space-y-3">
            <div>
              <h3 className="text-xl font-bold text-gray-900 leading-tight text-center">
                {currentBook.title}
              </h3>
              <p className="text-sm text-gray-600 mt-1 text-center">
                by {currentBook.author}
              </p>
            </div>

            {/* Rating - Mobile */}
            {currentBook.rating && (
              <div className="flex items-center justify-center gap-2">
                <div className="flex items-center">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(currentBook.rating || 0)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  {currentBook.rating}/5
                </span>
              </div>
            )}

            {/* Badges - Mobile (Centered) */}
            <div className="flex justify-center gap-1.5 flex-wrap">
              {foundation && (
                <Badge variant="foundation">
                  {foundation.name}
                </Badge>
              )}
              {currentBook.vibe_level && (
                <Badge variant="vibe">
                  {currentBook.vibe_level}
                </Badge>
              )}
              {currentBook.micro_journey_tags?.[0] && (
                <Badge variant="tag">
                  {currentBook.micro_journey_tags[0]}
                </Badge>
              )}
            </div>
          </div>
        </div>

        {/* DESKTOP/TABLET: Side-by-Side (≥768px) - FIXED SIZE ALWAYS */}
        <div className="hidden md:grid md:grid-cols-2 md:gap-8 md:items-start">
          {/* Book Cover - Desktop - FIXED SIZE ALWAYS */}
          <div className="flex items-start justify-center flex-shrink-0 flex-grow-0">
            <div className="relative flex-shrink-0 flex-grow-0" style={{ width: '360px', height: '420px' }}>
              <div className="w-full h-full bg-gray-50 rounded-lg overflow-hidden flex items-center justify-center">
                {currentBook.cover_image_url ? (
                  <img
                    src={currentBook.cover_image_url}
                    alt={`${currentBook.title} by ${currentBook.author}`}
                    className="max-w-full max-h-full w-auto h-auto object-contain"
                  />
                ) : (
                  <div className="w-full h-full bg-coral-500 flex items-center justify-center p-6">
                    <div className="text-center">
                      <h3 className="text-lg font-bold text-white mb-2">{currentBook.title}</h3>
                      <p className="text-white/90 text-sm">{currentBook.author}</p>
                    </div>
                  </div>
                )}

                {/* Pause Indicator */}
                {isPaused && (
                  <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm rounded-full p-1.5 z-10">
                    <Pause className="w-3 h-3 text-white" />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Book Info - Desktop (No Summary, Just Metadata) - Top Aligned */}
          <div className="flex flex-col space-y-4">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 leading-tight">
                {currentBook.title}
              </h3>
              <p className="text-base text-gray-600 mt-2">
                by {currentBook.author}
              </p>
            </div>

            {/* Rating - Desktop */}
            {currentBook.rating && (
              <div className="flex items-center gap-2">
                <div className="flex items-center">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(currentBook.rating || 0)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-base text-gray-600">
                  {currentBook.rating}/5
                  {currentBook.review_count && ` · ${currentBook.review_count.toLocaleString()} reviews`}
                </span>
              </div>
            )}

            {/* Badges - Desktop */}
            <div className="flex gap-2 flex-wrap">
              {foundation && (
                <Badge variant="foundation">
                  {foundation.name}
                </Badge>
              )}
              {currentBook.vibe_level && (
                <Badge variant="vibe">
                  {currentBook.vibe_level}
                </Badge>
              )}
              {currentBook.micro_journey_tags?.[0] && (
                <Badge variant="tag">
                  {currentBook.micro_journey_tags[0]}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
