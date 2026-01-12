// File: app/error.tsx
// Created: 2024-12-01
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - Elite route-level error boundary with comprehensive logging
// CHANGES v1.2.0: Added PostHog exception tracking

'use client';

import { useEffect } from 'react';
import { usePostHog } from 'posthog-js/react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import { logError, incrementRetryCount } from '@/lib/error-utils';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  const posthog = usePostHog();

  useEffect(() => {
    // ELITE ERROR LOGGING with full context
    logError(error, 'route-error', {
      digest: error.digest,
    });

    // PostHog exception tracking
    posthog?.captureException(error);
  }, [error, posthog]);

  const handleReset = () => {
    incrementRetryCount();
    reset();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-coral-50 via-peach-50 to-white flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-coral-100 mb-6">
          <AlertTriangle className="w-8 h-8 text-coral-600" />
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-3">
          Something went wrong
        </h1>

        <p className="text-gray-600 mb-8">
          Don't worry - this happens sometimes. We've logged the issue and will look into it.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleReset}
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-coral-600 hover:bg-coral-700 text-white font-medium rounded-lg transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Try again
          </button>

          <a
            href="/"
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium rounded-lg transition-colors"
          >
            <Home className="w-4 h-4" />
            Go home
          </a>
        </div>

        {error.digest && (
          <p className="mt-6 text-xs text-gray-400">
            Reference: {error.digest}
          </p>
        )}
      </div>
    </div>
  );
}
