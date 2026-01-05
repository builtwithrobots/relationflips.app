// File: components/library/BookCard.tsx
// Created: 2026-01-05
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Reusable Book Card with Locked/Unlocked States
// CHANGES v1.0.0: Initial mobile-first component with affiliate links

'use client';

import React, { useState } from 'react';
import { Lock, Unlock, Star, Sparkles } from 'lucide-react';
import type { BookWithUnlockStatus } from '@/lib/books/types';

interface BookCardProps {
  book: BookWithUnlockStatus;
  isHero?: boolean;
  onUnlock?: (bookId: string) => void;
  showReaderCount?: boolean;
}

export function BookCard({ book, isHero = false, onUnlock, showReaderCount = true }: BookCardProps) {
  const [hover, setHover] = useState(false);

  const amazonUrl = `https://www.amazon.com/dp/${book.asin}?tag=YOUR_AFFILIATE_TAG`;

  return (
    <div 
      className="relative group"
      style={{
        width: isHero ? '100%' : '160px',
        flexShrink: 0
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* Book Cover */}
      <div className={`
        relative overflow-hidden rounded-lg shadow-lg
        transition-all duration-300
        ${hover ? 'scale-105 shadow-xl' : ''}
        ${isHero ? 'aspect-[3/4]' : 'aspect-[2/3]'}
      `}>
        {book.cover_image_url ? (
          <img 
            src={book.cover_image_url}
            alt={`${book.title} by ${book.author}`}
            className={`
              w-full h-full object-cover
              ${!book.isUnlocked ? 'grayscale opacity-60' : ''}
            `}
          />
        ) : (
          <div 
            className={`
              w-full h-full flex flex-col items-center justify-center p-4
              ${!book.isUnlocked ? 'bg-gray-300' : 'bg-coral-500'}
            `}
          >
            <h3 className="font-bold text-white text-center text-sm line-clamp-3">
              {book.title}
            </h3>
            <p className="text-white/90 text-xs mt-2">
              {book.author}
            </p>
          </div>
        )}

        {/* Lock Overlay */}
        {!book.isUnlocked && (
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center">
            <Lock className="w-12 h-12 text-white" />
          </div>
        )}

        {/* Unlock Badge (Hero Only) */}
        {book.isUnlocked && isHero && (
          <div className="
            absolute top-4 right-4 
            bg-green-500 text-white 
            px-3 py-1 rounded-full 
            flex items-center gap-2
            shadow-lg
            animate-bounce
          ">
            <Unlock className="w-4 h-4" />
            <span className="text-sm font-semibold">UNLOCKED</span>
          </div>
        )}

        {/* Hover CTA - Desktop */}
        {hover && (
          <div className="
            absolute inset-0 
            bg-gradient-to-t from-black/80 to-transparent
            flex items-end justify-center pb-6
          ">
            {book.isUnlocked ? (
              <a 
                href={amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  bg-white text-gray-900 
                  px-6 py-3 rounded-full 
                  font-semibold text-sm
                  hover:bg-gray-100 transition-colors
                "
              >
                View on Amazon →
              </a>
            ) : (
              <button
                onClick={() => onUnlock?.(book.id)}
                className="
                  bg-coral-500 text-white 
                  px-6 py-3 rounded-full 
                  font-semibold text-sm
                  hover:bg-coral-600 transition-colors
                  flex items-center gap-2
                "
              >
                <Sparkles className="w-4 h-4" />
                Unlock Book
              </button>
            )}
          </div>
        )}

        {/* Mobile Touch CTA - Always Visible on Locked Books */}
        {!book.isUnlocked && !hover && (
          <div className="
            absolute bottom-2 left-2 right-2
            md:hidden
          ">
            <button
              onClick={() => onUnlock?.(book.id)}
              className="
                w-full bg-coral-500 text-white 
                px-4 py-2 rounded-full 
                font-semibold text-xs
                flex items-center justify-center gap-2
                min-h-[44px]
              "
            >
              <Unlock className="w-3 h-3" />
              Unlock
            </button>
          </div>
        )}
      </div>

      {/* Book Info */}
      {!isHero && (
        <div className="mt-2">
          <h4 className="font-semibold text-sm line-clamp-2 text-gray-900">
            {book.title}
          </h4>
          <p className="text-xs text-gray-600 truncate">
            {book.author}
          </p>
          
          {/* Rating */}
          {book.rating && (
            <div className="flex items-center gap-1 mt-1">
              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              <span className="text-xs font-medium">{book.rating}</span>
            </div>
          )}

          {/* Reader Count */}
          {showReaderCount && book.readerCount && (
            <p className="text-xs text-gray-500 mt-1">
              {book.readerCount} couples reading
            </p>
          )}
        </div>
      )}
    </div>
  );
}
