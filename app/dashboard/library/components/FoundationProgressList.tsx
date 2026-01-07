// File: app/dashboard/library/components/FoundationProgressList.tsx
// Created: 2026-01-06
// Version: 3.0.0
// Last Version: 2.0.0
// RelationFlips™ - Foundation Progress List (Filtered in Wrapper)
// CHANGES v3.0.0: Removed selectedFoundation prop, filtering now handled in LibraryClientWrapper

'use client';

import React from 'react';
import { TrendingUp } from 'lucide-react';
import { FoundationProgress } from '@/components/library/FoundationProgress';
import type { ReadingStatus } from '@/lib/books/types';

interface FoundationProgressListProps {
  foundations: any[]; // Already filtered foundations from wrapper
  onStatusChange?: (bookId: string, status: ReadingStatus) => Promise<void>;
}

export function FoundationProgressList({ 
  foundations,
  onStatusChange 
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
      </div>
      
      <div className="space-y-4">
        {foundations.map(foundation => (
          <FoundationProgress
            key={foundation.id}
            stats={foundation.stats}
            books={foundation.books}
            onStatusChange={onStatusChange}
          />
        ))}
      </div>
    </section>
  );
}
