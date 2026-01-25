// File: components/ConditionalHeader.tsx
// Created: 2024-12-10
// Version: 1.6.0
// Last Version: 1.5.0
// RelationFlips™ - Conditional Header
// CHANGES v1.6.0: Only show PreReleaseHeader to unauthenticated users (fixes redirect loop)

'use client';

import { usePathname } from 'next/navigation';
import { useAuth } from '@clerk/nextjs';
import { Header } from '@/components/marketing/Header';
import { PreReleaseHeader } from '@/components/marketing/PreReleaseHeader';

interface ConditionalHeaderProps {
  isAdmin: boolean;
}

export function ConditionalHeader({ isAdmin }: ConditionalHeaderProps) {
  const pathname = usePathname();
  const { isSignedIn } = useAuth();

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

  // Show PreReleaseHeader ONLY on landing page and waitlist AND only if user is NOT signed in
  // This ensures authenticated users always see the production header
  const showPreReleaseHeader = (pathname === '/' || pathname === '/waitlist') && !isSignedIn;

  if (showPreReleaseHeader) {
    return <PreReleaseHeader />;
  }

  return <Header isAdmin={isAdmin} />;
}
