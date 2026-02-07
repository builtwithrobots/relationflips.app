// File: components/analytics/GoogleAnalytics.tsx
// Created: 2026-02-07
// Version: 1.0.0
// RelationFlips™ - Google Analytics 4 Script Component
// Purpose: Injects GA4 tracking scripts into the page

'use client';

import Script from 'next/script';
import { GA_MEASUREMENT_ID } from '@/lib/analytics/google-analytics';

/**
 * GoogleAnalytics Component
 *
 * Loads Google Analytics 4 tracking scripts
 * Only loads if NEXT_PUBLIC_GA_MEASUREMENT_ID is set in environment
 *
 * Usage: Add to root layout.tsx inside <body> tag
 */
export function GoogleAnalytics() {
  // Only render if GA_MEASUREMENT_ID is configured
  if (!GA_MEASUREMENT_ID) {
    return null;
  }

  return (
    <>
      {/* Google Analytics 4 - Main Script */}
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
      />

      {/* Google Analytics 4 - Configuration */}
      <Script
        id="google-analytics-config"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}', {
              page_path: window.location.pathname,
            });
          `,
        }}
      />
    </>
  );
}
