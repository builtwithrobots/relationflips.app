// File: components/ConditionalFooter.tsx
// Created: 2024-12-10
// Version: 1.7.0
// Last Version: 1.6.0
// RelationFlips™ - Conditional Footer
// CHANGES v1.7.0: Added /flipsession-beta to hideFooter routes for immersive beta experience

'use client';

import { usePathname } from 'next/navigation';
import { Footer } from '@/components/marketing/Footer';
import { PreReleaseFooter } from '@/components/marketing/PreReleaseFooter';

interface ConditionalFooterProps {
  isAdmin: boolean;
}

export function ConditionalFooter({ isAdmin }: ConditionalFooterProps) {
  const pathname = usePathname();

  // Hide footer on dashboard, sign-in, sign-up, blocked, rfadmin, flip-session, and flipsession-beta routes
  const hideFooter = pathname?.startsWith('/dashboard') ||
                     pathname?.startsWith('/sign-in') ||
                     pathname?.startsWith('/sign-up') ||
                     pathname?.startsWith('/blocked') ||
                     pathname?.startsWith('/rfadmin') ||
                     pathname?.startsWith('/flip-session') ||
                     pathname?.startsWith('/flipsession-beta');

  if (hideFooter) {
    return null;
  }

  // Show PreReleaseFooter ONLY on waitlist and launch-updates AND only if user is NOT admin
  // This ensures ONLY admin users see the production footer
  // Regular users see the pre-release footer on public waitlist and gated launch-updates pages
  const showPreReleaseFooter = (pathname === '/waitlist' || pathname === '/launch-updates') && !isAdmin;

  if (showPreReleaseFooter) {
    return <PreReleaseFooter />;
  }

  return <Footer />;
}
