// File: components/ui/Button.tsx
// Created: 2024-11-30
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - Primary Button Component
// CHANGES v1.2.0: Added coral to outline variant for admin UI consistency

import Link from 'next/link';
import clsx from 'clsx';

const baseStyles = {
  solid:
    'inline-flex justify-center rounded-lg font-semibold transition-colors',
  outline:
    'inline-flex justify-center rounded-lg border font-semibold transition-colors',
};

const sizeStyles = {
  sm: 'py-1.5 px-3 text-sm',
  md: 'py-2 px-4 text-base',
  lg: 'py-3 px-6 text-lg',
};

const variantStyles = {
  solid: {
    coral: 'relative overflow-hidden bg-coral-500 text-white before:absolute before:inset-0 active:before:bg-transparent hover:before:bg-white/10 active:bg-coral-600 active:text-white/80 before:transition-colors',
    white:
      'bg-white text-coral-900 hover:bg-white/90 active:bg-white/90 active:text-coral-900/70',
    gray: 'bg-gray-800 text-white hover:bg-gray-900 active:bg-gray-800 active:text-white/80',
    teal: 'bg-teal-500 text-white hover:bg-teal-600 active:bg-teal-700 active:text-white/80',
  },
  outline: {
    gray: 'border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50 active:bg-gray-100 active:text-gray-700/80',
    coral: 'border-coral-300 text-coral-600 hover:border-coral-400 hover:bg-coral-50 active:bg-coral-100 active:text-coral-700',
  },
};

type ButtonProps = (
  | {
      variant?: 'solid';
      color?: keyof typeof variantStyles.solid;
    }
  | {
      variant: 'outline';
      color?: keyof typeof variantStyles.outline;
    }
) & {
  size?: keyof typeof sizeStyles;
} & (
    | Omit<React.ComponentPropsWithoutRef<typeof Link>, 'color'>
    | (Omit<React.ComponentPropsWithoutRef<'button'>, 'color'> & {
        href?: undefined;
      })
  );

export function Button({ className, ...props }: ButtonProps) {
  props.variant ??= 'solid';
  props.color ??= 'coral';
  const size = props.size ?? 'md';

  className = clsx(
    baseStyles[props.variant],
    sizeStyles[size],
    props.variant === 'outline'
      ? variantStyles.outline[props.color]
      : props.variant === 'solid'
        ? variantStyles.solid[props.color]
        : undefined,
    className,
  );

  return typeof props.href === 'undefined' ? (
    <button className={className} {...props} />
  ) : (
    <Link className={className} {...props} />
  );
}
