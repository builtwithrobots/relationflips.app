// File: components/ui/Badge.tsx
// Created: 2024-11-30
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Elite Badge Component (Foundation-Aware, Backward Compatible)
// CHANGES v2.0.0: Added foundation support, size variants, and new semantic variants (purely additive - zero breaking changes)

import clsx from 'clsx';

const variantStyles = {
  // Original variants - preserved for backward compatibility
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
  
  // New semantic variants - for library system and future features
  default: 'bg-gray-100 text-gray-700 border border-gray-200',
  info: 'bg-blue-50 text-blue-700 border border-blue-200',
  success: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  warning: 'bg-amber-50 text-amber-700 border border-amber-200',
  error: 'bg-red-50 text-red-700 border border-red-200',
  
  // Foundation variant - uses custom color via inline style
  foundation: 'text-white border border-white/20',
};

const sizeStyles = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2 py-1 text-xs',      // Original size, now named 'md'
  lg: 'px-3 py-1.5 text-sm',
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: keyof typeof variantStyles;
  size?: keyof typeof sizeStyles;
  foundationColor?: string;  // Only used with variant="foundation"
}

export function Badge({ 
  variant = 'gray', 
  size = 'md',
  foundationColor,
  className, 
  children,
  ...props 
}: BadgeProps) {
  // Build inline style for foundation variant
  const foundationStyle = variant === 'foundation' && foundationColor
    ? { backgroundColor: foundationColor }
    : {};

  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full font-medium transition-colors',
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      style={Object.keys(foundationStyle).length > 0 ? foundationStyle : undefined}
      {...props}
    >
      {children}
    </span>
  );
}

// Helper component for foundation badges with automatic color application
export function FoundationBadge({ 
  foundationName, 
  foundationColor,
  size = 'sm'
}: { 
  foundationName: string; 
  foundationColor: string;
  size?: keyof typeof sizeStyles;
}) {
  return (
    <Badge variant="foundation" size={size} foundationColor={foundationColor}>
      {foundationName}
    </Badge>
  );
}
