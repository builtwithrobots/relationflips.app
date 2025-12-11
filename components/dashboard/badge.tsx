// File: components/dashboard/badge.tsx
// Created: 2024-12-10
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Dashboard Badge Component

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'neutral';
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = 'neutral', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors',
          {
            'bg-gradient-to-r from-coral-500 to-peach-500 text-white':
              variant === 'primary',
            'bg-peach-100 text-peach-800':
              variant === 'secondary',
            'bg-emerald-100 text-emerald-800':
              variant === 'success',
            'bg-amber-100 text-amber-800':
              variant === 'warning',
            'bg-gray-100 text-gray-800':
              variant === 'neutral',
          },
          className
        )}
        {...props}
      />
    );
  }
);

Badge.displayName = 'Badge';

export { Badge };
