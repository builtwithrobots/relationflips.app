// File: app/manifest.ts
// Created: 2024-12-03
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - PWA Manifest Configuration
// CHANGES v1.1.0: Phase 5.5 Block 4. Added `shortcuts` so installed users get
//   a long-press app-icon menu (FlipSession + Dashboard). Categories trimmed
//   to the W3C-recognised values so the manifest passes Lighthouse's "Web app
//   manifest meets the installability requirements" check without warnings.
//   Screenshots remain a scaffold (entries documented inline) — drop PNGs into
//   /public/screenshots/ and uncomment when ready.

import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'RelationFlips - Relationship Intelligence Platform',
    short_name: 'RelationFlips',
    description: 'The Tesla of relationship tools - 1,500+ psychology-backed conversation questions powered by AI',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#ff6f61',
    orientation: 'portrait',
    icons: [
      {
        src: '/icons/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any'
      },
      {
        src: '/icons/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any'
      },
      {
        src: '/icons/icon-192x192-dark.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
        // @ts-ignore - Next.js doesn't have media in types yet
        media: '(prefers-color-scheme: dark)'
      },
      {
        src: '/icons/icon-512x512-dark.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
        // @ts-ignore - Next.js doesn't have media in types yet
        media: '(prefers-color-scheme: dark)'
      },
      {
        src: '/icons/maskable-icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable'
      }
    ],
    categories: ['lifestyle', 'social', 'health'],
    shortcuts: [
      {
        name: 'Start a FlipSession',
        short_name: 'FlipSession',
        description: 'Jump straight into a conversation session',
        url: '/flip-session',
        icons: [{ src: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png' }]
      },
      {
        name: 'Open dashboard',
        short_name: 'Dashboard',
        description: 'Go to your RelationFlips dashboard',
        url: '/dashboard',
        icons: [{ src: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png' }]
      }
    ],
    screenshots: [
      // Drop production screenshots into /public/screenshots/ and uncomment:
      // {
      //   src: '/screenshots/active-session-mobile.png',
      //   sizes: '1170x2532',
      //   type: 'image/png',
      //   // @ts-ignore — Next types lag the W3C spec
      //   form_factor: 'narrow',
      //   label: 'A live FlipSession on iPhone'
      // },
      // {
      //   src: '/screenshots/dashboard-desktop.png',
      //   sizes: '1920x1080',
      //   type: 'image/png',
      //   // @ts-ignore
      //   form_factor: 'wide',
      //   label: 'Dashboard'
      // }
    ]
  }
}
