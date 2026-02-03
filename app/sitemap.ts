// File: app/sitemap.ts
// Created: 2026-02-03
// Version: 1.0.0
// RelationFlips™ - Dynamic Sitemap Generation
// Purpose: Auto-generates sitemap with proper priorities and update frequencies
// Replaces: public/sitemap.xml (static) with dynamic generation

import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://relationflips.app';
  const currentDate = new Date().toISOString();

  return [
    // Primary pages (Pre-launch)
    {
      url: `${baseUrl}/waitlist`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    // Legal pages
    {
      url: `${baseUrl}/privacy`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    // Future pages (uncomment when launched)
    // {
    //   url: `${baseUrl}/`,
    //   lastModified: currentDate,
    //   changeFrequency: 'weekly',
    //   priority: 1.0,
    // },
    // {
    //   url: `${baseUrl}/pricing`,
    //   lastModified: currentDate,
    //   changeFrequency: 'weekly',
    //   priority: 0.8,
    // },
    // {
    //   url: `${baseUrl}/features`,
    //   lastModified: currentDate,
    //   changeFrequency: 'monthly',
    //   priority: 0.7,
    // },
  ];
}
