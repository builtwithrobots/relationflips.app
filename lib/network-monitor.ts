// File: lib/network-monitor.ts
// Created: 2024-12-01
// Version: 1.0.1
// Last Version: 1.0.0
// RelationFlips™ - Network request monitoring

interface NetworkRequest {
  url: string;
  method: string;
  status: number;
  duration: number;
  timestamp: string;
  failed: boolean;
}

const MAX_NETWORK_HISTORY = 50;

/**
 * Records a network request
 */
export function recordNetworkRequest(
  url: string,
  method: string,
  status: number,
  duration: number
): void {
  if (typeof window === 'undefined') return;
  
  try {
    const history = getNetworkHistory();
    
    history.push({
      url,
      method,
      status,
      duration,
      timestamp: new Date().toISOString(),
      failed: status >= 400,
    });
    
    // Keep only last MAX_NETWORK_HISTORY
    if (history.length > MAX_NETWORK_HISTORY) {
      history.shift();
    }
    
    sessionStorage.setItem('rf_network_history', JSON.stringify(history));
  } catch (error) {
    console.error('Failed to record network request:', error);
  }
}

/**
 * Gets network request history
 */
export function getNetworkHistory(): NetworkRequest[] {
  if (typeof window === 'undefined') return [];
  
  try {
    return JSON.parse(sessionStorage.getItem('rf_network_history') || '[]');
  } catch {
    return [];
  }
}

/**
 * Clears network history
 */
export function clearNetworkHistory(): void {
  if (typeof window === 'undefined') return;
  sessionStorage.removeItem('rf_network_history');
}

/**
 * Auto-intercept fetch requests
 */
export function initNetworkMonitoring(): void {
  if (typeof window === 'undefined') return;
  
  // Intercept fetch
  const originalFetch = window.fetch;
  window.fetch = async (...args) => {
    const startTime = performance.now();
    const urlArg = args[0];
    const url = typeof urlArg === 'string' 
      ? urlArg 
      : urlArg instanceof URL 
      ? urlArg.toString() 
      : urlArg.url;
    const method = (args[1]?.method || 'GET').toUpperCase();
    
    try {
      const response = await originalFetch(...args);
      const duration = Math.round(performance.now() - startTime);
      
      recordNetworkRequest(url, method, response.status, duration);
      
      return response;
    } catch (error) {
      const duration = Math.round(performance.now() - startTime);
      recordNetworkRequest(url, method, 0, duration);
      throw error;
    }
  };
  
  // Intercept XMLHttpRequest
  const originalXHROpen = XMLHttpRequest.prototype.open;
  const originalXHRSend = XMLHttpRequest.prototype.send;
  
  XMLHttpRequest.prototype.open = function(method: string, url: string | URL) {
    (this as any)._rf_url = url.toString();
    (this as any)._rf_method = method.toUpperCase();
    (this as any)._rf_startTime = performance.now();
    return originalXHROpen.apply(this, arguments as any);
  };
  
  XMLHttpRequest.prototype.send = function() {
    this.addEventListener('loadend', function() {
      const duration = Math.round(performance.now() - (this as any)._rf_startTime);
      recordNetworkRequest(
        (this as any)._rf_url,
        (this as any)._rf_method,
        this.status,
        duration
      );
    });
    
    return originalXHRSend.apply(this, arguments as any);
  };
}

/**
 * Gets failed requests
 */
export function getFailedRequests(): NetworkRequest[] {
  return getNetworkHistory().filter(req => req.failed);
}

/**
 * Gets slow requests (>2s)
 */
export function getSlowRequests(): NetworkRequest[] {
  return getNetworkHistory().filter(req => req.duration > 2000);
}
