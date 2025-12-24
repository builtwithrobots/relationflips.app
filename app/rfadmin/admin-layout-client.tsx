// File: app/rfadmin/admin-layout-client.tsx
// Created: 2024-12-22
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Admin Portal Client Layout (Mobile-First)

'use client';

import { useState } from 'react';
import { Menu } from 'lucide-react';
import { AdminSidebarNav } from './components/admin-sidebar-nav';
import { AdminMobileSidebar } from './components/admin-mobile-sidebar';

export function AdminLayoutClient({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Desktop Sidebar - Hidden on mobile */}
      <div className="hidden lg:block">
        <AdminSidebarNav />
      </div>

      {/* Mobile Sidebar Overlay */}
      <AdminMobileSidebar 
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* Main Content Area */}
      <div className="lg:pl-64">
        {/* Mobile Header */}
        <div className="lg:hidden sticky top-0 z-30 flex h-16 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm">
          <button
            type="button"
            className="-m-2.5 p-2.5 text-gray-700 lg:hidden"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
          <div className="flex-1 text-sm font-semibold text-gray-900">
            rfadmin
          </div>
        </div>

        {/* Page Content */}
        <main className="py-6 lg:py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
