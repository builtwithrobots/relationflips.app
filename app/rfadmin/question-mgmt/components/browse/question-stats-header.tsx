// File: app/rfadmin/question-mgmt/components/browse/question-stats-header.tsx
// Created: 2024-12-23
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Question Statistics Header Component
// CHANGES v1.1.0: Added results per page selector (10/25/50)

'use client';

import { RefreshCw } from 'lucide-react';

interface QuestionStatsHeaderProps {
  totalCount: number;
  filteredCount: number;
  missingComboKeyCount: number;
  isLoading: boolean;
  onRefresh: () => void;
  itemsPerPage: number;
  onItemsPerPageChange: (value: number) => void;
}

export function QuestionStatsHeader({
  totalCount,
  filteredCount,
  missingComboKeyCount,
  isLoading,
  onRefresh,
  itemsPerPage,
  onItemsPerPageChange
}: QuestionStatsHeaderProps) {
  const isFiltered = filteredCount < totalCount;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        {/* Stats */}
        <div className="flex items-center gap-8">
          <div>
            <p className="text-sm font-medium text-gray-600">Total Questions</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">
              {totalCount.toLocaleString()}
            </p>
          </div>

          {isFiltered && (
            <div>
              <p className="text-sm font-medium text-gray-600">Filtered Results</p>
              <p className="mt-1 text-2xl font-bold text-coral-600">
                {filteredCount.toLocaleString()}
              </p>
            </div>
          )}

          {missingComboKeyCount > 0 && (
            <div>
              <p className="text-sm font-medium text-gray-600">Missing combo_key</p>
              <p className="mt-1 text-2xl font-bold text-amber-600">
                {missingComboKeyCount.toLocaleString()}
              </p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Results per page selector */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Show:</span>
            <select
              value={itemsPerPage}
              onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
              className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-coral-500 bg-white"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
          </div>

          {/* Refresh Button */}
          <button
            onClick={onRefresh}
            disabled={isLoading}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Helper text */}
      <p className="mt-4 text-sm text-gray-500">
        {isFiltered ? (
          <>Showing {filteredCount} of {totalCount} questions based on current filters</>
        ) : (
          <>Showing all {totalCount} questions</>
        )} · {itemsPerPage} per page
      </p>
    </div>
  );
}
