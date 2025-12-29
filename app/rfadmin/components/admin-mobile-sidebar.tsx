// File: app/rfadmin/components/admin-mobile-sidebar.tsx
// Created: 2024-12-22
// Version: 1.3.0
// Last Version: 1.2.0
// RelationFlips™ - Admin Mobile Sidebar Overlay
// CHANGES v1.3.0: Added Books management link

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  DollarSign, 
  Users, 
  FileText, 
  MessageSquare,
  BookOpen,
  Sparkles,
  Settings,
  X,
  LogOut,
  Home,
  User
} from 'lucide-react';
import { SignOutButton } from '@clerk/nextjs';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Overview', href: '/rfadmin', icon: LayoutDashboard },
  { name: 'Business', href: '/rfadmin/business', icon: DollarSign },
  { name: 'Users', href: '/rfadmin/users', icon: Users },
  { name: 'Content', href: '/rfadmin/content', icon: FileText },
  { name: 'Questions', href: '/rfadmin/question-mgmt', icon: MessageSquare },
  { name: 'Books', href: '/rfadmin/books', icon: BookOpen },
  { name: 'InsightEngine', href: '/rfadmin/insightengine-tester', icon: Sparkles },
  { name: 'System', href: '/rfadmin/system', icon: Settings },
];

const quickLinks = [
  { name: 'User Dashboard', href: '/dashboard', icon: User },
  { name: 'Home', href: '/', icon: Home },
];

interface AdminMobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AdminMobileSidebar({ isOpen, onClose }: AdminMobileSidebarProps) {
  const pathname = usePathname();

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        onClick={onClose}
      />

      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 w-64 bg-white z-50 lg:hidden shadow-xl">
        {/* Header */}
        <div className="flex h-16 items-center justify-between px-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-coral-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">RF</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">rfadmin</h1>
              <p className="text-xs text-gray-500">Admin Portal</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-md"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onClose}
                className={cn(
                  'flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors',
                  isActive
                    ? 'bg-coral-50 text-coral-700'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                )}
              >
                <Icon className={cn('mr-3 h-5 w-5', isActive ? 'text-coral-600' : 'text-gray-400')} />
                {item.name}
              </Link>
            );
          })}

          {/* Quick Links Section */}
          <div className="pt-4 border-t border-gray-200 mt-4">
            <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Quick Links
            </p>
            {quickLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={onClose}
                  className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-50 hover:text-gray-900 transition-colors"
                >
                  <Icon className="mr-3 h-5 w-5 text-gray-400" />
                  {item.name}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Sign Out */}
        <div className="border-t border-gray-200 p-4">
          <SignOutButton>
            <button className="flex w-full items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
              <LogOut className="mr-3 h-5 w-5 text-gray-400" />
              Sign Out
            </button>
          </SignOutButton>
        </div>
      </div>
    </>
  );
}
