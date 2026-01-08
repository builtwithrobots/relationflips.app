// File: components/library/FoundationProgress.tsx
// Created: 2026-01-05
// Version: 3.4.1
// Last Version: 3.4.0
// RelationFlips™ - Foundation Progress with Mobile-Centered Books
// CHANGES v3.4.1: Added justify-items-center to books grid for mobile centering

'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { BookCard } from './BookCard';
import type { FoundationStats, BookWithUnlockStatus, ReadingStatus } from '@/lib/books/types';
import { getFoundationById } from '@/lib/constants/foundations';

interface FoundationProgressProps {
  stats: FoundationStats;
  books: BookWithUnlockStatus[];
  onStatusChange?: (bookId: string, status: ReadingStatus) => Promise<void>;
  matchingBooksCount?: number; // Number of books matching search (if search active)
}

export function FoundationProgress({ 
  stats, 
  books, 
  onStatusChange,
  matchingBooksCount 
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

  // Check if search is active
  const searchActive = matchingBooksCount !== undefined;

  // If no books exist for this foundation, show "Coming Soon"
  if (!hasActualBooks) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-4">
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ backgroundColor: `${foundation.color}20` }}
          >
            <FoundationIcon 
              className="w-6 h-6"
              style={{ color: foundation.color }}
            />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900">{foundation.name}</h3>
            <p className="text-sm text-gray-500">Coming Soon</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      {/* Foundation Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-6 hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-4">
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: `${foundation.color}20` }}
          >
            <FoundationIcon 
              className="w-6 h-6"
              style={{ color: foundation.color }}
            />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold text-gray-900">{foundation.name}</h3>
              
              {/* Search Result Count Badge */}
              {searchActive && matchingBooksCount && matchingBooksCount > 0 && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-coral-100 text-coral-700 text-xs font-medium rounded-full">
                  <Search className="w-3 h-3" />
                  {matchingBooksCount} {matchingBooksCount === 1 ? 'result' : 'results'}
                </span>
              )}
            </div>
            
            <p className="text-sm text-gray-600">
              {unlockedCount} of {totalBooks} unlocked
            </p>
            
            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div
                className="h-2 rounded-full transition-all duration-500"
                style={{ 
                  width: `${progress}%`,
                  backgroundColor: foundation.color
                }}
              />
            </div>
          </div>

          {expanded ? (
            <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
          )}
        </div>
      </button>

      {/* Expandable Book Grid - 5 Columns Desktop with Mobile Centering */}
      {expanded && (
        <div className="px-6 pb-6 pt-4 border-t border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 justify-items-center">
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
    </div>
  );
}
