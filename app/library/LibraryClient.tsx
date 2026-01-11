// File: app/library/LibraryClient.tsx
// Created: 2026-01-07
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - Public Library Client Component
// CHANGES v1.2.0: Updated foundation filter to search primary OR related_foundations array

'use client';

import React, { useState, useMemo } from 'react';
import { BookCard } from '@/components/library/BookCard';
import { FOUNDATIONS_ARRAY } from '@/lib/constants/foundations';
import type { FoundationBook } from '@/lib/books/types';
import { Search, SlidersHorizontal } from 'lucide-react';

interface LibraryClientProps {
  books: FoundationBook[];
}

type SortOption = 'foundation' | 'rating' | 'newest' | 'alphabetical';

export function LibraryClient({ books }: LibraryClientProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFoundations, setSelectedFoundations] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>('foundation');

  // Get unique foundations that have books (primary OR related)
  const foundationsWithBooks = useMemo(() => {
    const foundationIds = new Set<string>();
    
    books.forEach(book => {
      // Add primary foundation
      foundationIds.add(book.foundation);
      
      // Add related foundations
      if (book.related_foundations && Array.isArray(book.related_foundations)) {
        book.related_foundations.forEach(rf => foundationIds.add(rf));
      }
    });
    
    return FOUNDATIONS_ARRAY.filter(f => foundationIds.has(f.id));
  }, [books]);

  // Filter and sort books
  const filteredAndSortedBooks = useMemo(() => {
    let filtered = [...books];

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(book =>
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.foundation?.toLowerCase().includes(query) ||
        book.vibe_level?.toLowerCase().includes(query) ||
        book.micro_journey_tags?.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Apply foundation filter (primary OR related)
    if (selectedFoundations.length > 0) {
      filtered = filtered.filter(book => 
        selectedFoundations.includes(book.foundation) ||
        book.related_foundations?.some(rf => selectedFoundations.includes(rf))
      );
    }

    // Apply sort
    switch (sortBy) {
      case 'rating':
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case 'newest':
        filtered.sort((a, b) => 
          new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime()
        );
        break;
      case 'alphabetical':
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'foundation':
      default:
        filtered.sort((a, b) => {
          if (a.foundation === b.foundation) {
            return (b.rating || 0) - (a.rating || 0); // Secondary sort by rating
          }
          return a.foundation.localeCompare(b.foundation);
        });
        break;
    }

    return filtered;
  }, [books, searchQuery, selectedFoundations, sortBy]);

  const toggleFoundation = (foundationId: string) => {
    setSelectedFoundations(prev =>
      prev.includes(foundationId)
        ? prev.filter(id => id !== foundationId)
        : [...prev, foundationId]
    );
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedFoundations([]);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 sm:py-20">
      {/* Search + Sort Controls */}
      <div className="mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {/* Search */}
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search books, authors, topics..."
              className="block w-full rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-3 text-gray-900 placeholder:text-gray-400 focus:border-coral-500 focus:ring-2 focus:ring-coral-500 sm:text-sm"
            />
          </div>

          {/* Sort */}
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <SlidersHorizontal className="h-5 w-5 text-gray-400" />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="block w-full rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-10 text-gray-900 focus:border-coral-500 focus:ring-2 focus:ring-coral-500 sm:text-sm appearance-none cursor-pointer"
            >
              <option value="foundation">Sort by Foundation</option>
              <option value="rating">Sort by Rating</option>
              <option value="newest">Sort by Newest</option>
              <option value="alphabetical">Sort A-Z</option>
            </select>
          </div>
        </div>

        {/* Foundation Filter Pills */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm font-medium text-gray-700">Filter by Foundation:</span>
            {selectedFoundations.length > 0 && (
              <button
                onClick={clearFilters}
                className="text-xs text-coral-600 hover:text-coral-700 font-medium"
              >
                Clear all
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {foundationsWithBooks.map(foundation => {
              const isSelected = selectedFoundations.includes(foundation.id);
              return (
                <button
                  key={foundation.id}
                  onClick={() => toggleFoundation(foundation.id)}
                  className={`
                    px-4 py-2 rounded-full text-sm font-medium transition-all
                    ${isSelected
                      ? 'bg-coral-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }
                  `}
                >
                  {foundation.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="mb-6">
        <p className="text-sm text-gray-600">
          {filteredAndSortedBooks.length} {filteredAndSortedBooks.length === 1 ? 'book' : 'books'}
          {(searchQuery || selectedFoundations.length > 0) && ' found'}
        </p>
      </div>

      {/* Books Grid - 5 Columns on XL, Centered on Mobile */}
      {filteredAndSortedBooks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 justify-items-center">
          {filteredAndSortedBooks.map(book => (
            <BookCard
              key={book.id}
              book={{
                ...book,
                isUnlocked: true, // Public catalog - all books "unlocked" for viewing
                readingStatus: undefined // No reading status for public view
              }}
              // No status change handler for public view
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-lg text-gray-600">No books found matching your criteria.</p>
          <button
            onClick={clearFilters}
            className="mt-4 text-coral-600 hover:text-coral-700 font-medium"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
