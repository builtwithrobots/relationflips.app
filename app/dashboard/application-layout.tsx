// File: app/dashboard/application-layout.tsx
// Created: 2024-12-10
// Version: 2.5.0
// Last Version: 2.4.0
// RelationFlips™ - Mobile-First Dashboard Layout (Elite Refactor)
// CHANGES v2.5.0: Added marketing page links (Pricing, Features, Store) for site navigation

'use client';

import { useState, useEffect } from 'react';
import { useUser, useAuth } from '@clerk/nextjs';
import { usePathname } from 'next/navigation';
import { Home, TrendingUp, Sparkles, Settings, HelpCircle, Zap, Bug, Shield, BookOpen, CreditCard, Star, ShoppingBag, Info } from 'lucide-react';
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
  adminOnly?: boolean; // Only show for admin users
}

// Use inferred type from useUser hook
export type DashboardUser = ReturnType<typeof useUser>['user'];

// Base navigation configuration
const baseNavigationConfig: NavItem[] = [
  { name: 'Dashboard', href: '/dashboard', icon: Home, primary: true },
  { name: 'Growth', href: '/dashboard/growth', icon: TrendingUp, primary: true },
  { name: 'My Library', href: '/dashboard/library', icon: BookOpen },
  { name: 'Insights', href: '/dashboard/insights', icon: Sparkles, badge: 'Plus' },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings, primary: true },
  { name: 'Pricing', href: '/pricing', icon: CreditCard },
  { name: 'Features', href: '/features', icon: Star },
  { name: 'Store', href: '/store', icon: ShoppingBag },
  { name: 'About', href: '/about', icon: Info },
  { name: 'Bugs', href: '/bugs', icon: Bug },
  { name: 'Support', href: '/support', icon: HelpCircle },
  { name: "What's New", href: '/changelog', icon: Zap },
];

// Admin-only navigation item
const adminNavItem: NavItem = {
  name: 'Admin Portal',
  href: '/rfadmin',
  icon: Shield,
  adminOnly: true,
};

export function ApplicationLayout({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const { user } = useUser();
  const { getToken } = useAuth();
  const pathname = usePathname();

  // Check if user is admin
  useEffect(() => {
    async function checkAdminStatus() {
      try {
        const token = await getToken({ template: 'rf-defaultv2' });
        
        if (token) {
          const base64Url = token.split('.')[1];
          const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
          const jsonPayload = decodeURIComponent(
            atob(base64)
              .split('')
              .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
              .join('')
          );
          
          const claims = JSON.parse(jsonPayload);
          setIsAdmin(claims.role === 'admin');
        }
      } catch (error) {
        console.error('Error checking admin status:', error);
      }
    }
    
    if (user) {
      checkAdminStatus();
    }
  }, [user, getToken]);

  // Build navigation config with conditional admin link
  const navigationConfig = isAdmin 
    ? [...baseNavigationConfig, adminNavItem]
    : baseNavigationConfig;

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
