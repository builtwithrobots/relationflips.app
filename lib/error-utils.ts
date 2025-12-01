// File: lib/error-utils.ts
// Created: 2024-12-01
// Version: 1.1.0
// Last Version: 1.0.2
// RelationFlips™ - Elite error logging with comprehensive context capture

import { captureErrorContext, createErrorFingerprint, type ErrorContext } from './error-context';
import { addBreadcrumb } from './breadcrumb-tracker';

type ErrorType = 'route-error' | 'component-error' | 'api-error' | 'unknown';

/**
 * ELITE ERROR LOGGING
 * Captures comprehensive context visible in Vercel Runtime Logs
 * Includes: device info, network history, user interactions, performance metrics
 */
export function logError(
  error: Error,
  type: ErrorType = 'unknown',
  additionalContext?: Partial<ErrorContext>
): void {
  // Capture full error context
  const context = captureErrorContext(additionalContext);
  
  // Create error fingerprint for grouping
  const fingerprint = createErrorFingerprint(error);
  
  // Build comprehensive error log
  const errorLog = {
    // Core error info
    timestamp: new Date().toISOString(),
    type,
    message: error.message,
    stack: error.stack,
    fingerprint,
    
    // User & Session
    userId: context.userId,
    userEmail: context.userEmail,
    sessionId: context.sessionId,
    subscriptionTier: context.subscriptionTier,
    
    // RelationFlips-specific state
    relationFlipsState: context.relationFlipsState,
    
    // Location
    url: context.url,
    pathname: context.pathname,
    queryParams: context.queryParams,
    referrer: context.referrer,
    
    // Device & Browser
    device: context.device,
    
    // Performance
    performance: context.performance,
    
    // Network History (last 10 requests)
    networkHistory: context.networkHistory,
    failedRequests: context.networkHistory.filter(r => r.failed),
    
    // User Interactions (last 20 actions)
    breadcrumbs: context.breadcrumbs.slice(-20),
    
    // Console Logs (last 30)
    recentLogs: context.consoleLogs.slice(-30),
    
    // Storage (sanitized)
    localStorage: context.localStorage,
    sessionStorage: context.sessionStorage,
    
    // Auth Health
    authHealth: context.authHealth,
    
    // Error Recovery
    errorRecovery: context.errorRecovery,
    
    // Component context
    component: context.component,
    action: context.action,
  };

  // Log to console (visible in Vercel Runtime Logs)
  console.error('🚨 ERROR LOGGED:', JSON.stringify(errorLog, null, 2));
  
  // Record error in history for recovery tracking
  recordErrorInHistory(fingerprint);
  
  // Add breadcrumb
  addBreadcrumb('custom', `Error: ${error.message}`, { type, fingerprint });
}

/**
 * Records error in session history for tracking retries
 */
function recordErrorInHistory(fingerprint: string): void {
  if (typeof window === 'undefined') return;
  
  try {
    const history = JSON.parse(sessionStorage.getItem('rf_error_history') || '[]');
    history.push({
      fingerprint,
      timestamp: new Date().toISOString(),
    });
    
    // Keep last 10 errors
    if (history.length > 10) {
      history.shift();
    }
    
    sessionStorage.setItem('rf_error_history', JSON.stringify(history));
  } catch {
    // Ignore storage errors
  }
}

/**
 * Formats error message for display to users
 */
export function formatErrorMessage(error: Error): string {
  const errorMessages: Record<string, string> = {
    'Network request failed': 'Connection issue. Please check your internet.',
    'Failed to fetch': 'Connection issue. Please try again.',
    'Unauthorized': 'Please sign in to continue.',
    'Forbidden': "You don't have permission to access this.",
    'Not found': "We couldn't find what you're looking for.",
  };

  for (const [pattern, message] of Object.entries(errorMessages)) {
    if (error.message.includes(pattern)) {
      return message;
    }
  }

  return 'Something went wrong. Please try again.';
}

/**
 * Determines if error should be reported to tracking service
 */
export function shouldReportError(error: Error): boolean {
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
 * API error handler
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

/**
 * Increments retry counter
 */
export function incrementRetryCount(): void {
  if (typeof window === 'undefined') return;
  
  const current = parseInt(sessionStorage.getItem('rf_error_retry_count') || '0');
  sessionStorage.setItem('rf_error_retry_count', (current + 1).toString());
}

/**
 * Resets retry counter
 */
export function resetRetryCount(): void {
  if (typeof window === 'undefined') return;
  sessionStorage.removeItem('rf_error_retry_count');
}
