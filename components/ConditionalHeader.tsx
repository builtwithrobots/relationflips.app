// File: components/ConditionalHeader.tsx
// Created: 2024-12-10
// Version: 1.8.0
// Last Version: 1.7.0
// RelationFlips™ - Conditional Header
// CHANGES v1.8.0: Pass isAdmin to PreReleaseHeader to show Updates button for authorized users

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

  // Show PreReleaseHeader on waitlist and launch-updates pages for ALL users
  // This ensures everyone (including admins) sees the Updates button when signed in
  const showPreReleaseHeader = pathname === '/waitlist' || pathname === '/launch-updates';

  if (showPreReleaseHeader) {
    return <PreReleaseHeader isAdmin={isAdmin} />;
  }

  return <Header isAdmin={isAdmin} />;
}
