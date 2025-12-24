// File: components/ConditionalHeader.tsx
// Created: 2024-12-10
// Version: 1.3.0
// Last Version: 1.2.0
// RelationFlips™ - Conditional Header
// CHANGES v1.3.0: Added /rfadmin to hidden routes (admin portal)

'use client';

import { usePathname } from 'next/navigation';
import { Header } from '@/components/marketing/Header';

interface ConditionalHeaderProps {
  isAdmin: boolean;
}

export function ConditionalHeader({ isAdmin }: ConditionalHeaderProps) {
  const pathname = usePathname();
  
  // Hide header on dashboard, sign-in, sign-up, blocked, and rfadmin routes
  const hideHeader = pathname?.startsWith('/dashboard') || 
                     pathname?.startsWith('/sign-in') || 
                     pathname?.startsWith('/sign-up') ||
                     pathname?.startsWith('/blocked') ||
                     pathname?.startsWith('/rfadmin');
  
  if (hideHeader) {
    return null;
  }
  
  return <Header isAdmin={isAdmin} />;
}
