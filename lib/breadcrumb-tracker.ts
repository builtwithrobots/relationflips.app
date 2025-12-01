// File: lib/breadcrumb-tracker.ts
// Created: 2024-12-01
// Version: 1.0.0
// RelationFlips™ - User interaction breadcrumb tracking

interface Breadcrumb {
  type: 'click' | 'input' | 'navigation' | 'api' | 'custom';
  message: string;
  timestamp: string;
  data?: Record<string, unknown>;
}

const MAX_BREADCRUMBS = 50;

/**
 * Adds a breadcrumb to the trail
 */
export function addBreadcrumb(
  type: Breadcrumb['type'],
  message: string,
  data?: Record<string, unknown>
): void {
  if (typeof window === 'undefined') return;
  
  try {
    const breadcrumbs = getBreadcrumbs();
    
    breadcrumbs.push({
      type,
      message,
      timestamp: new Date().toISOString(),
      data,
    });
    
    // Keep only last MAX_BREADCRUMBS
    if (breadcrumbs.length > MAX_BREADCRUMBS) {
      breadcrumbs.shift();
    }
    
    sessionStorage.setItem('rf_breadcrumbs', JSON.stringify(breadcrumbs));
  } catch (error) {
    console.error('Failed to add breadcrumb:', error);
  }
}

/**
 * Gets all breadcrumbs
 */
export function getBreadcrumbs(): Breadcrumb[] {
  if (typeof window === 'undefined') return [];
  
  try {
    return JSON.parse(sessionStorage.getItem('rf_breadcrumbs') || '[]');
  } catch {
    return [];
  }
}

/**
 * Clears all breadcrumbs
 */
export function clearBreadcrumbs(): void {
  if (typeof window === 'undefined') return;
  sessionStorage.removeItem('rf_breadcrumbs');
}

/**
 * Auto-track click events
 */
export function initBreadcrumbTracking(): void {
  if (typeof window === 'undefined') return;
  
  // Track clicks
  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    const label = target.textContent?.slice(0, 50) || target.tagName;
    const id = target.id ? `#${target.id}` : '';
    const className = target.className ? `.${target.className.split(' ')[0]}` : '';
    
    addBreadcrumb('click', `Clicked: ${label}${id}${className}`, {
      tagName: target.tagName,
      id: target.id,
      className: target.className,
    });
  });
  
  // Track navigation
  const originalPushState = history.pushState;
  history.pushState = function(...args) {
    addBreadcrumb('navigation', `Navigated to: ${args[2]}`);
    return originalPushState.apply(this, args);
  };
  
  // Track form inputs (debounced)
  let inputTimeout: NodeJS.Timeout;
  document.addEventListener('input', (event) => {
    const target = event.target as HTMLInputElement;
    
    clearTimeout(inputTimeout);
    inputTimeout = setTimeout(() => {
      addBreadcrumb('input', `Input in: ${target.name || target.id || target.type}`, {
        name: target.name,
        type: target.type,
      });
    }, 1000);
  });
  
  // Track page visibility changes
  document.addEventListener('visibilitychange', () => {
    addBreadcrumb('custom', `Page ${document.hidden ? 'hidden' : 'visible'}`);
  });
  
  // Track online/offline
  window.addEventListener('online', () => {
    addBreadcrumb('custom', 'Network: online');
  });
  
  window.addEventListener('offline', () => {
    addBreadcrumb('custom', 'Network: offline');
  });
  
  // Update last interaction timestamp
  ['click', 'keydown', 'touchstart', 'scroll'].forEach(eventType => {
    document.addEventListener(eventType, () => {
      sessionStorage.setItem('rf_last_interaction', Date.now().toString());
    }, { passive: true });
  });
}
