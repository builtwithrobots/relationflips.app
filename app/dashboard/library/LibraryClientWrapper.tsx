// File: app/dashboard/library/LibraryClientWrapper.tsx
// Created: 2026-01-06
// Version: 3.3.0
// Last Version: 3.2.0
// RelationFlips™ - Client-Side Library with Integrated Search in Progress Section
// CHANGES v3.3.0: Updated foundation filter to search primary OR related_foundations array

'use client';

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { updateBookStatusAction } from './actions';
import { RecentUnlockSpotlight } from './components/RecentUnlockSpotlight';
import { RecommendedBooks } from './components/RecommendedBooks';
import { FoundationProgressList } from './components/FoundationProgressList';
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
  
  // Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFoundations, setSelectedFoundations] = useState<string[]>([]);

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

  // Filter foundations based on search and selected foundations
  const filteredFoundations = useMemo(() => {
    return foundationsWithBooks
      .map(foundation => {
        if (!foundation) return null;

        // If foundations are selected, check if this foundation matches (primary OR related)
        if (selectedFoundations.length > 0) {
          const hasMatchingBook = foundation.books.some(book => 
            selectedFoundations.includes(book.foundation) ||
            book.related_foundations?.some(rf => selectedFoundations.includes(rf))
          );
          
          if (!hasMatchingBook) {
            return null;
          }
        }

        // If search query exists, filter books within foundation and count matches
        if (searchQuery) {
          const query = searchQuery.toLowerCase();
          const matchingBooks = foundation.books.filter(book => 
            book.title.toLowerCase().includes(query) ||
            book.author.toLowerCase().includes(query) ||
            book.micro_journey_tags?.some(tag => tag.toLowerCase().includes(query))
          );
          
          // Only include foundation if it has matching books
          if (matchingBooks.length === 0) {
            return null;
          }

          // Return foundation with matching book count
          return {
            ...foundation,
            matchingBooksCount: matchingBooks.length
          };
        }

        // No search active - return foundation as-is
        return foundation;
      })
      .filter(Boolean); // Remove nulls
  }, [foundationsWithBooks, selectedFoundations, searchQuery]);

  // Filter recommended books based on search
  const filteredRecommendedBooks = useMemo(() => {
    if (!searchQuery) return recommendedBooks;
    
    const query = searchQuery.toLowerCase();
    return recommendedBooks.filter(book =>
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query) ||
      book.micro_journey_tags?.some(tag => tag.toLowerCase().includes(query))
    );
  }, [recommendedBooks, searchQuery]);

  // Single status change handler using unified server action
  const handleStatusChange = async (bookId: string, status: ReadingStatus) => {
    const result = await updateBookStatusAction(bookId, status);
    
    if (result.success) {
      // Server action already revalidated the path
      router.refresh(); // Force refresh to show updated UI
    } else {
      console.error('Failed to update book status:', result.error);
      alert(result.error || 'Failed to update book status');
    }
  };

  return (
    <>
      {/* 1. Latest Unlock - Recent Unlock Spotlight */}
      {recentUnlock && (
        <RecentUnlockSpotlight
          book={recentUnlock}
          onStatusChange={handleStatusChange}
        />
      )}

      {/* 2. Discover & Unlock - Recommended Books (FOMO Section) */}
      {filteredRecommendedBooks.length > 0 && (
        <RecommendedBooks
          books={filteredRecommendedBooks}
          onStatusChange={handleStatusChange}
        />
      )}

      {/* 3. Your Progress - With Integrated Search & Filter */}
      <FoundationProgressList
        foundations={filteredFoundations as any}
        onStatusChange={handleStatusChange}
        searchActive={!!searchQuery}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedFoundations={selectedFoundations}
        onFoundationsChange={setSelectedFoundations}
        foundationsWithBooks={foundationsWithBooksIds}
      />
    </>
  );
}
