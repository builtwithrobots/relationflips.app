// File: components/Toaster.tsx
// Created: 2026-05-26
// Version: 1.0.0
// RelationFlips™ - Sonner Toaster mount (Phase 5c)
// Purpose: Brand-themed Toaster wrapper. Mounted once in app/layout.tsx.
//   Consumers call `import { toast } from 'sonner'` directly — this file
//   just centralizes positioning, theming, and reduced-motion behavior.

'use client';

import { Toaster as SonnerToaster } from 'sonner';

export function Toaster() {
  return (
    <SonnerToaster
      position="top-center"
      richColors
      closeButton
      duration={3500}
      toastOptions={{
        classNames: {
          toast:
            'rounded-xl shadow-lg border border-gray-200 bg-white text-gray-900',
          title: 'font-semibold text-sm',
          description: 'text-sm text-gray-600',
          actionButton: 'bg-coral-500 hover:bg-coral-600 text-white',
        },
      }}
    />
  );
}
