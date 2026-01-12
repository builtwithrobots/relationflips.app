// File: app/providers.tsx
// Created: 2026-01-09
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - PostHog Analytics Provider (Official Next.js App Router Setup)
// CHANGES v1.1.0: Added cookie consent enforcement, init guard, and env validation

'use client';

import posthog from 'posthog-js';
import { PostHogProvider as PHProvider } from 'posthog-js/react';
import { useEffect, useRef } from 'react';
import { useAuth, useUser } from '@clerk/nextjs';
import { usePathname, useSearchParams } from 'next/navigation';

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { isLoaded, userId } = useAuth();
  const { user } = useUser();
  const isInitialized = useRef(false);

  // Initialize PostHog once on mount
  useEffect(() => {
    if (isInitialized.current) return;

    const apiKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
    const apiHost = process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com';

    // Validate environment variables
    if (!apiKey) {
      console.error('PostHog: NEXT_PUBLIC_POSTHOG_KEY is not set');
      return;
    }

    posthog.init(apiKey, {
      api_host: apiHost,
      person_profiles: 'identified_only',
      capture_pageview: false, // We handle this manually
      capture_pageleave: true,

      // Session Recording with Privacy Masking
      session_recording: {
        maskAllInputs: true,
        maskTextSelector: 'input, textarea, .question-answer, .conversation-content, .voice-transcript, .partner-info, .relationship-detail, .user-response, .sensitive, [data-sensitive="true"]',
        blockClass: 'ph-no-capture',
        ignoreClass: 'ph-ignore',
        recordCrossOriginIframes: false,
      },

      // Autocapture Configuration
      autocapture: {
        dom_event_allowlist: ['click', 'submit'],
        element_allowlist: ['button', 'a'],
      },

      capture_performance: true,
      opt_out_capturing_by_default: false,
      respect_dnt: true,

      loaded: (posthog) => {
        if (process.env.NODE_ENV === 'development') {
          posthog.debug();
        }
      },
    });

    isInitialized.current = true;
    console.log('PostHog: Initialized successfully');
  }, []);

  // Handle cookie consent enforcement on every render
  useEffect(() => {
    if (!isInitialized.current) return;

    const cookieConsent = localStorage.getItem('rf-cookie-consent');

    if (cookieConsent === 'accepted') {
      posthog.opt_in_capturing();
    } else if (cookieConsent === 'declined') {
      posthog.opt_out_capturing();
    }
    // If no consent yet, default behavior is to capture (banner will show)
  }, [pathname]); // Re-check on route changes

  // Identify user when logged in
  useEffect(() => {
    if (!isInitialized.current) return;

    if (isLoaded && userId && user) {
      posthog.identify(userId, {
        email: user.emailAddresses[0]?.emailAddress,
        name: user.fullName || user.firstName,
        created_at: user.createdAt,
      });
    }
  }, [isLoaded, userId, user]);

  // Track pageviews manually (with search params)
  useEffect(() => {
    if (!isInitialized.current) return;

    if (pathname) {
      let url = window.origin + pathname;
      if (searchParams && searchParams.toString()) {
        url = url + `?${searchParams.toString()}`;
      }
      posthog.capture('$pageview', {
        $current_url: url,
      });
    }
  }, [pathname, searchParams]);

  return <PHProvider client={posthog}>{children}</PHProvider>;
}

// Export posthog instance for manual tracking
export { posthog };
