// File: next.config.js
// Created: 2024-12-01
// Version: 1.5.0
// Last Version: 1.4.0
// RelationFlips™ - Next.js Configuration with Security Headers + PostHog CSP
// CHANGES v1.5.0: Added 301 redirect /flipsession-beta → /flip-session (Phase 4)
// CHANGES v1.4.0: Added 301 redirect /waitlist → / (Phase 1 of EA wind-down refactor)
// CHANGES v1.3.0: Added PostHog domains to CSP for analytics and session recordings

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false, // Prevent 308 redirects on API routes
  skipTrailingSlashRedirect: true, // Skip automatic trailing slash redirects
  async redirects() {
    return [
      {
        source: '/waitlist',
        destination: '/',
        permanent: true,
      },
      {
        source: '/flipsession-beta',
        destination: '/flip-session',
        permanent: true,
      },
      {
        source: '/flipsession-beta/:path*',
        destination: '/flip-session/:path*',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // Prevents clickjacking attacks
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          // Prevents MIME type sniffing
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          // Controls referrer information
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
          // Enforces HTTPS
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          // Permissions policy
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(self), geolocation=()',
          },
          // Content Security Policy
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://cdn.jsdelivr.net https://challenges.cloudflare.com https://*.relationflips.app https://us-assets.i.posthog.com",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: https: blob:",
              "font-src 'self' data:",
              "connect-src 'self' https://*.clerk.accounts.dev https://*.relationflips.app https://*.supabase.co https://api.anthropic.com https://api.stripe.com https://us.i.posthog.com https://us-assets.i.posthog.com",
              "frame-src 'self' https://challenges.cloudflare.com https://js.stripe.com https://*.relationflips.app",
              "worker-src 'self' blob:",
              "media-src 'self' blob:",
            ].join('; '),
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
