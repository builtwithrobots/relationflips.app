// File: components/ConditionalFooter.tsx
// Created: 2024-12-10
// Version: 1.5.0
// Last Version: 1.4.0
// RelationFlips™ - Conditional Footer
// CHANGES v1.5.0: Only show PreReleaseFooter to unauthenticated users (fixes redirect loop)

'use client';

import { usePathname } from 'next/navigation';
import { useAuth } from '@clerk/nextjs';
import { Footer } from '@/components/marketing/Footer';
import { PreReleaseFooter } from '@/components/marketing/PreReleaseFooter';

export function ConditionalFooter() {
  const pathname = usePathname();
  const { isSignedIn } = useAuth();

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

  // Show PreReleaseFooter ONLY on landing page and waitlist AND only if user is NOT signed in
  // This ensures authenticated users always see the production footer
  const showPreReleaseFooter = (pathname === '/' || pathname === '/waitlist') && !isSignedIn;

  if (showPreReleaseFooter) {
    return <PreReleaseFooter />;
  }

  return <Footer />;
}
