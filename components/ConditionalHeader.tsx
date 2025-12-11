// File: components/ConditionalHeader.tsx
// Created: 2024-12-10
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Conditional Header (hides on dashboard)

'use client';

import { usePathname } from 'next/navigation';
import { Header } from '@/components/marketing/Header';

interface ConditionalHeaderProps {
  isAdmin: boolean;
}

export function ConditionalHeader({ isAdmin }: ConditionalHeaderProps) {
  const pathname = usePathname();
  
  // Hide header on dashboard routes
  if (pathname?.startsWith('/dashboard')) {
    return null;
  }
  
  return <Header isAdmin={isAdmin} />;
}
