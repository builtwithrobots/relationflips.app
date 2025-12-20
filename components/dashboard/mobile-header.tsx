// File: components/dashboard/mobile-header.tsx
// Created: 2024-12-20
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Mobile Header Bar
// Top navigation bar with logo and hamburger menu for mobile

'use client';

import { Menu } from 'lucide-react';

interface MobileHeaderProps {
  onMenuClick: () => void;
}

export function MobileHeader({ onMenuClick }: MobileHeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 lg:hidden">
      <div className="flex items-center justify-between h-16 px-4">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#ff6f61] rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">RF</span>
          </div>
          <span className="text-xl font-bold text-gray-900">Dashboard</span>
        </a>

        {/* Hamburger Menu Button */}
        <button
          type="button"
          onClick={onMenuClick}
          className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 active:bg-gray-200 transition-colors"
          aria-label="Open menu"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
}
