// File: app/(marketing)/layout.tsx--
// Created: 2024-11-30
// Version: 1.0.0
// RelationFlips™ - Marketing Layout

import { Header } from '@/components/marketing/Header';
import { Footer } from '@/components/marketing/Footer';

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
