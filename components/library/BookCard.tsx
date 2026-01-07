// File: components/library/BookCard.tsx
// Created: 2026-01-05
// Version: 3.0.0
// Last Version: 2.0.0
// RelationFlips™ - Enhanced Book Card with Status Dropdown System
// CHANGES v3.0.0: Clean covers (no overlay badges), info icon for details, status dropdown under book, vibe-based unlock text

'use client';

import React, { useState } from 'react';
import { Lock, Star, Info } from 'lucide-react';
import type { BookWithUnlockStatus, ReadingStatus } from '@/lib/books/types';

interface BookCardProps {
  book: BookWithUnlockStatus;
  isHero?: boolean;
  onUnlock?: (bookId: string) => void;
  onStatusChange?: (bookId: string, status: ReadingStatus) => Promise<void>;
  showReaderCount?: boolean;
}

export function BookCard({
  book,
  isHero = false,
  onUnlock,
  onStatusChange,
  showReaderCount = true
}: BookCardProps) {
  const [hover, setHover] = useState(false);
  const [isLoadingAction, setIsLoadingAction] = useState(false);

  const amazonUrl = `https://www.amazon.com/dp/${book.asin}?tag=YOUR_AFFILIATE_TAG`;

  // Get vibe-based unlock message
  const getUnlockMessage = () => {
    switch (book.priority_level) {
      case 'primary':
        return 'Complete a Chill FlipSession to unlock';
      case 'secondary':
        return 'Complete a Bold FlipSession to unlock';
      case 'tertiary':
        return 'Complete a Wild FlipSession to unlock';
      default:
        return 'Complete a FlipSession to unlock';
    }
  };

  // Handle status change
  const handleStatusChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (isLoadingAction || !onStatusChange) return;

    const newStatus = e.target.value as ReadingStatus;
    setIsLoadingAction(true);
    try {
      await onStatusChange(book.id, newStatus);
    } catch (error) {
      console.error('Status change failed:', error);
    } finally {
      setIsLoadingAction(false);
    }
  };

  // Status badge colors
  const getStatusColor = (status?: ReadingStatus) => {
    switch (status) {
      case 'reading':
        return 'bg-coral-100 text-coral-700 border-coral-300';
      case 'read':
        return 'bg-green-100 text-green-700 border-green-300';
      default: // 'next'
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getStatusLabel = (status?: ReadingStatus) => {
    switch (status) {
      case 'reading':
        return 'Reading';
      case 'read':
        return 'Read';
      default:
        return 'Next';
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

        {/* Lock Overlay (Locked Books Only) */}
        {!book.isUnlocked && (
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center">
            <Lock className="w-12 h-12 text-white" />
          </div>
        )}

        {/* Hover CTA - Desktop */}
        {hover && (
          <div className="
            absolute inset-0
            bg-gradient-to-t from-black/80 to-transparent
            flex flex-col items-center justify-end pb-6 gap-2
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
              <div className="px-4 text-center">
                <p className="text-white text-sm font-medium">
                  {getUnlockMessage()}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Mobile Touch CTA - Locked Books Only */}
        {!book.isUnlocked && !hover && (
          <div className="
            absolute bottom-2 left-2 right-2
            md:hidden
          ">
            <div className="
              bg-coral-500/90 text-white
              px-3 py-2 rounded-lg
              text-xs text-center font-medium
            ">
              {getUnlockMessage()}
            </div>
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

          {/* Rating with Info Icon */}
          {book.rating && (
            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                <span className="text-xs font-medium">{book.rating}</span>
              </div>
              <button
                className="
                  flex items-center gap-1
                  text-xs text-gray-500 hover:text-coral-500
                  transition-colors
                "
                title="View book details"
              >
                <Info className="w-3 h-3" />
                <span>Details</span>
              </button>
            </div>
          )}

          {/* Status Dropdown (Unlocked Books Only) */}
          {book.isUnlocked && (
            <div className="mt-2">
              <select
                value={book.readingStatus || 'next'}
                onChange={handleStatusChange}
                disabled={isLoadingAction}
                className={`
                  w-full px-2 py-1
                  text-xs font-medium
                  rounded border
                  ${getStatusColor(book.readingStatus)}
                  disabled:opacity-50
                  cursor-pointer
                  transition-colors
                `}
              >
                <option value="next">📚 Next</option>
                <option value="reading">📖 Reading</option>
                <option value="read">✅ Read</option>
              </select>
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
