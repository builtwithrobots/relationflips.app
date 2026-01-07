// File: app/dashboard/library/components/LibraryHeader.tsx
// Created: 2026-01-06
// Version: 3.0.0
// Last Version: 2.0.0
// RelationFlips™ - Library Header with Progress Stats (Search Moved to Filters)
// CHANGES v3.0.0: Removed search bar (moved to LibraryFilters), kept reading progress stats

'use client';

import React from 'react';
import { BookOpen, BookmarkCheck, CheckCircle, TrendingUp } from 'lucide-react';

interface LibraryHeaderProps {
  totalBooks: number;
  stats: {
    next: number;
    reading: number;
    read: number;
    totalUnlocked: number;
  };
}

export function LibraryHeader({ totalBooks, stats }: LibraryHeaderProps) {
  const completionPercentage = stats.totalUnlocked > 0 
    ? Math.round((stats.read / stats.totalUnlocked) * 100)
    : 0;

  return (
    <div className="space-y-6">
      {/* Title Section */}
      <div className="text-center">
        <div className="inline-flex items-center justify-center gap-3 mb-4">
          <BookOpen className="w-10 h-10 text-coral-500" />
          <h1 className="text-4xl font-bold text-gray-900">
            My Library
          </h1>
        </div>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          {totalBooks > 0 
            ? `${totalBooks} expert-curated books to deepen your relationship`
            : 'Your personalized collection of expert-curated relationship books'}
        </p>
      </div>

      {/* Stats Dashboard - Reading Progress Tracker */}
      {stats.totalUnlocked > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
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
              {totalBooks > 0 && (
                <div className="text-xs text-gray-500 mt-1">
                  of {totalBooks} total
                </div>
              )}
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
    </div>
  );
}
