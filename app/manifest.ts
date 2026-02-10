// File: app/manifest.ts
// Created: 2024-12-03
// Version: 1.0.0
// RelationFlips™ - PWA Manifest Configuration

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
    categories: ['lifestyle', 'social', 'relationships'],
    screenshots: [
      // Add these later when you have screenshots
      // {
      //   src: '/screenshots/home.png',
      //   sizes: '1280x720',
      //   type: 'image/png'
      // }
    ]
  }
}
