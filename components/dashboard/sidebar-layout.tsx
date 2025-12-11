// File: components/dashboard/sidebar-layout.tsx
// Created: 2024-12-10
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Dashboard Sidebar Layout Container

'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

interface SidebarLayoutProps {
  sidebar: React.ReactNode;
  navbar?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function SidebarLayout({ sidebar, navbar, children, className }: SidebarLayoutProps) {
  return (
    <div className={cn('flex min-h-screen bg-gray-50', className)}>
      {/* Desktop Sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-64 lg:flex-col">
        {sidebar}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64">
        {navbar && (
          <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
            {navbar}
          </div>
        )}
        
        <main className="w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
