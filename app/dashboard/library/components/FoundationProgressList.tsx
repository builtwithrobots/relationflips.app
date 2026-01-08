// File: app/dashboard/library/components/FoundationProgressList.tsx
// Created: 2026-01-06
// Version: 3.2.0
// Last Version: 3.1.0
// RelationFlips™ - Foundation Progress with Integrated Search & Filter
// CHANGES v3.2.0: Added search bar + foundation filter below "Your Progress" header, integrated LibraryFilters functionality

'use client';

import React, { Fragment } from 'react';
import { TrendingUp, Search, X, ChevronsUpDown, Check } from 'lucide-react';
import { Listbox, Transition } from '@headlessui/react';
import { FoundationProgress } from '@/components/library/FoundationProgress';
import { FOUNDATIONS_ARRAY } from '@/lib/constants/foundations';
import { Badge } from '@/components/ui/Badge';
import type { ReadingStatus } from '@/lib/books/types';

interface FoundationProgressListProps {
  foundations: any[]; // Already filtered foundations from wrapper (includes matchingBooksCount)
  onStatusChange?: (bookId: string, status: ReadingStatus) => Promise<void>;
  searchActive?: boolean; // Whether search is currently active
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedFoundations: string[];
  onFoundationsChange: (foundations: string[]) => void;
  foundationsWithBooks: string[];
}

export function FoundationProgressList({ 
  foundations,
  onStatusChange,
  searchActive = false,
  searchQuery,
  onSearchChange,
  selectedFoundations,
  onFoundationsChange,
  foundationsWithBooks
}: FoundationProgressListProps) {
  
  // Get only foundations that have books
  const availableFoundations = FOUNDATIONS_ARRAY.filter(f => 
    foundationsWithBooks.includes(f.id)
  );

  const handleRemoveFoundation = (foundationId: string) => {
    onFoundationsChange(selectedFoundations.filter(id => id !== foundationId));
  };

  const handleClearAll = () => {
    onSearchChange('');
    onFoundationsChange([]);
  };

  const hasActiveFilters = searchQuery || selectedFoundations.length > 0;

  return (
    <section>
      {/* "Your Progress" Header */}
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

      {/* Search Bar + Foundation Filter - Below Header */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
        {/* Two-Column Grid - Mobile Friendly */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by title, author, or tag..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="
                w-full pl-10 pr-4 py-3
                border border-gray-300 rounded-lg
                text-sm
                focus:ring-2 focus:ring-coral-500 focus:border-transparent
                transition-all
              "
            />
          </div>

          {/* Multi-Select Foundation Dropdown */}
          <Listbox value={selectedFoundations} onChange={onFoundationsChange} multiple>
            {({ open }) => (
              <div className="relative">
                <Listbox.Button className="
                  relative w-full cursor-pointer
                  rounded-lg bg-white py-3 pl-3 pr-10
                  text-left border border-gray-300
                  focus:outline-none focus:ring-2 focus:ring-coral-500
                  transition-all
                ">
                  <span className="block truncate text-sm">
                    {selectedFoundations.length === 0 
                      ? 'Filter by Foundation...' 
                      : `${selectedFoundations.length} foundation${selectedFoundations.length > 1 ? 's' : ''} selected`
                    }
                  </span>
                  <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                    <ChevronsUpDown className="h-5 w-5 text-gray-400" aria-hidden="true" />
                  </span>
                </Listbox.Button>

                <Transition
                  show={open}
                  as={Fragment}
                  leave="transition ease-in duration-100"
                  leaveFrom="opacity-100"
                  leaveTo="opacity-0"
                >
                  <Listbox.Options className="
                    absolute z-10 mt-1 max-h-60 w-full
                    overflow-auto rounded-lg bg-white py-1
                    text-sm shadow-lg ring-1 ring-black ring-opacity-5
                    focus:outline-none
                  ">
                    {availableFoundations.map((foundation) => (
                      <Listbox.Option
                        key={foundation.id}
                        value={foundation.id}
                        className={({ active }) =>
                          `relative cursor-pointer select-none py-2 pl-10 pr-4 ${
                            active ? 'bg-coral-50 text-coral-900' : 'text-gray-900'
                          }`
                        }
                      >
                        {({ selected }) => (
                          <>
                            <span className={`block truncate ${selected ? 'font-semibold' : 'font-normal'}`}>
                              {foundation.name}
                            </span>
                            {selected && (
                              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-coral-600">
                                <Check className="h-5 w-5" aria-hidden="true" />
                              </span>
                            )}
                          </>
                        )}
                      </Listbox.Option>
                    ))}
                  </Listbox.Options>
                </Transition>
              </div>
            )}
          </Listbox>
        </div>

        {/* Active Filters Display */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-gray-600 font-medium">Active filters:</span>
            
            {/* Search Query Badge */}
            {searchQuery && (
              <Badge variant="default" className="flex items-center gap-1">
                Search: "{searchQuery}"
                <button
                  onClick={() => onSearchChange('')}
                  className="hover:bg-gray-200 rounded-full p-0.5 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}

            {/* Selected Foundation Badges */}
            {selectedFoundations.map((foundationId) => {
              const foundation = FOUNDATIONS_ARRAY.find(f => f.id === foundationId);
              return foundation ? (
                <Badge 
                  key={foundationId}
                  variant="foundation"
                  className="flex items-center gap-1"
                >
                  {foundation.name}
                  <button
                    onClick={() => handleRemoveFoundation(foundationId)}
                    className="hover:bg-blue-200 rounded-full p-0.5 transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ) : null;
            })}

            {/* Clear All Button */}
            <button
              onClick={handleClearAll}
              className="text-xs text-coral-600 hover:text-coral-700 font-medium underline"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Foundation Progress Cards */}
      {foundations.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 text-center">
          <p className="text-gray-600">
            No books found matching your filters. Try adjusting your search or foundation selection.
          </p>
        </div>
      ) : (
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
      )}
    </section>
  );
}
