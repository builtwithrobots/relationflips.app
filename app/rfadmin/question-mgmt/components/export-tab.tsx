// File: app/rfadmin/question-mgmt/components/export-tab.tsx
// Created: 2024-12-23
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Export Questions Tab (Phase 2B)

'use client';

import { Download, FileText, FileSpreadsheet } from 'lucide-react';

export function ExportTab() {
  return (
    <div className="space-y-6">
      {/* Coming Soon Banner */}
      <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Download className="w-8 h-8 text-green-600" />
          </div>
          
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Export Questions - Coming in Phase 2B
          </h3>
          
          <p className="text-gray-600 mb-6">
            Export your question database in multiple formats with advanced filtering and customization options.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {/* CSV Export */}
            <div className="bg-gray-50 rounded-lg p-4 text-left border border-gray-200">
              <div className="flex items-center gap-3 mb-2">
                <FileSpreadsheet className="w-5 h-5 text-green-600" />
                <h4 className="text-sm font-semibold text-gray-900">CSV Export</h4>
              </div>
              <ul className="space-y-1 text-xs text-gray-600">
                <li>• All 60 columns included</li>
                <li>• Excel-compatible format</li>
                <li>• UTF-8 encoding</li>
                <li>• Filter before export</li>
              </ul>
            </div>

            {/* JSON Export */}
            <div className="bg-gray-50 rounded-lg p-4 text-left border border-gray-200">
              <div className="flex items-center gap-3 mb-2">
                <FileText className="w-5 h-5 text-blue-600" />
                <h4 className="text-sm font-semibold text-gray-900">JSON Export</h4>
              </div>
              <ul className="space-y-1 text-xs text-gray-600">
                <li>• Structured data format</li>
                <li>• API integration ready</li>
                <li>• Preserves data types</li>
                <li>• Custom field selection</li>
              </ul>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 text-left">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Additional Features:</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-coral-500 mt-0.5">•</span>
                <span>Export filtered results (respects Browse tab filters)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-coral-500 mt-0.5">•</span>
                <span>Custom column selection</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-coral-500 mt-0.5">•</span>
                <span>Batch export with progress tracking</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-coral-500 mt-0.5">•</span>
                <span>Export templates for different use cases</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-coral-500 mt-0.5">•</span>
                <span>Scheduled exports (future enhancement)</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Current Workaround */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0">
            <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-blue-900">Temporary Solution</h4>
            <p className="mt-1 text-sm text-blue-700">
              Until Phase 2B, you can export questions directly from Supabase Dashboard → Table Editor → Export to CSV. The built-in export feature will provide better filtering, formatting, and automation options.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
