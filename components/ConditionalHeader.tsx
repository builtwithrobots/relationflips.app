// File: components/ConditionalHeader.tsx
// Created: 2024-12-10
// Version: 1.5.0
// Last Version: 1.4.0
// RelationFlips™ - Conditional Header
// CHANGES v1.5.0: Added PreReleaseHeader for landing (/) and waitlist pages

'use client';

import { usePathname } from 'next/navigation';
import { Header } from '@/components/marketing/Header';
import { PreReleaseHeader } from '@/components/marketing/PreReleaseHeader';

interface ConditionalHeaderProps {
  isAdmin: boolean;
}

export function ConditionalHeader({ isAdmin }: ConditionalHeaderProps) {
  const pathname = usePathname();

  // Hide header on dashboard, sign-in, sign-up, blocked, rfadmin, and flip-session routes
  const hideHeader = pathname?.startsWith('/dashboard') ||
                     pathname?.startsWith('/sign-in') ||
                     pathname?.startsWith('/sign-up') ||
                     pathname?.startsWith('/blocked') ||
                     pathname?.startsWith('/rfadmin') ||
                     pathname?.startsWith('/flip-session');

  if (hideHeader) {
    return null;
  }

  // Show PreReleaseHeader on landing page and waitlist
  const showPreReleaseHeader = pathname === '/' || pathname === '/waitlist';

  if (showPreReleaseHeader) {
    return <PreReleaseHeader />;
  }

  return <Header isAdmin={isAdmin} />;
}
