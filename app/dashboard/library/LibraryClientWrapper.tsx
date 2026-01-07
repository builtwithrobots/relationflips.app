// File: app/dashboard/library/LibraryClientWrapper.tsx
// Created: 2026-01-06
// Version: 2.0.0
// Last Version: 1.2.0
// RelationFlips™ - Client-Side Library Interactions Wrapper (Simplified Status System)
// CHANGES v2.0.0: Updated to use single updateBookStatusAction instead of 3 separate actions

'use client';

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { updateBookStatusAction } from './actions';
import { RecentUnlockSpotlight } from './components/RecentUnlockSpotlight';
import { RecommendedBooks } from './components/RecommendedBooks';
import { FoundationProgressList } from './components/FoundationProgressList';
import { LibraryFilters } from './components/LibraryFilters';
import { FOUNDATIONS_ARRAY } from '@/lib/constants/foundations';
import type { BookWithUnlockStatus, FoundationStats, ReadingStatus } from '@/lib/books/types';

// Serializable foundation data from server (no icon components)
interface FoundationDataFromServer {
  id: string;
  name: string;
  description: string;
  color: string;
  stats: FoundationStats;
  books: BookWithUnlockStatus[];
  hasBooks: boolean;
}

interface LibraryClientWrapperProps {
  recentUnlock: BookWithUnlockStatus | null;
  recommendedBooks: BookWithUnlockStatus[];
  foundationData: FoundationDataFromServer[];
  foundationsWithBooksIds: string[];
}

export function LibraryClientWrapper({
  recentUnlock,
  recommendedBooks,
  foundationData,
  foundationsWithBooksIds
}: LibraryClientWrapperProps) {
  const router = useRouter();
  const [selectedFoundation, setSelectedFoundation] = useState<string | undefined>(undefined);

  // Reconstruct full foundation objects with icons (client-side only)
  const foundationsWithBooks = useMemo(() => {
    return foundationData.map(data => {
      // Look up the canonical foundation to get the icon component
      const canonicalFoundation = FOUNDATIONS_ARRAY.find(f => f.id === data.id);
      
      if (!canonicalFoundation) {
        console.warn(`Foundation ${data.id} not found in FOUNDATIONS_ARRAY`);
        return null;
      }

      // Merge server data with icon component
      return {
        ...canonicalFoundation, // Includes icon component
        stats: data.stats,
        books: data.books,
        hasBooks: data.hasBooks
      };
    }).filter(Boolean); // Remove any nulls
  }, [foundationData]);

  // Single status change handler using unified server action
  const handleStatusChange = async (bookId: string, status: ReadingStatus) => {
    const result = await updateBookStatusAction(bookId, status);
    
    if (result.success) {
      // Server action already revalidated the path
      router.refresh(); // Force refresh to show updated UI
    } else {
      console.error('Failed to update book status:', result.error);
      // TODO: Show toast notification with result.error
      alert(result.error || 'Failed to update book status');
    }
  };

  return (
    <>
      {/* Recent Unlock Spotlight */}
      {recentUnlock && (
        <RecentUnlockSpotlight
          book={recentUnlock}
          onStatusChange={handleStatusChange}
        />
      )}

      {/* Recommended Books */}
      {recommendedBooks.length > 0 && (
        <RecommendedBooks
          books={recommendedBooks}
          onStatusChange={handleStatusChange}
        />
      )}

      {/* Foundation Filters */}
      <LibraryFilters
        selectedFoundation={selectedFoundation}
        onFoundationChange={setSelectedFoundation}
        foundationsWithBooks={foundationsWithBooksIds}
      />

      {/* Foundation Progress List */}
      <FoundationProgressList
        foundations={foundationsWithBooks as any}
        selectedFoundation={selectedFoundation}
        onStatusChange={handleStatusChange}
      />
    </>
  );
}
