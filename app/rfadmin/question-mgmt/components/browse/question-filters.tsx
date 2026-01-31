// File: app/rfadmin/question-mgmt/components/browse/question-filters.tsx
// Created: 2024-12-23
// Version: 1.3.0
// Last Version: 1.2.0
// RelationFlips™ - Question Filters Component
// CHANGES v1.3.0: Added Condition filter (Live/Beta/Inactive) on same row as search

'use client';

import { Search, X } from 'lucide-react';

interface RelationshipStage {
  id: string;
  name: string;
}

interface QuestionFiltersProps {
  searchTerm: string;
  conditionFilter: string;
  foundationFilter: string;
  vibeFilter: string;
  directedFilter: string;
  relationshipStageFilter: string;
  dateFromFilter: string;
  dateToFilter: string;
  onSearchChange: (value: string) => void;
  onConditionChange: (value: string) => void;
  onFoundationChange: (value: string) => void;
  onVibeChange: (value: string) => void;
  onDirectedChange: (value: string) => void;
  onRelationshipStageChange: (value: string) => void;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  onClearDates: () => void;
  availableFoundations: string[];
  availableVibes: string[];
  availableRelationshipStages: RelationshipStage[];
}

export function QuestionFilters({
  searchTerm,
  conditionFilter,
  foundationFilter,
  vibeFilter,
  directedFilter,
  relationshipStageFilter,
  dateFromFilter,
  dateToFilter,
  onSearchChange,
  onConditionChange,
  onFoundationChange,
  onVibeChange,
  onDirectedChange,
  onRelationshipStageChange,
  onDateFromChange,
  onDateToChange,
  onClearDates,
  availableFoundations,
  availableVibes,
  availableRelationshipStages
}: QuestionFiltersProps) {
  const activeFilterCount = [
    searchTerm,
    conditionFilter !== 'live', // live is the default
    foundationFilter !== 'all',
    vibeFilter !== 'all',
    directedFilter !== 'all',
    relationshipStageFilter !== 'all',
    dateFromFilter,
    dateToFilter
  ].filter(Boolean).length;

  const clearAllFilters = () => {
    onSearchChange('');
    onConditionChange('live'); // Reset to default
    onFoundationChange('all');
    onVibeChange('all');
    onDirectedChange('all');
    onRelationshipStageChange('all');
    onClearDates();
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-900">Filters</h3>
        {activeFilterCount > 0 && (
          <button
            onClick={clearAllFilters}
            className="text-sm text-coral-600 hover:text-coral-700 font-medium"
          >
            Clear all ({activeFilterCount})
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Search and Condition Filter - Share same row */}
        <div className="lg:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Search Questions
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by question text..."
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-coral-500 focus:border-coral-500"
            />
          </div>
        </div>

        {/* Condition Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Condition
          </label>
          <select
            value={conditionFilter}
            onChange={(e) => onConditionChange(e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-coral-500 focus:border-coral-500"
          >
            <option value="live">🟢 Live</option>
            <option value="beta">🧪 Beta</option>
            <option value="inactive">⚫ Inactive</option>
          </select>
        </div>

        {/* Foundation Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Foundation
          </label>
          <select
            value={foundationFilter}
            onChange={(e) => onFoundationChange(e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-coral-500 focus:border-coral-500"
          >
            <option value="all">All Foundations</option>
            {availableFoundations.map(foundation => (
              <option key={foundation} value={foundation}>
                {foundation ? foundation.charAt(0).toUpperCase() + foundation.slice(1).replace('_', ' ') : ''}
              </option>
            ))}
          </select>
        </div>

        {/* Vibe Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Vibe
          </label>
          <select
            value={vibeFilter}
            onChange={(e) => onVibeChange(e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-coral-500 focus:border-coral-500"
          >
            <option value="all">All Vibes</option>
            {availableVibes.map(vibe => (
              <option key={vibe} value={vibe}>
                {vibe ? vibe.charAt(0).toUpperCase() + vibe.slice(1) : ''}
              </option>
            ))}
          </select>
        </div>

        {/* Directed Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Question Type
          </label>
          <select
            value={directedFilter}
            onChange={(e) => onDirectedChange(e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-coral-500 focus:border-coral-500"
          >
            <option value="all">All Types</option>
            <option value="universal">👥 Universal</option>
            <option value="directed">🎯 Directed</option>
          </select>
        </div>

        {/* Relationship Stage Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Relationship Stage
          </label>
          <select
            value={relationshipStageFilter}
            onChange={(e) => onRelationshipStageChange(e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-coral-500 focus:border-coral-500"
          >
            <option value="all">All Stages</option>
            {availableRelationshipStages.map(stage => (
              <option key={stage.id} value={stage.id}>
                {stage.name}
              </option>
            ))}
          </select>
        </div>

        {/* Date From */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Created After
          </label>
          <input
            type="date"
            value={dateFromFilter}
            onChange={(e) => onDateFromChange(e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-coral-500 focus:border-coral-500"
          />
        </div>

        {/* Date To */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Created Before
          </label>
          <div className="flex gap-2">
            <input
              type="date"
              value={dateToFilter}
              onChange={(e) => onDateToChange(e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-coral-500 focus:border-coral-500"
            />
            {(dateFromFilter || dateToFilter) && (
              <button
                onClick={onClearDates}
                className="px-3 py-2 text-gray-400 hover:text-gray-600 transition-colors"
                title="Clear date filters"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
