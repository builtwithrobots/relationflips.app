// File: components/dashboard/sidebar.tsx
// Created: 2024-12-10
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Dashboard Sidebar Navigation Components
// CHANGES: Fixed TypeScript - href is required

'use client';

import * as React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const Sidebar = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex flex-col bg-white border-r border-gray-200', className)}
    {...props}
  />
));
Sidebar.displayName = 'Sidebar';

const SidebarHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex h-16 shrink-0 items-center px-6 border-b border-gray-200', className)}
    {...props}
  />
));
SidebarHeader.displayName = 'SidebarHeader';

const SidebarBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex-1 overflow-y-auto px-3 py-4', className)}
    {...props}
  />
));
SidebarBody.displayName = 'SidebarBody';

const SidebarFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('border-t border-gray-200 p-3', className)}
    {...props}
  />
));
SidebarFooter.displayName = 'SidebarFooter';

const SidebarSection = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('space-y-1', className)} {...props} />
));
SidebarSection.displayName = 'SidebarSection';

const SidebarHeading = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn('px-3 mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider', className)}
    {...props}
  />
));
SidebarHeading.displayName = 'SidebarHeading';

interface SidebarItemProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string;
  current?: boolean;
  badge?: string;
}

const SidebarItem = React.forwardRef<HTMLAnchorElement, SidebarItemProps>(
  ({ className, current, badge, children, href, ...props }, ref) => (
    <Link
      ref={ref}
      href={href}
      className={cn(
        'group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200',
        current
          ? 'bg-coral-50 text-coral-700'
          : 'text-gray-700 hover:bg-gray-50 hover:text-coral-600',
        className
      )}
      {...props}
    >
      {children}
      {badge && (
        <span className="ml-auto inline-flex items-center rounded-full bg-gradient-to-r from-coral-500 to-peach-500 px-2 py-0.5 text-xs font-medium text-white">
          {badge}
        </span>
      )}
    </Link>
  )
);
SidebarItem.displayName = 'SidebarItem';

const SidebarLabel = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span ref={ref} className={cn('truncate', className)} {...props} />
));
SidebarLabel.displayName = 'SidebarLabel';

export {
  Sidebar,
  SidebarHeader,
  SidebarBody,
  SidebarFooter,
  SidebarSection,
  SidebarHeading,
  SidebarItem,
  SidebarLabel,
};
