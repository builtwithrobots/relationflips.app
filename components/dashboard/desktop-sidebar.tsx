// File: components/dashboard/desktop-sidebar.tsx
// Created: 2024-12-20
// Version: 1.1.0
// Last Version: 1.0.1
// RelationFlips™ - Desktop Fixed Sidebar
// CHANGES v1.1.0: Added special styling for Admin Portal link

'use client';

import Link from 'next/link';
import { NavItem, DashboardUser } from '@/app/dashboard/application-layout';
import { Avatar } from '@/components/dashboard/avatar';
import { cn } from '@/lib/utils';

interface DesktopSidebarProps {
  navigation: NavItem[];
  isActive: (href: string) => boolean;
  user: DashboardUser;
}

export function DesktopSidebar({ navigation, isActive, user }: DesktopSidebarProps) {
  return (
    <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-64 lg:flex-col">
      <div className="flex flex-col bg-white border-r border-gray-200 h-full">
        {/* Logo Header */}
        <div className="flex h-16 shrink-0 items-center px-6 border-b border-gray-200">
          <a href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#ff6f61] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">RF</span>
            </div>
            <span className="text-xl font-bold text-gray-900">Dashboard</span>
          </a>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <div className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              const isAdminLink = item.adminOnly;
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    'group flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                    isAdminLink && 'border border-purple-200 bg-purple-50/50',
                    active && !isAdminLink && 'bg-[#ff6f61]/10 text-[#ff6f61]',
                    active && isAdminLink && 'bg-purple-100 text-purple-700 border-purple-300',
                    !active && !isAdminLink && 'text-gray-700 hover:bg-gray-50 hover:text-[#ff6f61]',
                    !active && isAdminLink && 'text-purple-700 hover:bg-purple-100 hover:border-purple-300'
                  )}
                >
                  <Icon 
                    className={cn(
                      'h-5 w-5 shrink-0 transition-colors',
                      active && !isAdminLink && 'text-[#ff6f61]',
                      active && isAdminLink && 'text-purple-600',
                      !active && !isAdminLink && 'text-gray-400 group-hover:text-[#ff6f61]',
                      !active && isAdminLink && 'text-purple-500'
                    )} 
                  />
                  <span className="truncate">{item.name}</span>
                  {item.badge && (
                    <span className="ml-auto inline-flex items-center px-2 py-0.5 text-xs font-semibold bg-[#ff6f61] text-white rounded-full">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* User Footer */}
        {user && (
          <div className="border-t border-gray-200 p-4">
            <div className="flex items-center gap-3">
              <Avatar 
                src={user.imageUrl} 
                initials={user.firstName?.[0] || 'U'}
                square
                className="w-10 h-10"
              />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium text-gray-900 truncate">
                  {user.firstName || 'User'}
                </div>
                <div className="text-xs text-gray-500 truncate">
                  {user.primaryEmailAddress?.emailAddress}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
