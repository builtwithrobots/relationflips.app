// File: app/providers/posthog-provider.tsx
// Created: 2026-01-09
// Version: 1.0.2
// Last Version: 1.0.1
// RelationFlips™ - PostHog Analytics Provider (Cookie Consent Integration Fix)
// CHANGES v1.0.2: Check cookie consent on init, force opt-in if accepted, DNT only blocks if declined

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
    // Initialize PostHog - Following Official Next.js App Router Setup
    posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY as string, {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com',
      person_profiles: 'identified_only',
      capture_pageview: false,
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
      respect_dnt: false, // Don't respect DNT - use cookie consent instead
      
      loaded: (posthog) => {
        if (process.env.NODE_ENV === 'development') {
          // posthog.debug()
        }
        
        // CRITICAL: Check cookie consent and opt-in if accepted
        const cookieConsent = localStorage.getItem('rf-cookie-consent');
        
        if (cookieConsent === 'accepted') {
          // User has accepted cookies - force opt-in
          posthog.opt_in_capturing();
          console.log('✅ PostHog: Cookie consent accepted - capturing enabled');
        } else if (cookieConsent === 'declined') {
          // User declined - opt out
          posthog.opt_out_capturing();
          console.log('❌ PostHog: Cookie consent declined - capturing disabled');
        } else {
          // No consent yet - default to opted in (banner will show)
          posthog.opt_in_capturing();
          console.log('⏳ PostHog: No consent yet - capturing enabled (banner pending)');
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
