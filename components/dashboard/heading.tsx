// File: components/dashboard/heading.tsx
// Created: 2024-12-10
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Dashboard Heading Components

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
}

const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, level = 1, ...props }, ref) => {
    const Tag = `h${level}` as const;
    
    return React.createElement(Tag, {
      ref,
      className: cn(
        'font-bold text-gray-900 tracking-tight',
        {
          'text-2xl sm:text-3xl': level === 1,
          'text-xl sm:text-2xl': level === 2,
          'text-lg sm:text-xl': level === 3,
          'text-base sm:text-lg': level === 4,
          'text-sm sm:text-base': level === 5,
          'text-xs sm:text-sm': level === 6,
        },
        className
      ),
      ...props
    });
  }
);

Heading.displayName = 'Heading';

const Subheading = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => {
    return (
      <h2
        ref={ref}
        className={cn('text-sm font-semibold text-gray-700', className)}
        {...props}
      />
    );
  }
);

Subheading.displayName = 'Subheading';

export { Heading, Subheading };
