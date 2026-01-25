// File: components/ConditionalFooter.tsx
// Created: 2024-12-10
// Version: 1.4.0
// Last Version: 1.3.0
// RelationFlips™ - Conditional Footer
// CHANGES v1.4.0: Added PreReleaseFooter for landing (/) and waitlist pages

'use client';

import { usePathname } from 'next/navigation';
import { Footer } from '@/components/marketing/Footer';
import { PreReleaseFooter } from '@/components/marketing/PreReleaseFooter';

export function ConditionalFooter() {
  const pathname = usePathname();

  // Hide footer on dashboard, sign-in, sign-up, blocked, rfadmin, and flip-session routes
  const hideFooter = pathname?.startsWith('/dashboard') ||
                     pathname?.startsWith('/sign-in') ||
                     pathname?.startsWith('/sign-up') ||
                     pathname?.startsWith('/blocked') ||
                     pathname?.startsWith('/rfadmin') ||
                     pathname?.startsWith('/flip-session');

  if (hideFooter) {
    return null;
  }

  // Show PreReleaseFooter on landing page and waitlist
  const showPreReleaseFooter = pathname === '/' || pathname === '/waitlist';

  if (showPreReleaseFooter) {
    return <PreReleaseFooter />;
  }

  return <Footer />;
}
