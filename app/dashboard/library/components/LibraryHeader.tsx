// File: app/dashboard/library/components/LibraryHeader.tsx
// Created: 2026-01-06
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Library Header with Stats and Search (Updated Status System)
// CHANGES v2.0.0: Updated to use new status field names (next, reading, read)

'use client';

import React from 'react';
import { BookOpen, BookmarkCheck, CheckCircle, Search, TrendingUp } from 'lucide-react';

interface LibraryHeaderProps {
  totalBooks: number;
  stats: {
    next: number;
    reading: number;
    read: number;
    totalUnlocked: number;
  };
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
}

export function LibraryHeader({ 
  totalBooks, 
  stats,
  searchQuery = '',
  onSearchChange 
}: LibraryHeaderProps) {
  
  const completionPercentage = stats.totalUnlocked > 0 
    ? Math.round((stats.read / stats.totalUnlocked) * 100)
    : 0;

  return (
    <div className="space-y-6">
      {/* Title Section */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Your Library
        </h1>
        <p className="text-gray-600">
          {totalBooks > 0 
            ? `${totalBooks} expert-curated books to deepen your relationship`
            : 'Expert-curated books to deepen your relationship'}
        </p>
      </div>

      {/* Stats Dashboard */}
      {stats.totalUnlocked > 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-coral-500" />
            <h2 className="text-lg font-bold text-gray-900">
              Your Reading Progress
            </h2>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Total Unlocked */}
            <div className="text-center p-4 bg-gradient-to-br from-coral-50 to-peach-50 rounded-xl">
              <div className="text-3xl font-bold text-coral-500 mb-1">
                {stats.totalUnlocked}
              </div>
              <div className="text-sm text-gray-600">Books Unlocked</div>
              <div className="text-xs text-gray-500 mt-1">
                {totalBooks > 0 && `of ${totalBooks} total`}
              </div>
            </div>

            {/* Next (To Read) */}
            <div className="text-center p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center justify-center gap-2 mb-1">
                <BookOpen className="w-5 h-5 text-gray-700" />
                <div className="text-3xl font-bold text-gray-900">
                  {stats.next}
                </div>
              </div>
              <div className="text-sm text-gray-600">Next</div>
            </div>

            {/* Reading */}
            <div className="text-center p-4 bg-coral-50 rounded-xl">
              <div className="flex items-center justify-center gap-2 mb-1">
                <BookmarkCheck className="w-5 h-5 text-coral-500" />
                <div className="text-3xl font-bold text-coral-500">
                  {stats.reading}
                </div>
              </div>
              <div className="text-sm text-gray-600">Reading</div>
            </div>

            {/* Read (Completed) */}
            <div className="text-center p-4 bg-green-50 rounded-xl">
              <div className="flex items-center justify-center gap-2 mb-1">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <div className="text-3xl font-bold text-green-500">
                  {stats.read}
                </div>
              </div>
              <div className="text-sm text-gray-600">Read</div>
              {completionPercentage > 0 && (
                <div className="text-xs text-gray-500 mt-1">
                  {completionPercentage}% done
                </div>
              )}
            </div>
          </div>

          {/* Progress Bar */}
          {stats.totalUnlocked > 0 && (
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs text-gray-600 mb-2">
                <span>Overall Progress</span>
                <span className="font-semibold">
                  {stats.read} / {stats.totalUnlocked} books read
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-green-400 to-green-500 rounded-full transition-all duration-500"
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Search Bar */}
      {totalBooks > 0 && (
        <div className="relative">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Search className="w-5 h-5 text-gray-400" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Search books by title, author, or foundation..."
            className="
              w-full 
              pl-12 pr-4 py-4
              bg-white 
              border border-gray-200 
              rounded-xl 
              shadow-sm
              text-gray-900 placeholder-gray-500
              focus:outline-none focus:ring-2 focus:ring-coral-500 focus:border-transparent
              transition-all
            "
          />
        </div>
      )}
    </div>
  );
}
