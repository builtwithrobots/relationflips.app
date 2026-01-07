// File: components/library/FoundationProgress.tsx
// Created: 2026-01-05
// Version: 3.0.0
// Last Version: 2.0.0
// RelationFlips™ - Simplified Foundation Progress (Clean UX)
// CHANGES v3.0.0: Removed stats breakdown section, added onStatusChange passthrough, cleaner mobile UX

'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Star } from 'lucide-react';
import { BookCard } from './BookCard';
import type { FoundationStats, BookWithUnlockStatus, ReadingStatus } from '@/lib/books/types';
import { getFoundationById } from '@/lib/constants/foundations';

interface FoundationProgressProps {
  stats: FoundationStats;
  books: BookWithUnlockStatus[];
  onUnlock?: (bookId: string) => void;
  onStatusChange?: (bookId: string, status: ReadingStatus) => Promise<void>;
}

export function FoundationProgress({
  stats,
  books,
  onUnlock,
  onStatusChange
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
            <p className="text-sm text-gray-600 mt-1">
              {unlockedCount} of {totalBooks} unlocked
            </p>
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
      </div>

      {/* Expanded Books Grid */}
      {expanded && (
        <div className="px-6 pb-6">
          <div className="
            grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4
            gap-4
          ">
            {books.map(book => (
              <BookCard
                key={book.id}
                book={book}
                onUnlock={onUnlock}
                onStatusChange={onStatusChange}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
