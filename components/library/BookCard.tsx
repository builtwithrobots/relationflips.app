// File: components/library/BookCard.tsx
// Created: 2026-01-05
// Version: 3.6.0
// Last Version: 3.5.0
// RelationFlips™ - Book Card with Modal Integration
// CHANGES v3.6.0: Added BookDetailModal integration, Details button opens modal, added modal state management

'use client';

import React, { useState } from 'react';
import { Lock, Star, Info, BookOpen, BookMarked, CheckCircle2, ChevronDown } from 'lucide-react';
import { Listbox, ListboxButton, ListboxOptions, ListboxOption } from '@headlessui/react';
import type { BookWithUnlockStatus, ReadingStatus } from '@/lib/books/types';
import { BookDetailModal } from './BookDetailModal';

interface BookCardProps {
  book: BookWithUnlockStatus;
  isHero?: boolean;
  onUnlock?: (bookId: string) => void;
  onStatusChange?: (bookId: string, status: ReadingStatus) => Promise<void>;
  showReaderCount?: boolean;
}

// Status configuration with icons and colors
const statusOptions = [
  {
    value: 'next' as ReadingStatus,
    label: 'Next',
    icon: BookOpen,
    bgColor: 'bg-gray-50',
    borderColor: 'border-gray-200',
    textColor: 'text-gray-700',
    hoverBg: 'hover:bg-gray-100',
    focusBg: 'data-[focus]:bg-gray-100'
  },
  {
    value: 'reading' as ReadingStatus,
    label: 'Reading',
    icon: BookMarked,
    bgColor: 'bg-coral-50',
    borderColor: 'border-coral-200',
    textColor: 'text-coral-700',
    hoverBg: 'hover:bg-coral-100',
    focusBg: 'data-[focus]:bg-coral-100'
  },
  {
    value: 'read' as ReadingStatus,
    label: 'Read',
    icon: CheckCircle2,
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    textColor: 'text-green-700',
    hoverBg: 'hover:bg-green-100',
    focusBg: 'data-[focus]:bg-green-100'
  }
];

export function BookCard({
  book,
  isHero = false,
  onUnlock,
  onStatusChange,
  showReaderCount = true
}: BookCardProps) {
  const [hover, setHover] = useState(false);
  const [isLoadingAction, setIsLoadingAction] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Get current status config
  const currentStatusValue = book.readingStatus || 'next';
  const currentStatus = statusOptions.find(s => s.value === currentStatusValue) || statusOptions[0];
  const CurrentIcon = currentStatus.icon;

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
  const handleStatusChange = async (newStatus: ReadingStatus) => {
    if (isLoadingAction || !onStatusChange || newStatus === currentStatusValue) return;

    setIsLoadingAction(true);
    try {
      await onStatusChange(book.id, newStatus);
    } catch (error) {
      console.error('Status change failed:', error);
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
            style={{ minHeight: '2.5rem' }}
          >
            {book.title}
          </h4>
          
          {/* Line 3: Author (always present) */}
          <p className="text-xs text-gray-600 truncate mt-1">
            {book.author}
          </p>

          {/* Line 4: Rating with Details Button (always present) */}
          {book.rating ? (
            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                <span className="text-xs font-medium">{book.rating}</span>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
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
            <div className="h-4 mt-1" />
          )}

          {/* Line 5: Elegant Headless UI Status Selector with Portal (only when handler exists) */}
          {book.isUnlocked && onStatusChange ? (
            <div className="mt-2">
              <Listbox value={currentStatusValue} onChange={handleStatusChange} disabled={isLoadingAction}>
                <div className="relative">
                  <ListboxButton
                    className={`
                      w-full flex items-center justify-between gap-2
                      px-3 py-1.5 rounded-lg border
                      ${currentStatus.bgColor} ${currentStatus.borderColor}
                      ${isLoadingAction ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                      transition-all duration-200
                      ${currentStatus.hoverBg}
                      focus:outline-none focus:ring-2 focus:ring-coral-500 focus:ring-offset-1
                    `}
                  >
                    <div className="flex items-center gap-2">
                      <CurrentIcon className={`w-3.5 h-3.5 ${currentStatus.textColor}`} />
                      <span className={`text-xs font-medium ${currentStatus.textColor}`}>
                        {currentStatus.label}
                      </span>
                    </div>
                    <ChevronDown className={`w-3.5 h-3.5 ${currentStatus.textColor}`} />
                  </ListboxButton>

                  <ListboxOptions
                    anchor="bottom start"
                    className="
                      z-50 mt-1 w-[var(--button-width)]
                      bg-white rounded-lg shadow-lg border border-gray-200
                      overflow-hidden
                      focus:outline-none
                      [--anchor-gap:4px]
                    "
                  >
                    {statusOptions.map((option) => {
                      const OptionIcon = option.icon;
                      return (
                        <ListboxOption
                          key={option.value}
                          value={option.value}
                          className={`
                            flex items-center gap-2
                            px-3 py-2
                            cursor-pointer
                            transition-colors
                            ${option.focusBg}
                            data-[selected]:bg-gray-50
                          `}
                        >
                          <OptionIcon className={`w-3.5 h-3.5 ${option.textColor}`} />
                          <span className={`text-xs font-medium ${option.textColor}`}>
                            {option.label}
                          </span>
                          {option.value === currentStatusValue && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-coral-500 ml-auto" />
                          )}
                        </ListboxOption>
                      );
                    })}
                  </ListboxOptions>
                </div>
              </Listbox>
            </div>
          ) : (
            <div className="h-7 mt-2" />
          )}

          {/* Reader Count (optional, doesn't affect alignment) */}
          {showReaderCount && book.readerCount && (
            <p className="text-xs text-gray-500 mt-1">
              {book.readerCount} couples reading
            </p>
          )}
        </div>
      )}

      {/* Book Detail Modal */}
      <BookDetailModal 
        book={book}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
