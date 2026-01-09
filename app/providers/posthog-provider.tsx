// File: app/providers/posthog-provider.tsx
// Created: 2026-01-09
// Version: 1.0.3
// Last Version: 1.0.2
// RelationFlips™ - PostHog Analytics Provider with Session Recordings
// CHANGES v1.0.3: Moved console/network recording settings to top-level (TypeScript type error fix)

'use client';

import posthog from 'posthog-js';
import { PostHogProvider as PHProvider } from 'posthog-js/react';
import { useEffect } from 'react';
import { useAuth, useUser } from '@clerk/nextjs';
import { usePathname, useSearchParams } from 'next/navigation';

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { isLoaded, userId } = useAuth();
  const { user } = useUser();

  useEffect(() => {
    // Initialize PostHog
    posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
      person_profiles: 'identified_only',
      capture_pageview: false,
      capture_pageleave: true,
      
      // Session Recording Configuration - BALANCED MASKING
      session_recording: {
        maskAllInputs: true,
        
        // CRITICAL: Mask relationship-specific content
        // Comma-separated CSS selectors for elements to mask
        maskTextSelector: [
          'input',
          'textarea',
          '.question-answer',
          '.conversation-content',
          '.voice-transcript',
          '.partner-info',
          '.relationship-detail',
          '.user-response',
          '.sensitive',
          '[data-sensitive="true"]',
        ].join(', '),
        
        blockClass: 'ph-no-capture',
        ignoreClass: 'ph-ignore',
        recordCrossOriginIframes: false,
      },
      
      // Console recording settings (TOP-LEVEL, not in session_recording)
      disable_session_recording: false,
      session_recording_console_capture: {
        log: false,
        debug: false,
        info: false,
        warn: true,
        error: true,
      },
      
      // Network recording settings (TOP-LEVEL, not in session_recording)
      session_recording_network_capture: {
        recordHeaders: false,
        recordBody: false,
        recordPerformance: true,
      },
      
      autocapture: {
        dom_event_allowlist: ['click', 'submit'],
        element_allowlist: ['button', 'a'],
        css_selector_allowlist: [
          '[data-ph-capture]',
          '.ph-capture',
        ],
      },
      
      capture_performance: true,
      opt_out_capturing_by_default: false,
      respect_dnt: true,
      
      loaded: (posthog) => {
        if (process.env.NODE_ENV === 'development') {
          // posthog.debug()
        }
      },
    });

    // Identify user when logged in
    if (isLoaded && userId && user) {
      posthog.identify(userId, {
        email: user.emailAddresses[0]?.emailAddress,
        name: user.fullName || user.firstName,
        created_at: user.createdAt,
      });
    }

    // Track pageviews manually (with search params)
    if (pathname) {
      let url = window.origin + pathname;
      if (searchParams && searchParams.toString()) {
        url = url + `?${searchParams.toString()}`;
      }
      posthog.capture('$pageview', {
        $current_url: url,
      });
    }
  }, [pathname, searchParams, isLoaded, userId, user]);

  return <PHProvider client={posthog}>{children}</PHProvider>;
}

// Export posthog instance for manual tracking
export { posthog };
