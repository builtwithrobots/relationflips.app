// File: components/ConditionalFooter.tsx
// Created: 2024-12-10
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Conditional Footer (hides on dashboard, sign-in, sign-up)

'use client';

import { usePathname } from 'next/navigation';
import { Footer } from '@/components/marketing/Footer';

export function ConditionalFooter() {
  const pathname = usePathname();
  
  // Hide footer on dashboard, sign-in, and sign-up routes
  const hideFooter = pathname?.startsWith('/dashboard') || 
                     pathname?.startsWith('/sign-in') || 
                     pathname?.startsWith('/sign-up');
  
  if (hideFooter) {
    return null;
  }
  
  return <Footer />;
}
