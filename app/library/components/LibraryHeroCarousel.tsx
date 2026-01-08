// File: app/library/components/LibraryHeroCarousel.tsx
// Created: 2026-01-07
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Library Hero Carousel (Right Side Only)
// CHANGES v1.1.0: Refactored to be right-side book display only, not full hero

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
      className="space-y-6"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Book Display */}
      <div 
        className={`transition-opacity duration-500 ${
          isTransitioning ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {/* Book Cover */}
        <div className="relative mb-6">
          <div className="relative w-full max-w-[400px] mx-auto lg:mx-0">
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

        {/* Book Info */}
        <div className="space-y-4">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              {currentBook.title}
            </h3>
            <p className="text-lg text-gray-600">
              by {currentBook.author}
            </p>
          </div>

          {/* Rating */}
          {currentBook.rating && (
            <div className="flex items-center gap-2">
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

          {/* CTA Button */}
          <a
            href={amazonUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-block
              rounded-full bg-gradient-to-r from-coral-500 to-coral-600 
              px-6 py-3 text-sm font-semibold text-white shadow-lg 
              hover:from-coral-600 hover:to-coral-700 
              transition-all duration-200
            "
            onClick={(e) => e.stopPropagation()}
          >
            Buy on Amazon
          </a>

          {/* Badges */}
          <div className="flex flex-wrap gap-2">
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
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="flex items-center justify-center gap-4">
        <button
          onClick={goToPrevious}
          className="
            p-2 rounded-full bg-white/80 backdrop-blur-sm 
            border border-gray-200 shadow-md
            hover:bg-white hover:shadow-lg
            transition-all duration-200
          "
          aria-label="Previous book"
        >
          <ChevronLeft className="w-5 h-5 text-gray-900" />
        </button>

        <button
          onClick={() => setIsPaused((prev) => !prev)}
          className="
            p-2 rounded-full bg-white/80 backdrop-blur-sm 
            border border-gray-200 shadow-md
            hover:bg-white hover:shadow-lg
            transition-all duration-200
          "
          aria-label={isPaused ? 'Resume rotation' : 'Pause rotation'}
        >
          {isPaused ? (
            <Play className="w-5 h-5 text-gray-900" />
          ) : (
            <Pause className="w-5 h-5 text-gray-900" />
          )}
        </button>

        <button
          onClick={goToNext}
          className="
            p-2 rounded-full bg-white/80 backdrop-blur-sm 
            border border-gray-200 shadow-md
            hover:bg-white hover:shadow-lg
            transition-all duration-200
          "
          aria-label="Next book"
        >
          <ChevronRight className="w-5 h-5 text-gray-900" />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="max-w-sm mx-auto">
        <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-coral-500 to-coral-600 transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs text-gray-500 text-center mt-2">
          Book {currentIndex + 1} of {shuffledBooks.length}
        </p>
      </div>
    </div>
  );
}
