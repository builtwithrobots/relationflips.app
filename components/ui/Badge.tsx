// File: components/ui/Badge.tsx
// Created: 2024-11-30
// Version: 1.0.0
// RelationFlips™ - Badge Component (Pill-shaped)

import clsx from 'clsx';

const variantStyles = {
  coral: 'bg-coral-50 text-coral-700 inset-ring inset-ring-coral-600/10',
  peach: 'bg-orange-50 text-orange-700 inset-ring inset-ring-orange-600/10',
  teal: 'bg-teal-50 text-teal-700 inset-ring inset-ring-teal-600/20',
  gray: 'bg-gray-50 text-gray-600 inset-ring inset-ring-gray-500/10',
  red: 'bg-red-50 text-red-700 inset-ring inset-ring-red-600/10',
  yellow: 'bg-yellow-50 text-yellow-800 inset-ring inset-ring-yellow-600/20',
  green: 'bg-green-50 text-green-700 inset-ring inset-ring-green-600/20',
  blue: 'bg-blue-50 text-blue-700 inset-ring inset-ring-blue-700/10',
  purple: 'bg-purple-50 text-purple-700 inset-ring inset-ring-purple-700/10',
  pink: 'bg-pink-50 text-pink-700 inset-ring inset-ring-pink-700/10',
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: keyof typeof variantStyles;
}

export function Badge({ 
  variant = 'gray', 
  className, 
  children,
  ...props 
}: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-2 py-1 text-xs font-medium',
        variantStyles[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
