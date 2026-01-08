// File: app/library/components/LibraryHeroCarousel.tsx
// Created: 2026-01-07
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Library Hero Carousel
// CHANGES v1.0.0: Initial creation - auto-rotating book showcase with manual controls

'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Star } from 'lucide-react';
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
  const amazonUrl = currentBook ? `https://www.amazon.com/dp/${currentBook.asin}?tag=YOUR_AFFILIATE_TAG` : '';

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
      className="relative isolate overflow-hidden bg-gradient-to-br from-peach-50 via-coral-50 to-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Book Cover */}
          <div 
            className={`relative flex justify-center transition-opacity duration-500 ${
              isTransitioning ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <div className="relative w-full max-w-[320px]">
              {currentBook.cover_image_url ? (
                <img
                  src={currentBook.cover_image_url}
                  alt={`${currentBook.title} by ${currentBook.author}`}
                  className="w-full aspect-[2/3] object-cover rounded-2xl shadow-2xl"
                />
              ) : (
                <div className="w-full aspect-[2/3] bg-coral-500 rounded-2xl shadow-2xl flex items-center justify-center p-8">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-white mb-4">{currentBook.title}</h3>
                    <p className="text-white/90">{currentBook.author}</p>
                  </div>
                </div>
              )}

              {/* Pause Indicator */}
              {isPaused && (
                <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm rounded-full p-3">
                  <Pause className="w-5 h-5 text-white" />
                </div>
              )}
            </div>
          </div>

          {/* Right: Book Details */}
          <div 
            className={`space-y-6 transition-opacity duration-500 ${
              isTransitioning ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl mb-4">
                {currentBook.title}
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                by {currentBook.author}
              </p>
            </div>

            {/* Description */}
            <p className="text-lg leading-8 text-gray-700">
              {currentBook.why_it_matters || currentBook.summary || 'A valuable addition to your relationship library.'}
            </p>

            {/* Rating */}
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
                <span className="text-sm text-gray-600">
                  {currentBook.rating}/5
                  {currentBook.review_count && ` · ${currentBook.review_count.toLocaleString()} reviews`}
                </span>
              </div>
            )}

            {/* CTA Button */}
            <div className="pt-4">
              <a
                href={amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-block
                  rounded-full bg-gradient-to-r from-coral-500 to-coral-600 
                  px-8 py-4 text-base font-semibold text-white shadow-lg 
                  hover:from-coral-600 hover:to-coral-700 
                  transition-all duration-200
                "
                onClick={(e) => e.stopPropagation()} // Prevent carousel pause
              >
                Buy on Amazon
              </a>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              {foundation && (
                <Badge variant="foundation">
                  {foundation.name}
                </Badge>
              )}
              {currentBook.audible_available && (
                <Badge variant="success">
                  Audible Available
                </Badge>
              )}
              {currentBook.vibe_level && (
                <Badge variant="vibe">
                  {currentBook.vibe_level}
                </Badge>
              )}
              {currentBook.micro_journey_tags && currentBook.micro_journey_tags.length > 0 && (
                <Badge variant="tag">
                  {currentBook.micro_journey_tags[0]}
                </Badge>
              )}
            </div>

            {/* Carousel Stats */}
            <p className="text-sm text-gray-500 pt-4">
              Book {currentIndex + 1} of {shuffledBooks.length}
            </p>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-center gap-4 mt-12">
          <button
            onClick={goToPrevious}
            className="
              p-3 rounded-full bg-white/80 backdrop-blur-sm 
              border border-gray-200 shadow-lg
              hover:bg-white hover:shadow-xl
              transition-all duration-200
            "
            aria-label="Previous book"
          >
            <ChevronLeft className="w-6 h-6 text-gray-900" />
          </button>

          <button
            onClick={() => setIsPaused((prev) => !prev)}
            className="
              p-3 rounded-full bg-white/80 backdrop-blur-sm 
              border border-gray-200 shadow-lg
              hover:bg-white hover:shadow-xl
              transition-all duration-200
            "
            aria-label={isPaused ? 'Resume rotation' : 'Pause rotation'}
          >
            {isPaused ? (
              <Play className="w-6 h-6 text-gray-900" />
            ) : (
              <Pause className="w-6 h-6 text-gray-900" />
            )}
          </button>

          <button
            onClick={goToNext}
            className="
              p-3 rounded-full bg-white/80 backdrop-blur-sm 
              border border-gray-200 shadow-lg
              hover:bg-white hover:shadow-xl
              transition-all duration-200
            "
            aria-label="Next book"
          >
            <ChevronRight className="w-6 h-6 text-gray-900" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="mt-6 max-w-md mx-auto">
          <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-coral-500 to-coral-600 transition-all duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
