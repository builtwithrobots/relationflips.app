// File: components/library/FoundationProgress.tsx
// Created: 2026-01-05
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Foundation Progress with Coming Soon State
// CHANGES v1.0.0: Initial collapsible component with book grid

'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Star } from 'lucide-react';
import { BookCard } from './BookCard';
import type { FoundationStats, BookWithUnlockStatus } from '@/lib/books/types';
import { getFoundationById } from '@/lib/books/constants';

interface FoundationProgressProps {
  stats: FoundationStats;
  books: BookWithUnlockStatus[];
  onUnlock?: (bookId: string) => void;
}

export function FoundationProgress({ stats, books, onUnlock }: FoundationProgressProps) {
  const [expanded, setExpanded] = useState(false);
  const foundation = getFoundationById(stats.foundation);
  
  if (!foundation) return null;

  const progress = stats.totalBooks > 0 
    ? (stats.unlockedBooks / stats.totalBooks) * 100 
    : 0;

  // Coming Soon state
  if (stats.totalBooks === 0 || !stats.hasBooks) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-4">
          <span className="text-4xl">{foundation.icon}</span>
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
          <span className="text-4xl">{foundation.icon}</span>
          <div className="flex-1">
            <h3 className="font-bold text-lg text-gray-900">{foundation.name}</h3>
            <p className="text-sm text-gray-600 mt-1">
              {stats.unlockedBooks} of {stats.totalBooks} unlocked
            </p>
          </div>
        </div>

        {/* Desktop: Star Progress */}
        <div className="hidden md:flex items-center gap-1 mr-4">
          {Array.from({ length: stats.totalBooks }).map((_, i) => (
            <Star
              key={i}
              className="w-5 h-5"
              fill={i < stats.unlockedBooks ? '#fbbf24' : 'none'}
              color={i < stats.unlockedBooks ? '#fbbf24' : '#d1d5db'}
            />
          ))}
        </div>

        {/* Chevron */}
        {expanded ? (
          <ChevronUp className="w-5 h-5 text-gray-400" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-400" />
        )}
      </button>

      {/* Progress Bar */}
      <div className="px-6 pb-4">
        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div
            className="h-full bg-green-500 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Expanded Books Grid */}
      {expanded && (
        <div className="
          px-6 pb-6
          grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4
          gap-4
        ">
          {books.map(book => (
            <BookCard
              key={book.id}
              book={book}
              onUnlock={onUnlock}
            />
          ))}
        </div>
      )}
    </div>
  );
}
