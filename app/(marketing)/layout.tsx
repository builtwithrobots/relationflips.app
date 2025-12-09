// File: app/(marketing)/layout.tsx
// Created: 2024-11-30
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Marketing Layout
// CHANGES v1.1.0: Removed duplicate Header (now handled by root layout with admin logic)

import { Footer } from '@/components/marketing/Footer';

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
