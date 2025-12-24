// File: app/rfadmin/question-mgmt/components/build-tab.tsx
// Created: 2024-12-23
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - AI Question Builder Tab (Phase 2B)

'use client';

import { Sparkles, Wand2, Zap } from 'lucide-react';

export function BuildTab() {
  return (
    <div className="space-y-6">
      {/* Coming Soon Banner */}
      <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-coral-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-coral-600" />
          </div>
          
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            AI Question Builder - Coming in Phase 2B
          </h3>
          
          <p className="text-gray-600 mb-8">
            Generate psychology-backed relationship questions using Claude Sonnet 4 with our proprietary prompt engineering system.
          </p>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Step 1: Parameters */}
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-lg p-6 border border-blue-200">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wand2 className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="text-sm font-bold text-gray-900 mb-2">Step 1: Parameters</h4>
              <ul className="space-y-1 text-xs text-gray-600 text-left">
                <li>• Select foundation</li>
                <li>• Choose vibe (chill/bold/wild)</li>
                <li>• Set life stage</li>
                <li>• Define target audience</li>
                <li>• Specify quantity</li>
              </ul>
            </div>

            {/* Step 2: Prompt Engineering */}
            <div className="bg-gradient-to-br from-purple-50 to-white rounded-lg p-6 border border-purple-200">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-6 h-6 text-purple-600" />
              </div>
              <h4 className="text-sm font-bold text-gray-900 mb-2">Step 2: Prompt</h4>
              <ul className="space-y-1 text-xs text-gray-600 text-left">
                <li>• Pre-loaded system prompt</li>
                <li>• Custom modifications</li>
                <li>• Psychology guidelines</li>
                <li>• Character optimization</li>
                <li>• Template preview</li>
              </ul>
            </div>

            {/* Step 3: Results */}
            <div className="bg-gradient-to-br from-green-50 to-white rounded-lg p-6 border border-green-200">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6 text-green-600" />
              </div>
              <h4 className="text-sm font-bold text-gray-900 mb-2">Step 3: Results</h4>
              <ul className="space-y-1 text-xs text-gray-600 text-left">
                <li>• Real-time AI streaming</li>
                <li>• Accept/reject individual</li>
                <li>• Bulk insert to database</li>
                <li>• Cost tracking</li>
                <li>• Generation history</li>
              </ul>
            </div>
          </div>

          {/* Advanced Features */}
          <div className="bg-gray-50 rounded-lg p-6 text-left">
            <h4 className="text-sm font-semibold text-gray-900 mb-4 text-center">Advanced AI Features:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-coral-500 mt-0.5">•</span>
                  <span>Claude Sonnet 4 integration (latest model)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-coral-500 mt-0.5">•</span>
                  <span>Psychology-backed prompt templates</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-coral-500 mt-0.5">•</span>
                  <span>Character count optimization (35-114 chars)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-coral-500 mt-0.5">•</span>
                  <span>Automatic combo_key generation</span>
                </li>
              </ul>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-coral-500 mt-0.5">•</span>
                  <span>Book recommendation pairing</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-coral-500 mt-0.5">•</span>
                  <span>"Why it matters" generation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-coral-500 mt-0.5">•</span>
                  <span>Directed vs universal auto-detection</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-coral-500 mt-0.5">•</span>
                  <span>Generation logging (ai_generation_log table)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Current Status */}
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0">
            <Sparkles className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-purple-900">AI Infrastructure Ready</h4>
            <p className="mt-1 text-sm text-purple-700">
              The ai_generation_log table with 33 columns is already deployed. Phase 2B will connect Claude Sonnet 4 API with streaming responses, cost tracking, and complete question generation workflow including the 3-step wizard interface.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function FileText({ className }: { className: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  );
}
