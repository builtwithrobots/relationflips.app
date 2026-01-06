// File: components/dashboard/mobile-sidebar.tsx
// Created: 2024-12-20
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - Mobile Sidebar Overlay
// CHANGES v1.2.0: Updated My Library route from /mylibrary to /dashboard/library

'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { X, Home, TrendingUp, Sparkles, Settings, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavItem, DashboardUser } from '@/app/dashboard/application-layout';
import { Avatar } from '@/components/dashboard/avatar';
import { cn } from '@/lib/utils';

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  navigation: NavItem[];
  isActive: (href: string) => boolean;
  user: DashboardUser;
}

// Updated navigation with My Library
const updatedNavigation: NavItem[] = [
  { name: 'Dashboard', href: '/dashboard', icon: Home },
  { name: 'Growth', href: '/dashboard/growth', icon: TrendingUp },
  { name: 'My Library', href: '/dashboard/library', icon: BookOpen },
  { name: 'Insights', href: '/dashboard/insights', icon: Sparkles, badge: 'Plus' },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export function MobileSidebar({ isOpen, onClose, navigation, isActive, user }: MobileSidebarProps) {
  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Use updated navigation if provided navigation doesn't include My Library
  const navItems = navigation.some(item => item.href === '/dashboard/library') 
    ? navigation 
    : updatedNavigation;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-gray-900/50 backdrop-blur-sm lg:hidden"
          />

          {/* Sidebar Panel */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-xl lg:hidden flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-[#ff6f61] rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">RF</span>
                </div>
                <span className="text-xl font-bold text-gray-900">Menu</span>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 active:bg-gray-200 transition-colors"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* User Info */}
            {user && (
              <div className="p-6 border-b border-gray-200 bg-gray-50">
                <div className="flex items-center gap-3">
                  <Avatar 
                    src={user.imageUrl} 
                    initials={user.firstName?.[0] || 'U'}
                    square
                    className="w-12 h-12"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-gray-900 truncate">
                      {user.firstName || 'User'}
                    </div>
                    <div className="text-xs text-gray-500 truncate">
                      {user.primaryEmailAddress?.emailAddress}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto p-4">
              <div className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);

                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={onClose}
                      className={cn(
                        'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                        active
                          ? 'bg-[#ff6f61]/10 text-[#ff6f61]'
                          : 'text-gray-700 hover:bg-gray-100'
                      )}
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      <span>{item.name}</span>
                      {item.badge && (
                        <span className="ml-auto px-2 py-0.5 text-xs font-semibold bg-[#ff6f61] text-white rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-gray-200 bg-gray-50">
              <p className="text-xs text-gray-500 text-center">
                © 2024 RelationFlips™
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
