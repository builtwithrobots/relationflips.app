// File: components/dashboard/button.tsx
// Created: 2024-12-10
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Dashboard Button Component (Catalyst-inspired, RF styled)

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '@/lib/utils';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    
    return (
      <Comp
        className={cn(
          // Base styles
          'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral-500 focus-visible:ring-offset-2',
          'disabled:pointer-events-none disabled:opacity-50',
          
          // Variants
          {
            'bg-gradient-to-r from-coral-500 to-peach-500 text-white shadow-md hover:shadow-lg hover:from-coral-600 hover:to-peach-600':
              variant === 'primary',
            'bg-white text-coral-700 border-2 border-coral-200 hover:bg-coral-50 hover:border-coral-300':
              variant === 'secondary',
            'border-2 border-coral-500 text-coral-700 bg-transparent hover:bg-coral-50':
              variant === 'outline',
            'text-gray-700 hover:bg-gray-100 hover:text-coral-600':
              variant === 'ghost',
            'bg-red-500 text-white hover:bg-red-600 shadow-md':
              variant === 'destructive',
          },
          
          // Sizes
          {
            'px-3 py-1.5 text-xs': size === 'sm',
            'px-4 py-2 text-sm': size === 'md',
            'px-6 py-3 text-base': size === 'lg',
          },
          
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';

export { Button };
