// File: components/library/BookCard.tsx
// Created: 2026-01-05
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Enhanced Book Card with Reading List Integration
// CHANGES v2.0.0: Added reading list states, improved mobile UX, loading states, error handling

'use client';

import React, { useState } from 'react';
import { Lock, Unlock, Star, Sparkles, BookmarkPlus, BookmarkCheck, CheckCircle } from 'lucide-react';
import type { BookWithUnlockStatus } from '@/lib/books/types';

interface BookCardProps {
  book: BookWithUnlockStatus;
  isHero?: boolean;
  onUnlock?: (bookId: string) => void;
  onAddToReadingList?: (bookId: string) => Promise<void>;
  onRemoveFromReadingList?: (bookId: string) => Promise<void>;
  onMarkCompleted?: (bookId: string) => Promise<void>;
  showReaderCount?: boolean;
}

export function BookCard({ 
  book, 
  isHero = false, 
  onUnlock,
  onAddToReadingList,
  onRemoveFromReadingList,
  onMarkCompleted,
  showReaderCount = true 
}: BookCardProps) {
  const [hover, setHover] = useState(false);
  const [isLoadingAction, setIsLoadingAction] = useState(false);

  const amazonUrl = `https://www.amazon.com/dp/${book.asin}?tag=YOUR_AFFILIATE_TAG`;

  // Determine reading state
  const isInReadingList = book.isUnlocked && book.hasStartedReading && !book.hasCompleted;
  const isCompleted = book.hasCompleted;
  const isToRead = book.isUnlocked && !book.hasStartedReading && !book.hasCompleted;

  // Handle reading list actions
  const handleReadingListToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isLoadingAction) return;
    
    setIsLoadingAction(true);
    try {
      if (isInReadingList) {
        await onRemoveFromReadingList?.(book.id);
      } else {
        await onAddToReadingList?.(book.id);
      }
    } catch (error) {
      console.error('Reading list action failed:', error);
    } finally {
      setIsLoadingAction(false);
    }
  };

  const handleMarkCompleted = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isLoadingAction) return;
    
    setIsLoadingAction(true);
    try {
      await onMarkCompleted?.(book.id);
    } catch (error) {
      console.error('Mark completed action failed:', error);
    } finally {
      setIsLoadingAction(false);
    }
  };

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
              ${isCompleted ? 'opacity-75' : ''}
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

        {/* Status Badges */}
        {book.isUnlocked && (
          <>
            {/* Completed Badge */}
            {isCompleted && (
              <div className="
                absolute top-4 right-4 
                bg-green-500 text-white 
                px-3 py-1 rounded-full 
                flex items-center gap-2
                shadow-lg
              ">
                <CheckCircle className="w-4 h-4" />
                <span className="text-sm font-semibold">READ</span>
              </div>
            )}

            {/* Reading Badge */}
            {isInReadingList && !isCompleted && (
              <div className="
                absolute top-4 right-4 
                bg-coral-500 text-white 
                px-3 py-1 rounded-full 
                flex items-center gap-2
                shadow-lg
              ">
                <BookmarkCheck className="w-4 h-4" />
                <span className="text-sm font-semibold">READING</span>
              </div>
            )}

            {/* New Unlock Badge (Hero Only, < 24hrs) */}
            {isHero && book.unlockedAt && isToRead && (
              <div className="
                absolute top-4 right-4 
                bg-gradient-to-r from-coral-500 to-peach-500 text-white 
                px-3 py-1 rounded-full 
                flex items-center gap-2
                shadow-lg
                animate-pulse
              ">
                <Unlock className="w-4 h-4" />
                <span className="text-sm font-semibold">NEW</span>
              </div>
            )}
          </>
        )}

        {/* Hover CTA - Desktop */}
        {hover && (
          <div className="
            absolute inset-0 
            bg-gradient-to-t from-black/80 to-transparent
            flex flex-col items-center justify-end pb-6 gap-2
          ">
            {book.isUnlocked ? (
              <>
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
                
                {/* Reading List Actions */}
                {!isCompleted && (
                  <button
                    onClick={handleReadingListToggle}
                    disabled={isLoadingAction}
                    className="
                      bg-coral-500 text-white 
                      px-6 py-2 rounded-full 
                      font-semibold text-sm
                      hover:bg-coral-600 transition-colors
                      flex items-center gap-2
                      disabled:opacity-50
                    "
                  >
                    {isLoadingAction ? (
                      <span className="animate-spin">⏳</span>
                    ) : isInReadingList ? (
                      <>
                        <BookmarkCheck className="w-4 h-4" />
                        Remove from List
                      </>
                    ) : (
                      <>
                        <BookmarkPlus className="w-4 h-4" />
                        Add to Reading List
                      </>
                    )}
                  </button>
                )}

                {/* Mark as Complete (only if reading) */}
                {isInReadingList && !isCompleted && (
                  <button
                    onClick={handleMarkCompleted}
                    disabled={isLoadingAction}
                    className="
                      bg-green-500 text-white 
                      px-6 py-2 rounded-full 
                      font-semibold text-sm
                      hover:bg-green-600 transition-colors
                      flex items-center gap-2
                      disabled:opacity-50
                    "
                  >
                    {isLoadingAction ? (
                      <span className="animate-spin">⏳</span>
                    ) : (
                      <>
                        <CheckCircle className="w-4 h-4" />
                        Mark as Read
                      </>
                    )}
                  </button>
                )}
              </>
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

          {/* Reading Status */}
          {book.isUnlocked && (
            <div className="flex items-center gap-1 mt-1">
              {isCompleted ? (
                <span className="text-xs text-green-600 font-medium flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" />
                  Read
                </span>
              ) : isInReadingList ? (
                <span className="text-xs text-coral-500 font-medium flex items-center gap-1">
                  <BookmarkCheck className="w-3 h-3" />
                  Reading
                </span>
              ) : (
                <span className="text-xs text-gray-500">To Read</span>
              )}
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
