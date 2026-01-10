// File: instrumentation.ts
// Created: 2026-01-10
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Next.js Server Error Instrumentation
// PURPOSE: Capture server-side errors and send to PostHog

export function register() {
  // No-op for initialization
}

export const onRequestError = async (
  err: Error,
  request: {
    headers: {
      cookie?: string | string[];
    };
  }
) => {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { getPostHogServer } = require('./lib/posthog-server');
    const posthog = getPostHogServer();
    
    let distinctId: string | null = null;

    // Extract distinct_id from PostHog cookie
    if (request.headers.cookie) {
      // Normalize multiple cookie arrays to string
      const cookieString = Array.isArray(request.headers.cookie)
        ? request.headers.cookie.join('; ')
        : request.headers.cookie;

      const postHogCookieMatch = cookieString.match(/ph_phc_.*?_posthog=([^;]+)/);

      if (postHogCookieMatch && postHogCookieMatch[1]) {
        try {
          const decodedCookie = decodeURIComponent(postHogCookieMatch[1]);
          const postHogData = JSON.parse(decodedCookie);
          distinctId = postHogData.distinct_id;
        } catch (e) {
          console.error('Error parsing PostHog cookie:', e);
        }
      }
    }

    await posthog.captureException(err, distinctId || undefined);
  }
};
