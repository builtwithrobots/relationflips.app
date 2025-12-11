// File: app/dashboard/application-layout.tsx
// Created: 2024-12-10
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Dashboard Application Layout (Catalyst-inspired)

'use client';

import { useUser } from '@clerk/nextjs';
import { usePathname } from 'next/navigation';
import { Home, TrendingUp, Sparkles, Settings, HelpCircle, Zap } from 'lucide-react';
import { Avatar } from '@/components/dashboard/avatar';
import { 
  Sidebar, 
  SidebarHeader, 
  SidebarBody, 
  SidebarFooter,
  SidebarSection,
  SidebarHeading,
  SidebarItem,
  SidebarLabel
} from '@/components/dashboard/sidebar';
import { SidebarLayout } from '@/components/dashboard/sidebar-layout';

interface NavItem {
  name: string;
  href: string;
  icon: any;
  badge?: string;
}

const mainNavigation: NavItem[] = [
  { name: 'Dashboard', href: '/dashboard', icon: Home },
  { name: 'Growth', href: '/dashboard/growth', icon: TrendingUp },
  { name: 'Insights', href: '/dashboard/insights', icon: Sparkles, badge: 'Plus' },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

const bottomNavigation: NavItem[] = [
  { name: 'Support', href: '/support', icon: HelpCircle },
  { name: "What's New", href: '/changelog', icon: Zap },
];

export function ApplicationLayout({ children }: { children: React.ReactNode }) {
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

  return (
    <SidebarLayout
      sidebar={
        <Sidebar>
          {/* Logo Header */}
          <SidebarHeader>
            <a href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#ff6f61] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">RF</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Dashboard</span>
            </a>
          </SidebarHeader>

          <SidebarBody>
            {/* Main Navigation */}
            <SidebarSection>
              {mainNavigation.map((item) => {
                const Icon = item.icon;
                return (
                  <SidebarItem 
                    key={item.name}
                    href={item.href}
                    current={isActive(item.href)}
                    badge={item.badge}
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    <SidebarLabel>{item.name}</SidebarLabel>
                  </SidebarItem>
                );
              })}
            </SidebarSection>

            {/* Recent Sessions Section - Placeholder */}
            <div className="my-4 border-t border-gray-200" />
            <div className="mb-4">
              <SidebarHeading>Recent</SidebarHeading>
              <div className="text-xs text-gray-500 px-3 py-2">
                Sessions will appear here
              </div>
            </div>

            {/* Spacer */}
            <div className="flex-1" />

            {/* Bottom Navigation */}
            <div className="border-t border-gray-200 pt-4">
              {bottomNavigation.map((item) => {
                const Icon = item.icon;
                return (
                  <SidebarItem key={item.name} href={item.href}>
                    <Icon className="h-5 w-5 shrink-0" />
                    <SidebarLabel>{item.name}</SidebarLabel>
                  </SidebarItem>
                );
              })}
            </div>
          </SidebarBody>

          {/* User Footer */}
          <SidebarFooter>
            <div className="flex items-center gap-3">
              <Avatar 
                src={user?.imageUrl} 
                initials={user?.firstName?.[0] || 'U'}
                square
              />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium text-gray-900 truncate">
                  {user?.firstName || 'User'}
                </div>
                <div className="text-xs text-gray-500 truncate">
                  {user?.primaryEmailAddress?.emailAddress}
                </div>
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>
      }
    >
      {children}
    </SidebarLayout>
  );
}
