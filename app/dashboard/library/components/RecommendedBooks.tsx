// File: app/dashboard/library/components/RecommendedBooks.tsx
// Created: 2026-01-06
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Recommended Books Carousel
// CHANGES v1.0.0: Initial implementation with smart book recommendations

'use client';

import React from 'react';
import { Sparkles, type LucideIcon } from 'lucide-react';
import { BookCard } from '@/components/library/BookCard';
import type { BookWithUnlockStatus } from '@/lib/books/types';
import { getFoundationById } from '@/lib/constants/foundations';

interface RecommendedBooksProps {
  books: BookWithUnlockStatus[];
  onUnlock?: (bookId: string) => void;
  onAddToReadingList?: (bookId: string) => Promise<void>;
  onRemoveFromReadingList?: (bookId: string) => Promise<void>;
  onMarkCompleted?: (bookId: string) => Promise<void>;
}

export function RecommendedBooks({ 
  books,
  onUnlock,
  onAddToReadingList,
  onRemoveFromReadingList,
  onMarkCompleted 
}: RecommendedBooksProps) {
  
  if (books.length === 0) {
    return null;
  }

  // Get icon from first book's foundation for section header
  const firstBookFoundation = getFoundationById(books[0].foundation);
  const SectionIcon: LucideIcon = firstBookFoundation?.icon || Sparkles;

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <SectionIcon className="w-5 h-5 text-coral-500" />
          <h2 className="text-2xl font-bold text-gray-900">
            Recommended for You
          </h2>
        </div>
        <span className="text-sm text-gray-600">
          Based on your progress
        </span>
      </div>
      
      {/* Horizontal Scrolling Carousel */}
      <div className="relative">
        {/* Scroll Container */}
        <div className="
          flex gap-4 overflow-x-auto pb-4
          scrollbar-hide
          snap-x snap-mandatory
          -mx-4 px-4
          md:mx-0 md:px-0
        ">
          {books.map(book => (
            <div 
              key={book.id}
              className="snap-start flex-shrink-0"
            >
              <BookCard
                book={book}
                onUnlock={onUnlock}
                onAddToReadingList={onAddToReadingList}
                onRemoveFromReadingList={onRemoveFromReadingList}
                onMarkCompleted={onMarkCompleted}
                showReaderCount={false}
              />
            </div>
          ))}
        </div>

        {/* Scroll Hint (Mobile Only) */}
        <div className="md:hidden text-center mt-2">
          <p className="text-xs text-gray-400">
            Swipe to see more →
          </p>
        </div>
      </div>

      {/* Recommendation Context */}
      <div className="mt-6 p-4 bg-peach-50 rounded-xl">
        <div className="flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-coral-500 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-gray-900 text-sm mb-1">
              Why These Books?
            </h3>
            <p className="text-xs text-gray-700">
              These recommendations are based on foundations you haven't fully explored and 
              books that align with your relationship journey. They're highly rated by other 
              couples and cover areas that could strengthen your connection.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* CSS for hiding scrollbar (add to global styles) */
const scrollbarHideCSS = `
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
`;
