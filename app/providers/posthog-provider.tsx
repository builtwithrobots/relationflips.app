// File: app/providers/posthog-provider.tsx
// Created: 2026-01-09
// Version: 1.0.0
// RelationFlips™ - PostHog Analytics Provider with Session Recordings
// Privacy: Balanced masking protects conversation content while enabling UX insights

'use client'

import posthog from 'posthog-js'
import { PostHogProvider as PHProvider } from 'posthog-js/react'
import { useEffect } from 'react'
import { useAuth, useUser } from '@clerk/nextjs'
import { usePathname, useSearchParams } from 'next/navigation'

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const { isLoaded, userId } = useAuth()
  const { user } = useUser()

  useEffect(() => {
    // Initialize PostHog
    posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
      person_profiles: 'identified_only', // Only track identified users
      capture_pageview: false, // We'll manually track pageviews
      capture_pageleave: true, // Track when users leave
      
      // Session Recording Configuration - BALANCED MASKING
      session_recording: {
        maskAllInputs: true,              // Mask all typed text by default
        maskAllText: false,               // But we can see UI labels/buttons
        
        // CRITICAL: Mask relationship-specific content
        maskTextSelector: [
          'input',                        // All input fields
          'textarea',                     // All text areas
          '.question-answer',             // User answers to questions
          '.conversation-content',        // Any conversation data
          '.voice-transcript',            // Voice transcription text
          '.partner-info',               // Partner details
          '.relationship-detail',        // Relationship metadata
          '.user-response',              // Any user responses
          '.sensitive',                  // General sensitive class
          '[data-sensitive="true"]',     // Data attribute for sensitive content
        ],
        
        // Completely skip these elements (don't even capture layout)
        blockClass: 'ph-no-capture',
        
        // Elements to completely ignore
        ignoreClass: 'ph-ignore',
        
        // Performance settings
        recordCrossOriginIframes: false,
        
        // Console logs (helpful for debugging)
        recordConsole: {
          log: false,
          debug: false,
          info: false,
          warn: true,
          error: true,
        },
        
        // Network requests (for performance monitoring)
        recordNetwork: {
          recordHeaders: false,
          recordBody: false,
          recordPerformance: true,
        },
      },
      
      // Autocapture - automatically track clicks, pageviews, form submissions
      autocapture: {
        dom_event_allowlist: ['click', 'submit'],
        element_allowlist: ['button', 'a'],
        css_selector_allowlist: [
          '[data-ph-capture]', // Only capture elements we explicitly mark
          '.ph-capture',
        ],
      },
      
      // Disable automatic tracking (we'll do manual events for better control)
      capture_performance: true,
      
      // Respect user privacy settings
      opt_out_capturing_by_default: false,
      respect_dnt: true, // Respect "Do Not Track" browser setting
      
      // Advanced settings
      loaded: (posthog) => {
        if (process.env.NODE_ENV === 'development') {
          // posthog.debug() // Uncomment for debugging
        }
      },
    })

    // Identify user when logged in
    if (isLoaded && userId && user) {
      posthog.identify(userId, {
        email: user.emailAddresses[0]?.emailAddress,
        name: user.fullName || user.firstName,
        created_at: user.createdAt,
      })
    }

    // Track pageviews manually (with search params)
    if (pathname) {
      let url = window.origin + pathname
      if (searchParams && searchParams.toString()) {
        url = url + `?${searchParams.toString()}`
      }
      posthog.capture('$pageview', {
        $current_url: url,
      })
    }
  }, [pathname, searchParams, isLoaded, userId, user])

  return <PHProvider client={posthog}>{children}</PHProvider>
}

// Export posthog instance for manual tracking
export { posthog }
