// File: app/rfadmin/question-mgmt/components/duplicates-tab.tsx
// Created: 2024-12-23
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Duplicates Detection Tab (Phase 2B)

'use client';

import { AlertTriangle } from 'lucide-react';

export function DuplicatesTab() {
  return (
    <div className="space-y-6">
      {/* Coming Soon Banner */}
      <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-8 h-8 text-amber-600" />
          </div>
          
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Duplicate Detection - Coming in Phase 2B
          </h3>
          
          <p className="text-gray-600 mb-6">
            Advanced semantic similarity detection to identify and merge duplicate questions across your entire database.
          </p>

          <div className="bg-gray-50 rounded-lg p-4 text-left">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Planned Features:</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-coral-500 mt-0.5">•</span>
                <span>Semantic similarity scoring (AI-powered)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-coral-500 mt-0.5">•</span>
                <span>Exact match detection (combo_key validation)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-coral-500 mt-0.5">•</span>
                <span>Side-by-side comparison view</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-coral-500 mt-0.5">•</span>
                <span>Merge suggestions with one-click resolution</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-coral-500 mt-0.5">•</span>
                <span>Configurable sensitivity threshold</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Current Status */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0">
            <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-blue-900">Status Update</h4>
            <p className="mt-1 text-sm text-blue-700">
              Phase 2A focuses on Browse, Build, and Export functionality. Duplicate detection will be implemented in Phase 2B with advanced AI-powered similarity matching.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
