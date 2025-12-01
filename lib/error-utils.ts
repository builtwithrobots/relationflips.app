// File: lib/error-utils.ts
// Created: 2024-12-01
// Version: 1.0.2
// Last Version: 1.0.1
// RelationFlips™ - Error logging and formatting utilities

type ErrorContext = {
  userId?: string;
  sessionId?: string;
  component?: string;
  action?: string;
  [key: string]: unknown;
};

type ErrorType = 'route-error' | 'component-error' | 'api-error' | 'unknown';

/**
 * Logs errors with context for debugging
 * Errors are logged to console (visible to you in browser dev tools)
 * In production, these would be sent to an error tracking service
 */
export function logError(
  error: Error,
  type: ErrorType = 'unknown',
  context?: ErrorContext
): void {
  const errorLog = {
    timestamp: new Date().toISOString(),
    type,
    message: error.message,
    stack: error.stack,
    context,
  };

  // Log to console (visible in browser dev tools)
  console.error('Error logged:', errorLog);

  // TODO: Send to error tracking service (Sentry, LogRocket, etc.)
  // In production, you'd send this to a service like:
  // Sentry.captureException(error, { contexts: { custom: context } });
}

/**
 * Formats error message for display to users
 * Strips technical details and provides friendly message
 */
export function formatErrorMessage(error: Error): string {
  // Map common errors to user-friendly messages
  const errorMessages: Record<string, string> = {
    'Network request failed': 'Connection issue. Please check your internet.',
    'Failed to fetch': 'Connection issue. Please try again.',
    'Unauthorized': 'Please sign in to continue.',
    'Forbidden': "You don't have permission to access this.",
    'Not found': "We couldn't find what you're looking for.",
  };

  // Check for known error patterns
  for (const [pattern, message] of Object.entries(errorMessages)) {
    if (error.message.includes(pattern)) {
      return message;
    }
  }

  // Default friendly message
  return 'Something went wrong. Please try again.';
}

/**
 * Determines if error should be reported to tracking service
 * Some errors are expected (network issues) and shouldn't spam logs
 */
export function shouldReportError(error: Error): boolean {
  // Don't report common user-facing errors
  const ignorePatterns = [
    'Network request failed',
    'Failed to fetch',
    'AbortError',
    'user cancelled',
  ];

  return !ignorePatterns.some((pattern) =>
    error.message.toLowerCase().includes(pattern.toLowerCase())
  );
}

/**
 * Creates a sanitized error object safe to send to client
 * Removes sensitive information like stack traces
 */
export function sanitizeError(error: Error): {
  message: string;
  code?: string;
} {
  return {
    message: formatErrorMessage(error),
    code: 'name' in error ? (error as { name: string }).name : undefined,
  };
}

/**
 * API error handler - extracts error info from API responses
 */
export function handleAPIError(response: Response): Error {
  const status = response.status;
  
  switch (status) {
    case 400:
      return new Error('Invalid request. Please check your input.');
    case 401:
      return new Error('Please sign in to continue.');
    case 403:
      return new Error("You don't have permission to access this.");
    case 404:
      return new Error('Resource not found.');
    case 429:
      return new Error('Too many requests. Please try again later.');
    case 500:
      return new Error('Server error. Please try again.');
    default:
      return new Error('Something went wrong. Please try again.');
  }
}

/**
 * Wraps async functions with error handling
 * Usage: const safeFunction = withErrorHandling(myAsyncFunction);
 */
export function withErrorHandling<T extends (...args: unknown[]) => Promise<unknown>>(
  fn: T,
  errorHandler?: (error: Error) => void
): T {
  return (async (...args: unknown[]) => {
    try {
      return await fn(...args);
    } catch (error) {
      const err = error instanceof Error ? error : new Error('Unknown error');
      
      if (shouldReportError(err)) {
        logError(err, 'unknown');
      }
      
      if (errorHandler) {
        errorHandler(err);
      } else {
        throw err;
      }
    }
  }) as T;
}
