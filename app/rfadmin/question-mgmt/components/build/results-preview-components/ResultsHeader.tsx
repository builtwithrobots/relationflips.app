// File: app/rfadmin/question-mgmt/components/build/results-preview-components/ResultsHeader.tsx
// Created: 2024-12-29
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Results Preview Header with Actions
// PURPOSE: Extracted from results-preview.tsx for better maintainability

'use client';

import { CheckCircle, RefreshCw, Download, Loader2 } from 'lucide-react';

interface ResultsHeaderProps {
  selectedCount: number;
  totalCount: number;
  metadata: {
    cost_usd: number;
    response_time_ms: number;
    tokens_used: { input: number; output: number };
    formulas_used: number;
  } | null;
  isAccepting: boolean;
  onExport: () => void;
  onRegenerate: () => void;
  onAccept: () => void;
}

export function ResultsHeader({
  selectedCount,
  totalCount,
  metadata,
  isAccepting,
  onExport,
  onRegenerate,
  onAccept
}: ResultsHeaderProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-0 z-10 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Generated Questions</h3>
          <p className="text-sm text-gray-600 mt-1">
            {selectedCount} of {totalCount} selected
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onExport}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
          <button
            onClick={onRegenerate}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <RefreshCw className="w-4 h-4" />
            Regenerate
          </button>
          <button
            onClick={onAccept}
            disabled={selectedCount === 0 || isAccepting}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white disabled:opacity-50"
            style={{ backgroundColor: '#ff6f61' }}
          >
            {isAccepting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Accepting...
              </>
            ) : (
              <>
                <CheckCircle className="w-4 h-4" />
                Accept Selected ({selectedCount})
              </>
            )}
          </button>
        </div>
      </div>

      {/* Metadata */}
      {metadata && (
        <div className="grid grid-cols-4 gap-4 pt-4 border-t border-gray-200">
          <div>
            <p className="text-xs text-gray-600">Cost</p>
            <p className="text-sm font-semibold text-gray-900">
              ${metadata.cost_usd.toFixed(4)}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-600">Response Time</p>
            <p className="text-sm font-semibold text-gray-900">
              {(metadata.response_time_ms / 1000).toFixed(1)}s
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-600">Tokens</p>
            <p className="text-sm font-semibold text-gray-900">
              {metadata.tokens_used.input + metadata.tokens_used.output}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-600">Formulas</p>
            <p className="text-sm font-semibold text-gray-900">
              {metadata.formulas_used}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
