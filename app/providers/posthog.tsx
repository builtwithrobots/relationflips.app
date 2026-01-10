// File: app/providers/posthog.tsx
// Created: 2026-01-10
// Version: 2.0.0
// Last Version: 1.0.3
// RelationFlips™ - PostHog Analytics Provider (Official Pattern - Clean Start)

'use client';

import posthog from 'posthog-js';
import { PostHogProvider } from 'posthog-js/react';
import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

// Initialize PostHog ONCE when module loads (client-side only)
if (typeof window !== 'undefined') {
  posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
    person_profiles: 'identified_only', // Only create profiles for identified users
    capture_pageview: false, // We'll capture manually for better control
    capture_pageleave: true, // Track when users leave pages
    session_recording: {
      maskAllInputs: true, // Mask all input fields for privacy
      maskTextSelector: '*', // Mask all text content for privacy
    },
  });

  // Debug mode only in development
  if (process.env.NODE_ENV === 'development') {
    posthog.debug(true);
  }

  console.log('✅ PostHog initialized successfully');
}

// Component to track pageviews on route changes
function PostHogPageView(): null {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (pathname && posthog) {
      let url = window.origin + pathname;
      if (searchParams.toString()) {
        url = url + `?${searchParams.toString()}`;
      }
      
      posthog.capture('$pageview', {
        $current_url: url,
      });

      console.log('📊 PostHog: Pageview captured -', pathname);
    }
  }, [pathname, searchParams]);

  return null;
}

// Main provider component
export function PHProvider({ children }: { children: React.ReactNode }) {
  return (
    <PostHogProvider client={posthog}>
      <PostHogPageView />
      {children}
    </PostHogProvider>
  );
}
