// File: components/ConditionalFooter.tsx
// Created: 2024-12-10
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - Conditional Footer
// CHANGES v1.2.0: Added /rfadmin to hidden routes (admin portal)

'use client';

import { usePathname } from 'next/navigation';
import { Footer } from '@/components/marketing/Footer';

export function ConditionalFooter() {
  const pathname = usePathname();
  
  // Hide footer on dashboard, sign-in, sign-up, blocked, and rfadmin routes
  const hideFooter = pathname?.startsWith('/dashboard') || 
                     pathname?.startsWith('/sign-in') || 
                     pathname?.startsWith('/sign-up') ||
                     pathname?.startsWith('/blocked') ||
                     pathname?.startsWith('/rfadmin');
  
  if (hideFooter) {
    return null;
  }
  
  return <Footer />;
}
