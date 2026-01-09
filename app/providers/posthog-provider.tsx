// File: app/providers/posthog-provider.tsx
// Created: 2026-01-09
// Version: 1.1.0
// Last Version: 1.0.4
// RelationFlips™ - PostHog Analytics Provider (Official Setup + Privacy Masking)
// CHANGES v1.1.0: Rebuilt using PostHog's official App Router setup with session recording privacy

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
    // Initialize PostHog (Official Next.js App Router Setup)
    posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY as string, {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com',
      person_profiles: 'identified_only',
      capture_pageview: false, // We'll capture manually with search params
      capture_pageleave: true,
      
      // Session Recording with Privacy Masking
      session_recording: {
        maskAllInputs: true, // Mask all form inputs
        maskTextSelector: 'input, textarea, .question-answer, .conversation-content, .voice-transcript, .partner-info, .relationship-detail, .user-response, .sensitive, [data-sensitive="true"]',
        blockClass: 'ph-no-capture',
        ignoreClass: 'ph-ignore',
        recordCrossOriginIframes: false,
      },
      
      // Autocapture settings
      autocapture: {
        dom_event_allowlist: ['click', 'submit'],
        element_allowlist: ['button', 'a'],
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
