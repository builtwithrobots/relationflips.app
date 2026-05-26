// File: app/sitemap.ts
// Created: 2026-02-03
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Dynamic Sitemap Generation
// CHANGES v2.0.0: Promoted / to primary page (Phase 1 of EA wind-down). /waitlist 301s to /.

import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://relationflips.app';
  const currentDate = new Date().toISOString();

  return [
    {
      url: `${baseUrl}/`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/pricing`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
  ];
}
