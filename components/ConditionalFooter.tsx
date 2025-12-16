// File: components/ConditionalFooter.tsx
// Created: 2024-12-10
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Conditional Footer
// CHANGES v1.1.0: Added /blocked to hidden routes (IP whitelist page)

'use client';

import { usePathname } from 'next/navigation';
import { Footer } from '@/components/marketing/Footer';

export function ConditionalFooter() {
  const pathname = usePathname();
  
  // Hide footer on dashboard, sign-in, sign-up, and blocked routes
  const hideFooter = pathname?.startsWith('/dashboard') || 
                     pathname?.startsWith('/sign-in') || 
                     pathname?.startsWith('/sign-up') ||
                     pathname?.startsWith('/blocked');
  
  if (hideFooter) {
    return null;
  }
  
  return <Footer />;
}
