// File: components/dashboard/desktop-sidebar.tsx
// Created: 2025-11-16
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - Desktop Sidebar Navigation
// CHANGES v1.2.0: Added My Library link with BookOpen icon

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, 
  TrendingUp, 
  Sparkles, 
  Settings, 
  ArrowLeft, 
  CreditCard, 
  ShoppingBag,
  HelpCircle,
  Zap,
  Shield,
  BookOpen
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavItem {
  name: string;
  href: string;
  icon: any;
  badge?: string;
  requiresPlus?: boolean;
  color?: string;
}

const mainNavigation: NavItem[] = [
  { name: 'Dashboard', href: '/dashboard', icon: Home },
  { name: 'Growth', href: '/dashboard/growth', icon: TrendingUp },
  { name: 'My Library', href: '/mylibrary', icon: BookOpen },
  { name: 'Insights', href: '/dashboard/insights', icon: Sparkles, badge: 'Plus', requiresPlus: true },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

const siteNavigation: NavItem[] = [
  { name: 'Home', href: '/', icon: ArrowLeft },
  { name: 'Pricing', href: '/pricing', icon: CreditCard },
  { name: 'Shop', href: '/shop', icon: ShoppingBag },
];

const bottomNavigation: NavItem[] = [
  { name: 'Support', href: '/support', icon: HelpCircle },
  { name: "What's New", href: '/changelog', icon: Zap },
];

interface DesktopSidebarProps {
  isAdmin?: boolean;
}

export function DesktopSidebar({ isAdmin = false }: DesktopSidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/dashboard') {
      return pathname === href;
    }
    if (href === '/dashboard/growth') {
      return pathname === href || 
             pathname?.startsWith('/dashboard/sessions') || 
             pathname?.startsWith('/dashboard/progress');
    }
    return pathname?.startsWith(href);
  };

  return (
    <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-50 lg:block lg:w-64 lg:overflow-y-auto lg:bg-white lg:border-r lg:border-gray-200">
      {/* Logo Header */}
      <div className="flex h-16 shrink-0 items-center px-6 border-b border-gray-200">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-coral-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">RF</span>
          </div>
          <span className="text-xl font-bold text-gray-900">
            Dashboard
          </span>
        </Link>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-3 py-4">
        <ul className="space-y-1">
          {mainNavigation.map((item) => {
            const active = isActive(item.href);
            const Icon = item.icon;

            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={cn(
                    'group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200',
                    active
                      ? 'bg-coral-50 text-coral-700'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-coral-600'
                  )}
                >
                  <Icon
                    className={cn(
                      'h-5 w-5 shrink-0 transition-colors',
                      active ? 'text-coral-600' : 'text-gray-400 group-hover:text-coral-500'
                    )}
                  />
                  {item.name}
                  {item.badge && (
                    <span className="ml-auto inline-flex items-center rounded-full bg-coral-500 px-2 py-0.5 text-xs font-medium text-white">
                      {item.badge}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Admin Portal Link (Conditional) */}
        {isAdmin && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <Link
              href="/rfadmin"
              className="group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-purple-700 hover:bg-purple-50 transition-all duration-200"
            >
              <Shield className="h-5 w-5 shrink-0 text-purple-600 group-hover:text-purple-700" />
              Admin Portal
            </Link>
          </div>
        )}

        {/* Site Navigation */}
        <div className="mt-8">
          <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            Site
          </p>
          <ul className="space-y-1">
            {siteNavigation.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-coral-600 transition-all duration-200"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-gray-400 group-hover:text-coral-500" />
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Bottom Navigation */}
        <div className="mt-8">
          <ul className="space-y-1">
            {bottomNavigation.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-coral-600 transition-all duration-200"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-gray-400 group-hover:text-coral-500" />
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </div>
  );
}
