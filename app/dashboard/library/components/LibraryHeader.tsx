// File: app/dashboard/library/components/LibraryHeader.tsx
// Created: 2026-01-06
// Version: 3.0.0
// Last Version: 2.0.0
// RelationFlips™ - Simplified Library Header (No Stats or Search)
// CHANGES v3.0.0: BREAKING - Removed stats dashboard and search bar (moved to LibraryFilters)

'use client';

import React from 'react';
import { BookOpen } from 'lucide-react';

export function LibraryHeader() {
  return (
    <div className="text-center">
      <div className="inline-flex items-center justify-center gap-3 mb-4">
        <BookOpen className="w-10 h-10 text-coral-500" />
        <h1 className="text-4xl font-bold text-gray-900">
          My Library
        </h1>
      </div>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto">
        Your personalized collection of expert-curated relationship books
      </p>
    </div>
  );
}
