// File: components/ConditionalHeader.tsx
// Created: 2024-12-10
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - Conditional Header
// CHANGES v1.2.0: Added /blocked to hidden routes (IP whitelist page)

'use client';

import { usePathname } from 'next/navigation';
import { Header } from '@/components/marketing/Header';

interface ConditionalHeaderProps {
  isAdmin: boolean;
}

export function ConditionalHeader({ isAdmin }: ConditionalHeaderProps) {
  const pathname = usePathname();
  
  // Hide header on dashboard, sign-in, sign-up, and blocked routes
  const hideHeader = pathname?.startsWith('/dashboard') || 
                     pathname?.startsWith('/sign-in') || 
                     pathname?.startsWith('/sign-up') ||
                     pathname?.startsWith('/blocked');
  
  if (hideHeader) {
    return null;
  }
  
  return <Header isAdmin={isAdmin} />;
}
