// File: components/library/BookCard.tsx
// Created: 2026-01-05
// Version: 3.3.0
// Last Version: 3.2.0
// RelationFlips™ - Enhanced Book Card with Status Dropdown System
// CHANGES v3.3.0: Elegant status selector with Lucide icons and brand-consistent design

'use client';

import React, { useState } from 'react';
import { Lock, Star, Info, BookOpen, BookMarked, CheckCircle2 } from 'lucide-react';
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

  // Status styling with Lucide icons
  const getStatusConfig = (status?: ReadingStatus) => {
    switch (status) {
      case 'reading':
        return {
          bg: 'bg-coral-50',
          border: 'border-coral-200',
          text: 'text-coral-700',
          icon: BookMarked,
          label: 'Reading'
        };
      case 'read':
        return {
          bg: 'bg-green-50',
          border: 'border-green-200',
          text: 'text-green-700',
          icon: CheckCircle2,
          label: 'Read'
        };
      default: // 'next'
        return {
          bg: 'bg-gray-50',
          border: 'border-gray-200',
          text: 'text-gray-700',
          icon: BookOpen,
          label: 'Next'
        };
    }
  };

  const currentStatus = getStatusConfig(book.readingStatus);
  const StatusIcon = currentStatus.icon;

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

        {/* Hover State - Show Unlock Message Only */}
        {hover && !book.isUnlocked && (
          <div className="
            absolute inset-0
            bg-gradient-to-t from-black/80 to-transparent
            flex flex-col items-center justify-end pb-6
          ">
            <div className="px-4 text-center">
              <p className="text-white text-sm font-medium">
                {getUnlockMessage()}
              </p>
            </div>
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

      {/* Book Info - Consistent 5-Line Layout */}
      {!isHero && (
        <div className="mt-2">
          {/* Line 1-2: Title (always 2 lines of space) */}
          <h4 
            className="font-semibold text-sm text-gray-900 line-clamp-2"
            style={{ minHeight: '2.5rem' }} // Reserve space for 2 lines
          >
            {book.title}
          </h4>
          
          {/* Line 3: Author (always present) */}
          <p className="text-xs text-gray-600 truncate mt-1">
            {book.author}
          </p>

          {/* Line 4: Rating with Info Icon (always present) */}
          {book.rating ? (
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
          ) : (
            <div className="h-4 mt-1" /> // Reserve space even without rating
          )}

          {/* Line 5: Elegant Status Selector (unlocked books only) */}
          {book.isUnlocked ? (
            <div className="mt-2 relative">
              <div className={`
                flex items-center gap-2
                px-3 py-1.5
                rounded-lg border
                ${currentStatus.bg} ${currentStatus.border}
                transition-all
              `}>
                <StatusIcon className={`w-3.5 h-3.5 ${currentStatus.text} flex-shrink-0`} />
                <select
                  value={book.readingStatus || 'next'}
                  onChange={handleStatusChange}
                  disabled={isLoadingAction}
                  className={`
                    flex-1 bg-transparent
                    text-xs font-medium
                    ${currentStatus.text}
                    border-none outline-none
                    cursor-pointer
                    disabled:opacity-50
                    appearance-none
                    pr-1
                  `}
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 8L2 4h8z'/%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right center',
                  }}
                >
                  <option value="next">Next</option>
                  <option value="reading">Reading</option>
                  <option value="read">Read</option>
                </select>
              </div>
            </div>
          ) : (
            <div className="h-7 mt-2" /> // Reserve space for consistency
          )}

          {/* Reader Count (optional, doesn't affect alignment) */}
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
