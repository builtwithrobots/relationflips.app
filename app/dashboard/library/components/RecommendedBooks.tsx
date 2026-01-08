// File: app/dashboard/library/components/RecommendedBooks.tsx
// Created: 2026-01-06
// Version: 3.2.0
// Last Version: 3.1.0
// RelationFlips™ - FOMO-Driven Recommended Books Section
// CHANGES v3.2.0: Updated grid to match FoundationProgress layout (5 cols XL, gap-4)

'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Sparkles, Lock } from 'lucide-react';
import { BookCard } from '@/components/library/BookCard';
import type { BookWithUnlockStatus, ReadingStatus } from '@/lib/books/types';

interface RecommendedBooksProps {
  books: BookWithUnlockStatus[];
  onStatusChange?: (bookId: string, status: ReadingStatus) => Promise<void>;
}

export function RecommendedBooks({ books, onStatusChange }: RecommendedBooksProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  if (books.length === 0) return null;
  
  return (
    <section className="bg-gradient-to-br from-coral-50 via-peach-50 to-white rounded-2xl shadow-sm border-2 border-coral-200 overflow-hidden">
      {/* Collapsible Header with FOMO */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="
          w-full px-6 py-5
          flex items-center justify-between
          hover:bg-white/50 transition-colors
          group
        "
      >
        <div className="flex items-center gap-3">
          <div className="relative">
            <Sparkles className="w-6 h-6 text-coral-500" />
            <Lock className="w-3 h-3 text-coral-600 absolute -bottom-1 -right-1 bg-white rounded-full" />
          </div>
          <div className="text-left">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              Discover & Unlock
              <span className="px-2 py-0.5 bg-coral-500 text-white text-xs font-semibold rounded-full">
                {books.length} NEW
              </span>
            </h2>
            <p className="text-sm text-gray-700 mt-0.5">
              Top-rated books waiting to be unlocked through FlipSessions
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-coral-600 group-hover:text-coral-700 transition-colors">
            {isExpanded ? 'Hide' : 'Explore'}
          </span>
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-coral-500 group-hover:text-coral-600 transition-colors" />
          ) : (
            <ChevronDown className="w-5 h-5 text-coral-500 group-hover:text-coral-600 transition-colors" />
          )}
        </div>
      </button>

      {/* Expandable Content */}
      {isExpanded && (
        <div className="px-6 pb-6 border-t border-coral-100 bg-white">
          {/* FOMO Callout */}
          <div className="bg-gradient-to-r from-coral-50 to-peach-50 rounded-xl p-4 mb-6 mt-6 border border-coral-200">
            <div className="flex items-start gap-3">
              <Lock className="w-5 h-5 text-coral-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-gray-900 mb-1">
                  Ready to unlock these insights?
                </p>
                <p className="text-xs text-gray-700">
                  Complete FlipSessions to unlock expert-curated books and deepen your relationship understanding.
                </p>
              </div>
            </div>
          </div>

          {/* Books Grid - Match Foundation Progress Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {books.map(book => (
              <BookCard
                key={book.id}
                book={book}
                onStatusChange={onStatusChange}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
