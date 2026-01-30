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

  // Show PreReleaseHeader ONLY on waitlist and launch-updates AND only if user is NOT admin
  // This ensures ONLY admin users see the production header
  // Regular users see the pre-release header on public waitlist and gated launch-updates pages
  const showPreReleaseHeader = (pathname === '/waitlist' || pathname === '/launch-updates') && !isAdmin;

  if (showPreReleaseHeader) {
    return <PreReleaseHeader isAdmin={isAdmin} />;
  }

  return <Header isAdmin={isAdmin} />;
}
