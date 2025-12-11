// File: components/dashboard/stat.tsx
// Created: 2024-12-10
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Dashboard Stat Card Component

import * as React from 'react';
import Link from 'next/link';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from './badge';
import { Divider } from './divider';

export interface StatProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon?: LucideIcon;
  href?: string;
  compact?: boolean;
}

const Stat = React.forwardRef<HTMLDivElement, StatProps>(
  ({ title, value, change, changeType = 'neutral', icon: Icon, href, compact = false }, ref) => {
    const content = (
      <div ref={ref} className="h-full">
        <Divider className="mb-4" />
        
        {Icon && (
          <div className="flex items-center justify-between mb-3">
            <div className={cn(
              'rounded-lg flex items-center justify-center',
              compact ? 'w-8 h-8' : 'w-10 h-10',
              'bg-gradient-to-br from-coral-50 to-peach-50'
            )}>
              <Icon className={cn(
                'text-coral-600',
                compact ? 'w-4 h-4' : 'w-5 h-5'
              )} />
            </div>
          </div>
        )}
        
        <div className={cn(
          'font-medium text-gray-700',
          compact ? 'text-xs mb-2' : 'text-sm mb-3'
        )}>
          {title}
        </div>
        
        <div className={cn(
          'font-bold text-gray-900',
          compact ? 'text-xl mb-2' : 'text-3xl mb-3'
        )}>
          {value}
        </div>
        
        {change && (
          <div className={cn('text-xs', compact ? 'text-xs' : 'text-sm')}>
            <Badge
              variant={
                changeType === 'positive' ? 'success' :
                changeType === 'negative' ? 'warning' :
                'neutral'
              }
              className="mr-1"
            >
              {change}
            </Badge>
          </div>
        )}
      </div>
    );

    if (href) {
      return (
        <Link
          href={href}
          className="block bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md hover:border-coral-200 transition-all duration-200"
        >
          {content}
        </Link>
      );
    }

    return (
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        {content}
      </div>
    );
  }
);

Stat.displayName = 'Stat';

export { Stat };
