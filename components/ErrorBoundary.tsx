// File: components/ErrorBoundary.tsx
// Created: 2024-12-01
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Elite error boundary with comprehensive context logging

'use client';

import React, { Component, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { logError, incrementRetryCount, resetRetryCount } from '@/lib/error-utils';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
  componentName?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // ELITE ERROR LOGGING with full context
    logError(error, 'component-error', {
      component: this.props.componentName || 'ErrorBoundary',
      errorInfo: {
        componentStack: errorInfo.componentStack,
      },
    });

    // Call custom error handler if provided
    this.props.onError?.(error, errorInfo);
  }

  resetError = () => {
    incrementRetryCount();
    
    this.setState({
      hasError: false,
      error: null,
    });
  };

  componentWillUnmount() {
    // Reset retry counter when component unmounts successfully
    if (!this.state.hasError) {
      resetRetryCount();
    }
  }

  render() {
    if (this.state.hasError) {
      // Use custom fallback if provided
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Default error UI
      return (
        <div className="rounded-xl bg-coral-50 border border-coral-200 p-6 my-4">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-coral-100">
                <AlertTriangle className="w-5 h-5 text-coral-600" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Something went wrong
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                We couldn't load this section. Try again or continue browsing.
              </p>
              <button
                onClick={this.resetError}
                className="inline-flex items-center gap-2 px-4 py-2 bg-coral-600 hover:bg-coral-700 text-white text-sm font-medium rounded-lg transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                Try again
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// Hook for functional component error boundaries
export function useErrorHandler() {
  const [error, setError] = React.useState<Error | null>(null);

  React.useEffect(() => {
    if (error) {
      throw error;
    }
  }, [error]);

  return setError;
}
