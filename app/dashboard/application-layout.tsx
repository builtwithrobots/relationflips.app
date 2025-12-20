// File: app/dashboard/application-layout.tsx
// Created: 2024-12-10
// Version: 2.0.1
// Last Version: 2.0.0
// RelationFlips™ - Mobile-First Dashboard Layout (Elite Refactor)
// CHANGES v2.0.1: Fixed TypeScript - use UserResource from Clerk client instead of server User type

'use client';

import { useState } from 'react';
import { useUser, type UserResource } from '@clerk/nextjs';
import { usePathname } from 'next/navigation';
import { Home, TrendingUp, Sparkles, Settings, HelpCircle, Zap, Globe, Bug } from 'lucide-react';
import { MobileBottomNav } from '@/components/dashboard/mobile-bottom-nav';
import { MobileHeader } from '@/components/dashboard/mobile-header';
import { MobileSidebar } from '@/components/dashboard/mobile-sidebar';
import { DesktopSidebar } from '@/components/dashboard/desktop-sidebar';

export interface NavItem {
  name: string;
  href: string;
  icon: any;
  badge?: string;
  primary?: boolean; // Show in mobile bottom nav
}

export type DashboardUser = UserResource | null | undefined;

// Navigation configuration
export const navigationConfig: NavItem[] = [
  { name: 'Dashboard', href: '/dashboard', icon: Home, primary: true },
  { name: 'Growth', href: '/dashboard/growth', icon: TrendingUp, primary: true },
  { name: 'Insights', href: '/dashboard/insights', icon: Sparkles, badge: 'Plus' },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings, primary: true },
  { name: 'Home', href: '/', icon: Globe },
  { name: 'Bugs', href: '/bugs', icon: Bug },
  { name: 'Support', href: '/support', icon: HelpCircle },
  { name: "What's New", href: '/changelog', icon: Zap },
];

export function ApplicationLayout({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user } = useUser();
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/dashboard') return pathname === href;
    if (href === '/dashboard/growth') {
      return pathname === href || 
             pathname?.startsWith('/dashboard/sessions') || 
             pathname?.startsWith('/dashboard/progress');
    }
    return pathname?.startsWith(href);
  };

  // Split navigation for mobile
  const primaryNav = navigationConfig.filter(item => item.primary);
  const secondaryNav = navigationConfig.filter(item => !item.primary);

  return (
    <>
      {/* Desktop Layout (lg and above) */}
      <div className="hidden lg:flex lg:min-h-screen lg:bg-gray-50">
        {/* Desktop Sidebar */}
        <DesktopSidebar 
          navigation={navigationConfig}
          isActive={isActive}
          user={user}
        />

        {/* Main Content */}
        <div className="flex-1 lg:pl-64">
          <main className="w-full">
            {children}
          </main>
        </div>
      </div>

      {/* Mobile Layout (below lg) */}
      <div className="lg:hidden flex flex-col min-h-screen bg-gray-50">
        {/* Mobile Header */}
        <MobileHeader onMenuClick={() => setMobileMenuOpen(true)} />

        {/* Mobile Sidebar Overlay */}
        <MobileSidebar
          isOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          navigation={secondaryNav}
          isActive={isActive}
          user={user}
        />

        {/* Main Content */}
        <main className="flex-1 pb-16 overflow-y-auto">
          {children}
        </main>

        {/* Mobile Bottom Navigation */}
        <MobileBottomNav 
          navigation={primaryNav}
          isActive={isActive}
        />
      </div>
    </>
  );
}
