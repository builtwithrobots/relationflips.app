// File: components/landing/BannerWrapper.tsx
// Created: 2026-01-29
// Version: 1.0.0
// RelationFlips™ - Banner Wrapper with Pathname Detection
// Purpose: Client-side wrapper that only renders EarlyAdopterBanner on /waitlist page

'use client';

import { usePathname } from 'next/navigation';
import { EarlyAdopterBanner } from '@/components/landing/EarlyAdopterBanner';

export function BannerWrapper() {
  const pathname = usePathname();

  // Only show banner on /waitlist page
  if (pathname !== '/waitlist') {
    return null;
  }

  return <EarlyAdopterBanner />;
}
