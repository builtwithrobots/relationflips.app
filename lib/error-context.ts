// File: lib/error-context.ts
// Created: 2024-12-01
// Version: 1.0.2
// Last Version: 1.0.1
// RelationFlips™ - Elite error context capture for Vercel logs

import { useUser } from '@clerk/nextjs';

export interface ErrorContext {
  // User & Session
  userId?: string;
  userEmail?: string;
  sessionId?: string;
  subscriptionTier?: 'standard' | 'plus';
  
  // RelationFlips State
  relationFlipsState?: {
    currentQuestionId?: number;
    sessionProgress?: string;
    vibeLevel?: 'chill' | 'bold' | 'wild';
    foundation?: string;
    participantNames?: string[];
    sessionType?: 'couple' | 'group' | 'solo';
  };
  
  // Location & Navigation
  url: string;
  pathname: string;
  queryParams: Record<string, string>;
  referrer: string;
  navigationHistory: string[];
  
  // Device & Browser
  device: {
    type: 'mobile' | 'tablet' | 'desktop';
    os: string;
    browser: string;
    browserVersion: string;
    screenResolution: string;
    viewport: string;
    touchEnabled: boolean;
    online: boolean;
  };
  
  // Performance
  performance: {
    memoryUsage?: string;
    pageLoadTime?: number;
    timeSinceLoad: number;
    timeSinceLastInteraction?: number;
    networkSpeed?: 'slow-2g' | '2g' | '3g' | '4g' | 'offline';
  };
  
  // Network History
  networkHistory: Array<{
    url: string;
    method: string;
    status: number;
    duration: number;
    timestamp: string;
    failed: boolean;
  }>;
  
  // User Interactions
  breadcrumbs: Array<{
    type: 'click' | 'input' | 'navigation' | 'api';
    message: string;
    timestamp: string;
    data?: Record<string, unknown>;
  }>;
  
  // Console Logs
  consoleLogs: Array<{
    level: 'log' | 'warn' | 'error';
    message: string;
    timestamp: string;
  }>;
  
  // Application State
  localStorage: Record<string, unknown>;
  sessionStorage: Record<string, unknown>;
  
  // Auth Health
  authHealth: {
    clerkSessionValid: boolean;
    tokenExpiry?: string;
    lastAuthCheck?: string;
  };
  
  // Error Recovery
  errorRecovery: {
    retryCount: number;
    lastErrorTime?: string;
    sameErrorFingerprint: boolean;
  };
  
  // Component Context
  component?: string;
  action?: string;
  
  // Custom fields
  [key: string]: unknown;
}

/**
 * Captures comprehensive error context for debugging
 */
export function captureErrorContext(additionalContext?: Partial<ErrorContext>): ErrorContext {
  const context: ErrorContext = {
    // Location
    url: typeof window !== 'undefined' ? window.location.href : '',
    pathname: typeof window !== 'undefined' ? window.location.pathname : '',
    queryParams: typeof window !== 'undefined' ? Object.fromEntries(new URLSearchParams(window.location.search)) : {},
    referrer: typeof document !== 'undefined' ? document.referrer : '',
    navigationHistory: getNavigationHistory(),
    
    // Device & Browser
    device: getDeviceInfo(),
    
    // Performance
    performance: getPerformanceInfo(),
    
    // Network History
    networkHistory: getNetworkHistory(),
    
    // Breadcrumbs
    breadcrumbs: getBreadcrumbs(),
    
    // Console Logs
    consoleLogs: getConsoleLogs(),
    
    // Storage (sanitized)
    localStorage: getSanitizedStorage('localStorage'),
    sessionStorage: getSanitizedStorage('sessionStorage'),
    
    // Auth Health
    authHealth: getAuthHealth(),
    
    // Error Recovery
    errorRecovery: getErrorRecoveryInfo(),
    
    // Additional context
    ...additionalContext,
  };
  
  return context;
}

/**
 * Gets device and browser information
 */
function getDeviceInfo() {
  if (typeof window === 'undefined') {
    return {
      type: 'desktop' as const,
      os: 'unknown',
      browser: 'unknown',
      browserVersion: 'unknown',
      screenResolution: 'unknown',
      viewport: 'unknown',
      touchEnabled: false,
      online: true,
    };
  }
  
  const ua = navigator.userAgent;
  
  // Device type
  const isMobile = /iPhone|iPad|iPod|Android/i.test(ua);
  const isTablet = /iPad|Android/i.test(ua) && !/Mobile/i.test(ua);
  const type: 'mobile' | 'tablet' | 'desktop' = isMobile ? 'mobile' : isTablet ? 'tablet' : 'desktop';
  
  // OS
  let os = 'unknown';
  if (/Windows/i.test(ua)) os = 'Windows';
  else if (/Mac/i.test(ua)) os = 'macOS';
  else if (/iPhone|iPad|iPod/i.test(ua)) os = 'iOS';
  else if (/Android/i.test(ua)) os = 'Android';
  else if (/Linux/i.test(ua)) os = 'Linux';
  
  // Browser
  let browser = 'unknown';
  let browserVersion = 'unknown';
  if (/Chrome/i.test(ua) && !/Edge/i.test(ua)) {
    browser = 'Chrome';
    browserVersion = ua.match(/Chrome\/(\d+)/)?.[1] || 'unknown';
  } else if (/Safari/i.test(ua) && !/Chrome/i.test(ua)) {
    browser = 'Safari';
    browserVersion = ua.match(/Version\/(\d+)/)?.[1] || 'unknown';
  } else if (/Firefox/i.test(ua)) {
    browser = 'Firefox';
    browserVersion = ua.match(/Firefox\/(\d+)/)?.[1] || 'unknown';
  } else if (/Edge/i.test(ua)) {
    browser = 'Edge';
    browserVersion = ua.match(/Edge\/(\d+)/)?.[1] || 'unknown';
  }
  
  return {
    type,
    os,
    browser,
    browserVersion,
    screenResolution: `${window.screen.width}x${window.screen.height}`,
    viewport: `${window.innerWidth}x${window.innerHeight}`,
    touchEnabled: 'ontouchstart' in window,
    online: navigator.onLine,
  };
}

