// File: components/library/FoundationProgress.tsx
// Created: 2026-01-05
// Version: 2.0.0
// Last Version: 1.1.0
// RelationFlips™ - Enhanced Foundation Progress with Reading Stats
// CHANGES v2.0.0: Added reading progress breakdown, improved mobile UX, enhanced detail view

'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Star, BookOpen, BookmarkCheck, CheckCircle } from 'lucide-react';
import { BookCard } from './BookCard';
import type { FoundationStats, BookWithUnlockStatus } from '@/lib/books/types';
import { getFoundationById } from '@/lib/constants/foundations';

interface FoundationProgressProps {
  stats: FoundationStats;
  books: BookWithUnlockStatus[];
  onUnlock?: (bookId: string) => void;
  onAddToReadingList?: (bookId: string) => Promise<void>;
  onRemoveFromReadingList?: (bookId: string) => Promise<void>;
  onMarkCompleted?: (bookId: string) => Promise<void>;
}

export function FoundationProgress({ 
  stats, 
  books, 
  onUnlock,
  onAddToReadingList,
  onRemoveFromReadingList,
  onMarkCompleted 
}: FoundationProgressProps) {
  const [expanded, setExpanded] = useState(false);
  const foundation = getFoundationById(stats.foundation);
  
  if (!foundation) return null;

  // Extract icon component for rendering
  const FoundationIcon = foundation.icon;

  // Check if books array is actually empty (no books in DB)
  const hasActualBooks = books && books.length > 0;
  const totalBooks = hasActualBooks ? books.length : 0;
  const unlockedCount = hasActualBooks ? books.filter(b => b.isUnlocked).length : 0;
  const progress = totalBooks > 0 ? (unlockedCount / totalBooks) * 100 : 0;

  // Reading stats (only for unlocked books)
  const unlockedBooks = books.filter(b => b.isUnlocked);
  const readingCount = unlockedBooks.filter(b => b.hasStartedReading && !b.hasCompleted).length;
  const completedCount = unlockedBooks.filter(b => b.hasCompleted).length;
  const toReadCount = unlockedBooks.filter(b => !b.hasStartedReading && !b.hasCompleted).length;

  // Coming Soon state - ONLY if literally no books exist
  if (!hasActualBooks) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-4">
          <div 
            className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: `${foundation.color}20` }}
          >
            <FoundationIcon 
              className="w-6 h-6" 
              style={{ color: foundation.color }}
            />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-lg text-gray-900">{foundation.name}</h3>
            <p className="text-sm text-gray-500 mt-1">{foundation.description}</p>
          </div>
          <div className="
            px-4 py-2 
            bg-gray-100 text-gray-600 
            rounded-full text-sm font-medium
          ">
            Books Coming Soon
          </div>
        </div>
      </div>
    );
  }

  // Books exist - show them (locked or unlocked)
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Header (Collapsible) */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="
          w-full p-6 
          flex items-center justify-between
          hover:bg-gray-50 transition-colors
          text-left
        "
      >
        <div className="flex items-center gap-4 flex-1">
          <div 
            className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: `${foundation.color}20` }}
          >
            <FoundationIcon 
              className="w-6 h-6" 
              style={{ color: foundation.color }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-lg text-gray-900">{foundation.name}</h3>
            <div className="flex items-center gap-3 mt-1 flex-wrap">
              <p className="text-sm text-gray-600">
                {unlockedCount} of {totalBooks} unlocked
              </p>
              {unlockedCount > 0 && (
                <div className="hidden sm:flex items-center gap-2 text-xs text-gray-500">
                  {toReadCount > 0 && (
                    <span className="flex items-center gap-1">
                      <BookOpen className="w-3 h-3" />
                      {toReadCount} to read
                    </span>
                  )}
                  {readingCount > 0 && (
                    <span className="flex items-center gap-1">
                      <BookmarkCheck className="w-3 h-3 text-coral-500" />
                      {readingCount} reading
                    </span>
                  )}
                  {completedCount > 0 && (
                    <span className="flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 text-green-500" />
                      {completedCount} read
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Desktop: Star Progress */}
        <div className="hidden md:flex items-center gap-1 mr-4">
          {Array.from({ length: Math.min(totalBooks, 6) }).map((_, i) => (
            <Star
              key={i}
              className="w-5 h-5"
              fill={i < unlockedCount ? '#fbbf24' : 'none'}
              color={i < unlockedCount ? '#fbbf24' : '#d1d5db'}
            />
          ))}
          {totalBooks > 6 && (
            <span className="text-xs text-gray-500 ml-1">+{totalBooks - 6}</span>
          )}
        </div>

        {/* Chevron */}
        {expanded ? (
          <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
        )}
      </button>

      {/* Progress Bar */}
      <div className="px-6 pb-4">
        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-green-400 to-green-500 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        {/* Mobile: Reading Stats */}
        {unlockedCount > 0 && (
          <div className="sm:hidden flex items-center gap-2 mt-2 text-xs text-gray-500">
            {toReadCount > 0 && (
              <span className="flex items-center gap-1">
                <BookOpen className="w-3 h-3" />
                {toReadCount}
              </span>
            )}
            {readingCount > 0 && (
              <span className="flex items-center gap-1">
                <BookmarkCheck className="w-3 h-3 text-coral-500" />
                {readingCount}
              </span>
            )}
            {completedCount > 0 && (
              <span className="flex items-center gap-1">
                <CheckCircle className="w-3 h-3 text-green-500" />
                {completedCount}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Expanded Books Grid */}
      {expanded && (
        <div className="px-6 pb-6">
          {/* Reading Progress Breakdown */}
          {unlockedCount > 0 && (
            <div className="grid grid-cols-3 gap-2 mb-4 p-4 bg-gray-50 rounded-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{toReadCount}</div>
                <div className="text-xs text-gray-600">To Read</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-coral-500">{readingCount}</div>
                <div className="text-xs text-gray-600">Reading</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-500">{completedCount}</div>
                <div className="text-xs text-gray-600">Read</div>
              </div>
            </div>
          )}

          {/* Books Grid */}
          <div className="
            grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4
            gap-4
          ">
            {books.map(book => (
              <BookCard
                key={book.id}
                book={book}
                onUnlock={onUnlock}
                onAddToReadingList={onAddToReadingList}
                onRemoveFromReadingList={onRemoveFromReadingList}
                onMarkCompleted={onMarkCompleted}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
