// File: components/ui/Badge.tsx
// Created: 2024-11-30
// Version: 2.1.0
// Last Version: 2.0.0
// RelationFlips™ - Elite Badge Component (Site-Wide Consistency)
// CHANGES v2.1.0: Added semantic variants (foundation=blue, vibe=purple, priority=gray) matching admin portal style for site-wide consistency

import clsx from 'clsx';

const variantStyles = {
  // ========================================
  // ORIGINAL COLOR VARIANTS (Preserved for Backward Compatibility)
  // ========================================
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
  
  // ========================================
  // SEMANTIC VARIANTS (Site-Wide Standard)
  // ========================================
  
  // Foundation badges - BLUE (matches admin portal)
  foundation: 'bg-blue-100 text-blue-700',
  
  // Vibe level badges - PURPLE (matches admin portal)
  vibe: 'bg-purple-100 text-purple-700',
  
  // Priority badges - GRAY (matches admin portal)
  priority: 'bg-gray-100 text-gray-700',
  
  // Success/Audible badges - GREEN (matches admin portal)
  success: 'bg-green-100 text-green-700',
  
  // Additional semantic variants
  default: 'bg-gray-100 text-gray-700 border border-gray-200',
  info: 'bg-blue-50 text-blue-700 border border-blue-200',
  warning: 'bg-amber-50 text-amber-700 border border-amber-200',
  error: 'bg-red-50 text-red-700 border border-red-200',
  
  // Micro journey tags - CORAL (brand accent)
  tag: 'bg-coral-50 text-coral-700',
};

const sizeStyles = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2 py-1 text-xs',      // Default size matching admin
  lg: 'px-3 py-1.5 text-sm',
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: keyof typeof variantStyles;
  size?: keyof typeof sizeStyles;
}

export function Badge({ 
  variant = 'default', 
  size = 'md',
  className, 
  children,
  ...props 
}: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded font-medium transition-colors capitalize',
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

// ========================================
// HELPER COMPONENTS FOR COMMON USE CASES
// ========================================

// Foundation badge with automatic styling
export function FoundationBadge({ 
  foundationName,
  size = 'md'
}: { 
  foundationName: string;
  size?: keyof typeof sizeStyles;
}) {
  return (
    <Badge variant="foundation" size={size}>
      {foundationName}
    </Badge>
  );
}

// Vibe badge with automatic styling
export function VibeBadge({ 
  vibeLevel,
  size = 'md'
}: { 
  vibeLevel: string;
  size?: keyof typeof sizeStyles;
}) {
  return (
    <Badge variant="vibe" size={size}>
      {vibeLevel}
    </Badge>
  );
}

// Priority badge with automatic styling
export function PriorityBadge({ 
  priorityLevel,
  size = 'md'
}: { 
  priorityLevel: string;
  size?: keyof typeof sizeStyles;
}) {
  return (
    <Badge variant="priority" size={size}>
      {priorityLevel}
    </Badge>
  );
}
