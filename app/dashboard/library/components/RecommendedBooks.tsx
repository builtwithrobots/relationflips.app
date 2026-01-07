// File: app/dashboard/library/components/RecommendedBooks.tsx
// Created: 2026-01-06
// Version: 3.0.0
// Last Version: 2.0.0
// RelationFlips™ - Collapsible Recommended Books Section
// CHANGES v3.0.0: Made collapsible with subtle expand/collapse, closed by default

'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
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
    <section className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Collapsible Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="
          w-full px-6 py-4
          flex items-center justify-between
          hover:bg-gray-50 transition-colors
          group
        "
      >
        <div className="flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-coral-500" />
          <div className="text-left">
            <h2 className="text-lg font-bold text-gray-900">
              Recommended for You
            </h2>
            <p className="text-sm text-gray-600">
              {books.length} book{books.length > 1 ? 's' : ''} based on your progress
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500 group-hover:text-gray-700 transition-colors">
            {isExpanded ? 'Collapse' : 'Expand'}
          </span>
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
          )}
        </div>
      </button>

      {/* Expandable Content */}
      {isExpanded && (
        <div className="px-6 pb-6 border-t border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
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
