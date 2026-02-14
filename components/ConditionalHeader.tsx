// File: components/ConditionalHeader.tsx
// Created: 2024-12-10
// Version: 2.0.0
// Last Version: 1.9.0
// RelationFlips™ - Conditional Header
// CHANGES v2.0.0: Added separate LaunchUpdatesHeader for /launch-updates page

'use client';

import { usePathname } from 'next/navigation';
import { Header } from '@/components/marketing/Header';
import { PreReleaseHeader } from '@/components/marketing/PreReleaseHeader';
import { LaunchUpdatesHeader } from '@/components/marketing/LaunchUpdatesHeader';

interface ConditionalHeaderProps {
  isAdmin: boolean;
}

export function ConditionalHeader({ isAdmin }: ConditionalHeaderProps) {
  const pathname = usePathname();

  // Hide header on dashboard, sign-in, sign-up, blocked, rfadmin, flip-session, and flipsession-beta routes
  const hideHeader = pathname?.startsWith('/dashboard') ||
                     pathname?.startsWith('/sign-in') ||
                     pathname?.startsWith('/sign-up') ||
                     pathname?.startsWith('/blocked') ||
                     pathname?.startsWith('/rfadmin') ||
                     pathname?.startsWith('/flip-session') ||
                     pathname?.startsWith('/flipsession-beta');

  if (hideHeader) {
    return null;
  }

  // Show LaunchUpdatesHeader on /launch-updates page
  if (pathname === '/launch-updates') {
    return <LaunchUpdatesHeader isAdmin={isAdmin} />;
  }

  // Show PreReleaseHeader on waitlist page for ALL users
  // This ensures everyone (including admins) sees the Updates button when signed in
  if (pathname === '/waitlist') {
    return <PreReleaseHeader isAdmin={isAdmin} />;
  }

  return <Header isAdmin={isAdmin} />;
}
