// File: app/rfadmin/question-mgmt/components/browse/question-stats-header.tsx
// Created: 2024-12-23
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Question Statistics Header Component

'use client';

import { RefreshCw } from 'lucide-react';

interface QuestionStatsHeaderProps {
  totalCount: number;
  filteredCount: number;
  missingComboKeyCount: number;
  isLoading: boolean;
  onRefresh: () => void;
}

export function QuestionStatsHeader({
  totalCount,
  filteredCount,
  missingComboKeyCount,
  isLoading,
  onRefresh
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

      {/* Helper text */}
      {isFiltered && (
        <p className="mt-4 text-sm text-gray-500">
          Showing {filteredCount} of {totalCount} questions based on current filters
        </p>
      )}
    </div>
  );
}
