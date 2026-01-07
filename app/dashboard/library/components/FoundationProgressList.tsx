// File: app/dashboard/library/components/FoundationProgressList.tsx
// Created: 2026-01-06
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Foundation Progress List with Filters
// CHANGES v1.0.0: Initial implementation with foundation filtering and progress tracking

'use client';

import React from 'react';
import { TrendingUp } from 'lucide-react';
import { FoundationProgress } from '@/components/library/FoundationProgress';
import type { FoundationWithStatus } from '@/lib/books/types';

interface FoundationProgressListProps {
  foundations: FoundationWithStatus[];
  selectedFoundation?: string;
  onUnlock?: (bookId: string) => void;
  onAddToReadingList?: (bookId: string) => Promise<void>;
  onRemoveFromReadingList?: (bookId: string) => Promise<void>;
  onMarkCompleted?: (bookId: string) => Promise<void>;
}

export function FoundationProgressList({ 
  foundations,
  selectedFoundation,
  onUnlock,
  onAddToReadingList,
  onRemoveFromReadingList,
  onMarkCompleted 
}: FoundationProgressListProps) {
  
  // Filter foundations
  const filteredFoundations = selectedFoundation
    ? foundations.filter(f => f.id === selectedFoundation)
    : foundations;

  // Sort: foundations with books first, then alphabetically
  const sortedFoundations = [...filteredFoundations].sort((a, b) => {
    // Prioritize foundations with books
    if (a.hasBooks !== b.hasBooks) {
      return a.hasBooks ? -1 : 1;
    }
    
    // Then sort by name
    return a.name.localeCompare(b.name);
  });

  if (sortedFoundations.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">
          No foundations found with the selected filters.
        </p>
      </div>
    );
  }

  return (
    <section>
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="w-5 h-5 text-coral-500" />
        <h2 className="text-2xl font-bold text-gray-900">
          {selectedFoundation ? 'Foundation Progress' : 'Your Progress'}
        </h2>
      </div>
      
      <div className="space-y-4">
        {sortedFoundations.map(foundation => (
          <FoundationProgress
            key={foundation.id}
            stats={foundation.stats}
            books={foundation.books}
            onUnlock={onUnlock}
            onAddToReadingList={onAddToReadingList}
            onRemoveFromReadingList={onRemoveFromReadingList}
            onMarkCompleted={onMarkCompleted}
          />
        ))}
      </div>

      {/* Progress Summary */}
      {!selectedFoundation && sortedFoundations.length > 0 && (
        <div className="mt-8 p-6 bg-gradient-to-br from-coral-50 to-peach-50 rounded-xl">
          <h3 className="font-semibold text-gray-900 mb-4">
            Foundation Coverage
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-coral-500 mb-1">
                {sortedFoundations.filter(f => f.hasBooks).length}
              </div>
              <div className="text-sm text-gray-600">
                Foundations with Books
              </div>
            </div>

            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-1">
                {sortedFoundations.reduce((sum, f) => sum + f.stats.totalBooks, 0)}
              </div>
              <div className="text-sm text-gray-600">
                Total Books
              </div>
            </div>

            <div className="text-center">
              <div className="text-3xl font-bold text-green-500 mb-1">
                {sortedFoundations.reduce((sum, f) => sum + f.stats.unlockedBooks, 0)}
              </div>
              <div className="text-sm text-gray-600">
                Books Unlocked
              </div>
            </div>

            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-1">
                {Math.round(
                  (sortedFoundations.reduce((sum, f) => sum + f.stats.unlockedBooks, 0) /
                    Math.max(sortedFoundations.reduce((sum, f) => sum + f.stats.totalBooks, 0), 1)) * 100
                )}%
              </div>
              <div className="text-sm text-gray-600">
                Overall Progress
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
