// File: app/rfadmin/question-mgmt/components/upload/template-downloader.tsx
// Created: 2026-01-21
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Template Download Component

'use client';

import { FileSpreadsheet, FileText, Download } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function TemplateDownloader() {
  const handleDownloadXLSX = () => {
    // TODO: Generate XLSX template
    console.log('Download XLSX template');
  };

  const handleDownloadCSV = () => {
    // TODO: Generate CSV template
    console.log('Download CSV template');
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <Download className="w-6 h-6 text-blue-600" />
          </div>
        </div>

        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Download Template
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Download a template file with all required column headers and one example question to get started.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* XLSX Template */}
            <div className="border border-gray-200 rounded-lg p-4 hover:border-green-300 hover:bg-green-50/30 transition-colors">
              <div className="flex items-start gap-3">
                <FileSpreadsheet className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-gray-900 mb-1">
                    Excel Template
                  </h4>
                  <p className="text-xs text-gray-600 mb-3">
                    XLSX format with example row and instructions sheet
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleDownloadXLSX}
                    className="w-full"
                  >
                    <FileSpreadsheet className="w-4 h-4 mr-2" />
                    Download XLSX
                  </Button>
                </div>
              </div>
            </div>

            {/* CSV Template */}
            <div className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 hover:bg-blue-50/30 transition-colors">
              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-gray-900 mb-1">
                    CSV Template
                  </h4>
                  <p className="text-xs text-gray-600 mb-3">
                    Plain text format (UTF-8) with example row
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleDownloadCSV}
                    className="w-full"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Download CSV
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Field Requirements */}
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <p className="text-xs font-semibold text-gray-700 mb-2">Required Fields:</p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-gray-600">
              <div>• question_text</div>
              <div>• foundation</div>
              <div>• vibe (chill, bold, wild)</div>
              <div>• player_number</div>
              <div>• directed (true or empty)</div>
              <div>• template_if_directed</div>
              <div>• character_count</div>
              <div>• why_it_matters</div>
              <div>• book_recommendation</div>
              <div>• amazon_link</div>
              <div>• relationship_stage</div>
              <div>• target_audience</div>
            </div>
            <p className="text-xs text-gray-500 mt-2 italic">
              Optional: formula_number, formula_name
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