/**
 * Gets performance information
 */
function getPerformanceInfo() {
  if (typeof window === 'undefined' || !window.performance) {
    return {
      timeSinceLoad: 0,
    };
  }
  
  const perf = window.performance;
  const memory = (perf as any).memory;
  const navigation = perf.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
  
  // Network speed estimate
  const connection = (navigator as any).connection;
  const networkSpeed = connection?.effectiveType || undefined;
  
  return {
    memoryUsage: memory ? `${Math.round(memory.usedJSHeapSize / 1048576)}MB / ${Math.round(memory.jsHeapSizeLimit / 1048576)}MB` : undefined,
    pageLoadTime: navigation ? Math.round(navigation.loadEventEnd - navigation.fetchStart) : undefined,
    timeSinceLoad: Math.round(perf.now()),
    timeSinceLastInteraction: getTimeSinceLastInteraction(),
    networkSpeed,
  };
}

/**
 * Gets navigation history
 */
function getNavigationHistory(): string[] {
  if (typeof window === 'undefined') return [];
  
  // Get from session storage breadcrumbs
  const breadcrumbs = getBreadcrumbs();
  return breadcrumbs
    .filter((b: { type: string }) => b.type === 'navigation')
    .slice(-10)
    .map((b: { message: string }) => b.message);
}

/**
 * Gets network request history
 */
function getNetworkHistory() {
  if (typeof window === 'undefined') return [];
  
  try {
    const history = JSON.parse(sessionStorage.getItem('rf_network_history') || '[]');
    return history.slice(-10);
  } catch {
    return [];
  }
}

/**
 * Gets breadcrumb trail
 */
function getBreadcrumbs() {
  if (typeof window === 'undefined') return [];
  
  try {
    const breadcrumbs = JSON.parse(sessionStorage.getItem('rf_breadcrumbs') || '[]');
    return breadcrumbs.slice(-20);
  } catch {
    return [];
  }
}

/**
 * Gets console logs
 */
function getConsoleLogs() {
  if (typeof window === 'undefined') return [];
  
  try {
    const logs = JSON.parse(sessionStorage.getItem('rf_console_logs') || '[]');
    return logs.slice(-50);
  } catch {
    return [];
  }
}

/**
 * Gets sanitized storage (removes sensitive data)
 */
function getSanitizedStorage(storageType: 'localStorage' | 'sessionStorage'): Record<string, unknown> {
  if (typeof window === 'undefined') return {};
  
  try {
    const storage = storageType === 'localStorage' ? localStorage : sessionStorage;
    const sanitized: Record<string, unknown> = {};
    
    // Sensitive patterns to exclude
    const sensitivePatterns = ['token', 'secret', 'password', 'auth', 'clerk'];
    
    for (let i = 0; i < storage.length; i++) {
      const key = storage.key(i);
      if (!key) continue;
      
      // Skip sensitive keys
      if (sensitivePatterns.some(pattern => key.toLowerCase().includes(pattern))) {
        sanitized[key] = '[REDACTED]';
        continue;
      }
      
      try {
        const value = storage.getItem(key);
        sanitized[key] = value;
      } catch {
        sanitized[key] = '[ERROR READING]';
      }
    }
    
    return sanitized;
  } catch {
    return {};
  }
}

/**
 * Gets auth health status
 */
function getAuthHealth() {
  if (typeof window === 'undefined') {
    return {
      clerkSessionValid: false,
    };
  }
  
  try {
    // Check if Clerk session exists
    const clerkSession = sessionStorage.getItem('clerk-db-jwt');
    
    return {
      clerkSessionValid: !!clerkSession,
      lastAuthCheck: new Date().toISOString(),
    };
  } catch {
    return {
      clerkSessionValid: false,
    };
  }
}

/**
 * Gets error recovery information
 */
function getErrorRecoveryInfo() {
  if (typeof window === 'undefined') {
    return {
      retryCount: 0,
      sameErrorFingerprint: false,
    };
  }
  
  try {
    const errorHistory = JSON.parse(sessionStorage.getItem('rf_error_history') || '[]');
    const lastError = errorHistory[errorHistory.length - 1];
    
    return {
      retryCount: parseInt(sessionStorage.getItem('rf_error_retry_count') || '0'),
      lastErrorTime: lastError?.timestamp,
      sameErrorFingerprint: errorHistory.length > 1 && lastError?.fingerprint === errorHistory[errorHistory.length - 2]?.fingerprint,
    };
  } catch {
    return {
      retryCount: 0,
      sameErrorFingerprint: false,
    };
  }
}

/**
 * Gets time since last user interaction
 */
function getTimeSinceLastInteraction(): number | undefined {
  if (typeof window === 'undefined') return undefined;
  
  const lastInteraction = sessionStorage.getItem('rf_last_interaction');
  if (!lastInteraction) return undefined;
  
  return Date.now() - parseInt(lastInteraction);
}

/**
 * Creates error fingerprint for grouping similar errors
 */
export function createErrorFingerprint(error: Error): string {
  const stack = error.stack || '';
  const firstLine = stack.split('\n')[1] || '';
  return `${error.message}:${firstLine}`.slice(0, 100);
}
