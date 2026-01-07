// File: app/dashboard/library/components/LibraryFilters.tsx
// Created: 2026-01-06
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Library Filters (Foundation Selection)
// CHANGES v1.0.0: Initial implementation with foundation filtering

'use client';

import React from 'react';
import { Filter, X } from 'lucide-react';
import { FOUNDATIONS_ARRAY } from '@/lib/constants/foundations';

interface LibraryFiltersProps {
  selectedFoundation?: string;
  onFoundationChange: (foundationId: string | undefined) => void;
  foundationsWithBooks?: string[]; // Array of foundation IDs that have books
}

export function LibraryFilters({ 
  selectedFoundation,
  onFoundationChange,
  foundationsWithBooks = []
}: LibraryFiltersProps) {
  
  const hasActiveFilter = !!selectedFoundation;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-gray-600" />
          <h3 className="font-semibold text-gray-900">
            Filter by Foundation
          </h3>
        </div>
        
        {hasActiveFilter && (
          <button
            onClick={() => onFoundationChange(undefined)}
            className="
              text-sm text-coral-500 hover:text-coral-600
              font-medium flex items-center gap-1
            "
          >
            <X className="w-4 h-4" />
            Clear
          </button>
        )}
      </div>

      {/* Foundation Pills */}
      <div className="flex flex-wrap gap-2">
        {FOUNDATIONS_ARRAY.map(foundation => {
          const hasBooks = foundationsWithBooks.includes(foundation.id);
          const isSelected = selectedFoundation === foundation.id;
          const FoundationIcon = foundation.icon;

          return (
            <button
              key={foundation.id}
              onClick={() => onFoundationChange(isSelected ? undefined : foundation.id)}
              disabled={!hasBooks}
              className={`
                px-4 py-2 rounded-full
                flex items-center gap-2
                font-medium text-sm
                transition-all
                ${isSelected
                  ? 'text-white shadow-md'
                  : hasBooks
                  ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  : 'bg-gray-50 text-gray-400 cursor-not-allowed'
                }
                ${isSelected ? 'ring-2 ring-offset-2' : ''}
              `}
              style={{
                backgroundColor: isSelected ? foundation.color : undefined,
                borderColor: isSelected ? foundation.color : undefined,
                ringColor: isSelected ? foundation.color : undefined
              }}
            >
              <FoundationIcon 
                className="w-4 h-4" 
                style={{ 
                  color: isSelected ? 'white' : foundation.color 
                }}
              />
              <span>{foundation.name}</span>
              {!hasBooks && (
                <span className="text-xs opacity-75">(Coming Soon)</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active Filter Display */}
      {hasActiveFilter && selectedFoundation && (
        <div className="mt-4 p-3 bg-coral-50 rounded-lg">
          <p className="text-sm text-gray-700">
            Showing books for <span className="font-semibold">
              {FOUNDATIONS_ARRAY.find(f => f.id === selectedFoundation)?.name}
            </span> foundation
          </p>
        </div>
      )}
    </div>
  );
}
