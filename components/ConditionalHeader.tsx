// File: components/ConditionalHeader.tsx
// Created: 2024-12-10
// Version: 3.0.0
// Last Version: 2.0.0
// RelationFlips™ - Conditional Header
// CHANGES v3.0.0: Phase 2 of EA wind-down. Removed pre-release branches
//   (PreReleaseHeader, LaunchUpdatesHeader, /waitlist, /launch-updates, /blocked).
//   Renders the default Header everywhere except app-shell routes that hide chrome.

'use client';

import { usePathname } from 'next/navigation';
import { Header } from '@/components/marketing/Header';

interface ConditionalHeaderProps {
  isAdmin: boolean;
}

export function ConditionalHeader({ isAdmin }: ConditionalHeaderProps) {
  const pathname = usePathname();

  // Hide header on app-shell routes (dashboard, auth, admin, immersive sessions)
  const hideHeader =
    pathname?.startsWith('/dashboard') ||
    pathname?.startsWith('/sign-in') ||
    pathname?.startsWith('/sign-up') ||
    pathname?.startsWith('/rfadmin') ||
    pathname?.startsWith('/flip-session') ||
    pathname?.startsWith('/flipsession-beta');

  if (hideHeader) {
    return null;
  }

  return <Header isAdmin={isAdmin} />;
}
