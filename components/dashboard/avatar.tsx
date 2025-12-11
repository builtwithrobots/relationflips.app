// File: components/dashboard/avatar.tsx
// Created: 2024-12-10
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Dashboard Avatar Component

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface AvatarProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  initials?: string;
  square?: boolean;
}

const Avatar = React.forwardRef<HTMLImageElement, AvatarProps>(
  ({ className, src, alt, initials, square = false, ...props }, ref) => {
    if (!src && initials) {
      return (
        <div
          className={cn(
            'inline-flex items-center justify-center bg-gradient-to-br from-coral-500 to-peach-500 text-white font-semibold',
            square ? 'rounded-lg' : 'rounded-full',
            'size-10',
            className
          )}
        >
          {initials}
        </div>
      );
    }

    return (
      <img
        ref={ref}
        src={src}
        alt={alt || 'Avatar'}
        className={cn(
          'object-cover',
          square ? 'rounded-lg' : 'rounded-full',
          'size-10',
          className
        )}
        {...props}
      />
    );
  }
);

Avatar.displayName = 'Avatar';

export { Avatar };
