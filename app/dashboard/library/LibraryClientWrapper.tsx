// File: app/dashboard/library/LibraryClientWrapper.tsx
// Created: 2026-01-06
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - Client-Side Library Interactions Wrapper (Uses Server Actions)
// CHANGES v1.2.0: Fixed React Server Components error - reconstructs foundation objects with icons on client side

'use client';

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { 
  addBookToReadingListAction, 
  removeBookFromReadingListAction, 
  markBookAsCompletedAction 
} from './actions';
import { RecentUnlockSpotlight } from './components/RecentUnlockSpotlight';
import { RecommendedBooks } from './components/RecommendedBooks';
import { FoundationProgressList } from './components/FoundationProgressList';
import { LibraryFilters } from './components/LibraryFilters';
import { FOUNDATIONS_ARRAY } from '@/lib/constants/foundations';
import type { BookWithUnlockStatus, FoundationStats } from '@/lib/books/types';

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

  // Reading list action handlers using server actions
  const handleAddToReadingList = async (bookId: string) => {
    const result = await addBookToReadingListAction(bookId);
    
    if (result.success) {
      // Server action already revalidated the path
      router.refresh(); // Force refresh to show updated UI
    } else {
      console.error('Failed to add to reading list:', result.error);
      // TODO: Show toast notification with result.error
      alert(result.error || 'Failed to add book to reading list');
    }
  };

  const handleRemoveFromReadingList = async (bookId: string) => {
    const result = await removeBookFromReadingListAction(bookId);
    
    if (result.success) {
      router.refresh();
    } else {
      console.error('Failed to remove from reading list:', result.error);
      // TODO: Show toast notification with result.error
      alert(result.error || 'Failed to remove book from reading list');
    }
  };

  const handleMarkCompleted = async (bookId: string) => {
    const result = await markBookAsCompletedAction(bookId);
    
    if (result.success) {
      router.refresh();
    } else {
      console.error('Failed to mark as completed:', result.error);
      // TODO: Show toast notification with result.error
      alert(result.error || 'Failed to mark book as completed');
    }
  };

  return (
    <>
      {/* Recent Unlock Spotlight */}
      {recentUnlock && (
        <RecentUnlockSpotlight
          book={recentUnlock}
          onAddToReadingList={handleAddToReadingList}
          onRemoveFromReadingList={handleRemoveFromReadingList}
          onMarkCompleted={handleMarkCompleted}
        />
      )}

      {/* Recommended Books */}
      {recommendedBooks.length > 0 && (
        <RecommendedBooks
          books={recommendedBooks}
          onAddToReadingList={handleAddToReadingList}
          onRemoveFromReadingList={handleRemoveFromReadingList}
          onMarkCompleted={handleMarkCompleted}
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
        onAddToReadingList={handleAddToReadingList}
        onRemoveFromReadingList={handleRemoveFromReadingList}
        onMarkCompleted={handleMarkCompleted}
      />
    </>
  );
}
