// File: app/dashboard/library/components/FoundationProgressList.tsx
// Created: 2026-01-06
// Version: 3.1.0
// Last Version: 3.0.0
// RelationFlips™ - Foundation Progress List with Search Result Counts
// CHANGES v3.1.0: Added searchActive prop and passes matchingBooksCount to FoundationProgress

'use client';

import React from 'react';
import { TrendingUp } from 'lucide-react';
import { FoundationProgress } from '@/components/library/FoundationProgress';
import type { ReadingStatus } from '@/lib/books/types';

interface FoundationProgressListProps {
  foundations: any[]; // Already filtered foundations from wrapper (includes matchingBooksCount)
  onStatusChange?: (bookId: string, status: ReadingStatus) => Promise<void>;
  searchActive?: boolean; // Whether search is currently active
}

export function FoundationProgressList({ 
  foundations,
  onStatusChange,
  searchActive = false
}: FoundationProgressListProps) {
  if (foundations.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 text-center">
        <p className="text-gray-600">
          No books found matching your filters. Try adjusting your search or foundation selection.
        </p>
      </div>
    );
  }

  return (
    <section>
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="w-6 h-6 text-coral-500" />
        <h2 className="text-2xl font-bold text-gray-900">
          Your Progress
        </h2>
        {searchActive && (
          <span className="text-sm text-gray-600">
            · {foundations.length} foundation{foundations.length !== 1 ? 's' : ''} with results
          </span>
        )}
      </div>
      
      <div className="space-y-4">
        {foundations.map(foundation => (
          <FoundationProgress
            key={foundation.id}
            stats={foundation.stats}
            books={foundation.books}
            onStatusChange={onStatusChange}
            matchingBooksCount={foundation.matchingBooksCount}
          />
        ))}
      </div>
    </section>
  );
}
