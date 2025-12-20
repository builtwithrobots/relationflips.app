// File: components/dashboard/mobile-bottom-nav.tsx
// Created: 2024-12-20
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Mobile Bottom Navigation Bar
// Thumb-friendly primary navigation for mobile devices

'use client';

import Link from 'next/link';
import { NavItem } from '@/app/dashboard/application-layout';
import { cn } from '@/lib/utils';

interface MobileBottomNavProps {
  navigation: NavItem[];
  isActive: (href: string) => boolean;
}

export function MobileBottomNav({ navigation, isActive }: MobileBottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 lg:hidden">
      <div className="grid grid-cols-4 h-16">
        {navigation.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex flex-col items-center justify-center gap-1 text-xs font-medium transition-colors',
                active
                  ? 'text-[#ff6f61]'
                  : 'text-gray-600 hover:text-[#ff6f61]'
              )}
            >
              <div className="relative">
                <Icon className={cn('h-6 w-6', active && 'drop-shadow-sm')} />
                {item.badge && (
                  <span className="absolute -top-1 -right-1 px-1 text-[8px] font-bold bg-[#ff6f61] text-white rounded-full">
                    +
                  </span>
                )}
              </div>
              <span className="truncate max-w-[60px]">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
