// File: app/library/components/LibraryHeroCarousel.tsx
// Created: 2026-01-07
// Version: 2.3.1
// Last Version: 2.3.0
// RelationFlips™ - Library Hero Carousel - Fixed Book Sizes
// CHANGES v2.3.1: All books now use fixed 380px height container with object-contain, ensuring identical sizing with no distortion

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
      className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 h-[455px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Book Display with Slide Animation - Internal Grid Layout */}
      <div 
        className={`h-full transition-all duration-500 ${
          isTransitioning 
            ? 'opacity-0 translate-x-8' 
            : 'opacity-100 translate-x-0'
        }`}
      >
        <div className="grid grid-cols-5 gap-6 h-full">
          {/* LEFT: Book Cover (3 cols) - Fixed Size Container, No Distortion */}
          <div className="col-span-3">
            <div className="relative w-full h-[380px] flex items-start justify-start">
              {currentBook.cover_image_url ? (
                <div className="w-full h-full flex items-start justify-start">
                  <img
                    src={currentBook.cover_image_url}
                    alt={`${currentBook.title} by ${currentBook.author}`}
                    className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg shadow-lg"
                  />
                </div>
              ) : (
                <div className="w-full h-full bg-coral-500 rounded-lg shadow-lg flex items-center justify-center p-4">
                  <div className="text-center">
                    <h3 className="text-base font-bold text-white mb-2">{currentBook.title}</h3>
                    <p className="text-white/90 text-xs">{currentBook.author}</p>
                  </div>
                </div>
              )}

              {/* Pause Indicator */}
              {isPaused && (
                <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm rounded-full p-1.5">
                  <Pause className="w-3 h-3 text-white" />
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Book Info (2 cols) - Narrower */}
          <div className="col-span-2 flex flex-col h-full min-h-0">
            {/* Title & Author - Fixed */}
            <div className="flex-shrink-0">
              <h3 className="text-xl font-bold text-gray-900 leading-tight">
                {currentBook.title}
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                by {currentBook.author}
              </p>
            </div>

            {/* Rating - Fixed */}
            {currentBook.rating && (
              <div className="flex items-center gap-2 mt-3 flex-shrink-0">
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
                  {currentBook.review_count && ` · ${currentBook.review_count.toLocaleString()} reviews`}
                </span>
              </div>
            )}

            {/* Book Summary - Scrollable, Complete Text */}
            {(currentBook.why_it_matters || currentBook.summary) && (
              <div className="mt-3 overflow-y-auto flex-1 min-h-0 pr-2">
                <p className="text-sm text-gray-700 leading-relaxed">
                  {currentBook.why_it_matters || currentBook.summary}
                </p>
              </div>
            )}

            {/* Badges - Max 3: Foundation, Vibe, 1 Custom Tag */}
            <div className="flex gap-1.5 mt-4 pt-3 border-t border-gray-100 flex-shrink-0">
              <div className="flex gap-1.5 flex-nowrap">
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
    </div>
  );
}
