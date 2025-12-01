// File: app/global-error.tsx
// Created: 2024-12-01
// Version: 1.0.0
// RelationFlips™ - Global error boundary for critical failure recovery

'use client';

import { useEffect } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    // Log critical error
    console.error('Global error caught:', error);
  }, [error]);

  return (
    <html>
      <body>
        <div className="min-h-screen bg-gradient-to-br from-coral-50 via-peach-50 to-white flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
            {/* Error Icon */}
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-coral-100 mb-6">
              <AlertTriangle className="w-10 h-10 text-coral-600" />
            </div>

            {/* Critical Error Message */}
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Oops! Something went wrong
            </h1>
            <p className="text-gray-600 mb-8">
              We encountered an unexpected error. Please refresh the page to continue.
            </p>

            {/* Reload Button */}
            <button
              onClick={reset}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-coral-600 hover:bg-coral-700 text-white font-semibold rounded-lg transition-colors w-full"
            >
              <RefreshCw className="w-5 h-5" />
              Reload page
            </button>

            {/* Support Message */}
            <p className="mt-8 text-sm text-gray-500">
              If this keeps happening, please contact{' '}
              <a
                href="mailto:support@relationflips.com"
                className="text-coral-600 hover:text-coral-700 font-medium"
              >
                support@relationflips.com
              </a>
            </p>

            {/* Error Reference */}
            {error.digest && (
              <p className="mt-4 text-xs text-gray-400">
                Error ID: {error.digest}
              </p>
            )}
          </div>
        </div>
      </body>
    </html>
  );
}
