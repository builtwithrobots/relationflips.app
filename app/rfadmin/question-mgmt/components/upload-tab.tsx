// File: app/rfadmin/question-mgmt/components/upload-tab.tsx
// Created: 2026-02-01
// Version: 1.0.0
// RelationFlips™ - CSV Upload Tab Component

'use client';

import { useState } from 'react';
import { Upload, Download, FileSpreadsheet, AlertCircle, CheckCircle2 } from 'lucide-react';

export function UploadTab() {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadTemplate = async () => {
    setIsDownloading(true);
    try {
      const response = await fetch('/api/admin/questions/template');

      if (!response.ok) {
        throw new Error('Failed to download template');
      }

      // Get the blob and create download link
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `relationflips-questions-template-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Download error:', error);
      alert('Failed to download template. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-coral-100 rounded-full flex items-center justify-center">
              <Upload className="w-6 h-6 text-coral-600" />
            </div>
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Bulk Question Upload
            </h2>
            <p className="text-gray-600">
              Upload questions in bulk using CSV. Perfect for working with Claude or other AI tools to generate question batches.
            </p>
          </div>
        </div>
      </div>

      {/* Step 1: Download Template */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-8 h-8 bg-coral-500 text-white rounded-full flex items-center justify-center font-semibold text-sm">
            1
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Download CSV Template
            </h3>
            <p className="text-gray-600 mb-4">
              Start by downloading our CSV template. It includes example questions and detailed instructions for each column.
            </p>

            <button
              onClick={handleDownloadTemplate}
              disabled={isDownloading}
              className="inline-flex items-center gap-2 px-4 py-2 bg-coral-500 text-white rounded-lg hover:bg-coral-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isDownloading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                  <span>Downloading...</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Download Template</span>
                </>
              )}
            </button>

            {/* Template info */}
            <div className="mt-4 bg-gray-50 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Template Includes:</h4>
              <ul className="space-y-1 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span>11 required columns with detailed instructions</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span>3 example questions (1 universal, 1 directed, 1 short)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span>Valid values for foundation, vibe, and player_number</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span>Character count guidelines (max 180)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Step 2: Fill Out Template */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-8 h-8 bg-gray-300 text-white rounded-full flex items-center justify-center font-semibold text-sm">
            2
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Fill Out Questions
            </h3>
            <p className="text-gray-600 mb-4">
              Use Claude, ChatGPT, or any tool to generate questions, then paste into the CSV template. Follow the v5.1 Elite prompt guidelines.
            </p>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold text-blue-900 mb-1">Pro Tip:</p>
                  <p className="text-blue-700">
                    Use Claude Code with the v5.1 Elite prompt to generate question batches. Copy the JSON output and convert to CSV format, or manually fill the template.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-2 text-sm text-gray-600">
              <p className="font-semibold text-gray-900">Required Fields:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li><strong>question_text</strong> OR <strong>template_if_directed</strong> (one required)</li>
                <li><strong>foundation</strong> - must be valid foundation name</li>
                <li><strong>vibe</strong> - chill, bold, or wild</li>
                <li><strong>character_count</strong> - max 180 (excluding tokens)</li>
                <li><strong>why_it_matters</strong> - 20-100 chars, friend tone</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Step 3: Upload (Coming Soon) */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 opacity-60">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-8 h-8 bg-gray-300 text-white rounded-full flex items-center justify-center font-semibold text-sm">
            3
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Upload CSV File
              <span className="ml-2 text-sm font-normal text-gray-500">(Coming in next update)</span>
            </h3>
            <p className="text-gray-600 mb-4">
              Drag and drop your filled CSV file, or click to browse. The system will validate all questions before importing.
            </p>

            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <FileSpreadsheet className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500 text-sm">
                CSV upload functionality coming soon
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Help Section */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
        <h4 className="text-sm font-semibold text-gray-900 mb-3">Need Help?</h4>
        <div className="space-y-2 text-sm text-gray-600">
          <p>
            <strong>Q: What happens to uploaded questions?</strong><br />
            A: All uploaded questions are imported with <code className="bg-gray-200 px-1 rounded">content_status: draft</code>. You can review and edit them in the Browse tab before publishing.
          </p>
          <p>
            <strong>Q: How do I format directed questions?</strong><br />
            A: Use [HOST] and [GUEST] tokens in the <code className="bg-gray-200 px-1 rounded">template_if_directed</code> column. Leave <code className="bg-gray-200 px-1 rounded">question_text</code> empty and set <code className="bg-gray-200 px-1 rounded">directed: true</code>.
          </p>
          <p>
            <strong>Q: What if my CSV has errors?</strong><br />
            A: The upload validator will show you exactly which rows have issues and what needs to be fixed. No questions are imported until all validation passes.
          </p>
        </div>
      </div>
    </div>
  );
}
