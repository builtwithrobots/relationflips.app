// File: components/ConditionalFooter.tsx
// Created: 2024-12-10
// Version: 2.0.0
// Last Version: 1.7.0
// RelationFlips™ - Conditional Footer
// CHANGES v2.0.0: Phase 2 of EA wind-down. Removed PreReleaseFooter branches
//   (/waitlist, /launch-updates, /blocked). Renders the default Footer everywhere
//   except app-shell routes that hide chrome.

'use client';

import { usePathname } from 'next/navigation';
import { Footer } from '@/components/marketing/Footer';

interface ConditionalFooterProps {
  isAdmin: boolean;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function ConditionalFooter({ isAdmin: _isAdmin }: ConditionalFooterProps) {
  const pathname = usePathname();

  // Hide footer on app-shell routes (dashboard, auth, admin, immersive sessions)
  const hideFooter =
    pathname?.startsWith('/dashboard') ||
    pathname?.startsWith('/sign-in') ||
    pathname?.startsWith('/sign-up') ||
    pathname?.startsWith('/rfadmin') ||
    pathname?.startsWith('/flip-session') ||
    pathname?.startsWith('/flipsession-beta');

  if (hideFooter) {
    return null;
  }

  return <Footer />;
}
