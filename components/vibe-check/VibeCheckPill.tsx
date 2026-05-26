// File: components/vibe-check/VibeCheckPill.tsx
// Created: 2026-01-16
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - VibeCheck Segmented Pill Control
// Purpose: Elegant vibe switcher for mid-session intensity adjustment
// CHANGES v1.1.0: Phase 5.5 Block 1. Compact variant tap targets grow from
//   40×40 to 48×48 so each vibe button comfortably exceeds the 44px Apple HIG
//   minimum and lands closer to onboarding's 56px tile bar.

'use client';

import { memo } from 'react';
import { motion } from 'framer-motion';
import { Snowflake, Zap, Flame } from 'lucide-react';

type VibeLevel = 'chill' | 'bold' | 'wild';

interface VibeCheckPillProps {
  currentVibe: VibeLevel;
  onVibeChange: (vibe: VibeLevel) => void;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

// Vibe configurations with colors and icons
const VIBE_CONFIG: Record<VibeLevel, {
  label: string;
  icon: typeof Snowflake;
  bgColor: string;
  textColor: string;
  activeGlow: string;
}> = {
  chill: {
    label: 'Chill',
    icon: Snowflake,
    bgColor: 'bg-sky-500',
    textColor: 'text-sky-600',
    activeGlow: 'shadow-sky-500/50'
  },
  bold: {
    label: 'Bold',
    icon: Zap,
    bgColor: 'bg-amber-500',
    textColor: 'text-amber-600',
    activeGlow: 'shadow-amber-500/50'
  },
  wild: {
    label: 'Wild',
    icon: Flame,
    bgColor: 'bg-rose-500',
    textColor: 'text-rose-600',
    activeGlow: 'shadow-rose-500/50'
  }
};

const VIBES: VibeLevel[] = ['chill', 'bold', 'wild'];

export const VibeCheckPill = memo(function VibeCheckPill({
  currentVibe,
  onVibeChange,
  disabled = false,
  size = 'md',
  className = ''
}: VibeCheckPillProps) {
  // Size classes
  const sizeClasses = {
    sm: {
      container: 'h-8 p-0.5 text-xs',
      button: 'px-2 py-1',
      icon: 'w-3 h-3',
      gap: 'gap-1'
    },
    md: {
      container: 'h-10 p-1 text-sm',
      button: 'px-3 py-1.5',
      icon: 'w-4 h-4',
      gap: 'gap-1.5'
    },
    lg: {
      container: 'h-12 p-1 text-base',
      button: 'px-4 py-2',
      icon: 'w-5 h-5',
      gap: 'gap-2'
    }
  };

  const sizes = sizeClasses[size];

  return (
    <div
      className={`
        relative inline-flex items-center rounded-full bg-gray-100
        ${sizes.container}
        ${disabled ? 'opacity-50 pointer-events-none' : ''}
        ${className}
      `}
      role="radiogroup"
      aria-label="Select vibe intensity"
    >
      {/* Sliding background indicator */}
      <motion.div
        className={`
          absolute rounded-full shadow-lg
          ${VIBE_CONFIG[currentVibe].bgColor}
          ${VIBE_CONFIG[currentVibe].activeGlow}
        `}
        layoutId="vibe-indicator"
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 35
        }}
        style={{
          width: `${100 / 3}%`,
          height: 'calc(100% - 4px)',
          top: '2px',
          left: `calc(${VIBES.indexOf(currentVibe) * (100 / 3)}% + 2px)`
        }}
      />

      {/* Vibe buttons */}
      {VIBES.map((vibe) => {
        const config = VIBE_CONFIG[vibe];
        const Icon = config.icon;
        const isActive = currentVibe === vibe;

        return (
          <button
            key={vibe}
            onClick={() => !disabled && onVibeChange(vibe)}
            className={`
              relative z-10 flex items-center justify-center rounded-full
              font-medium transition-colors duration-200
              ${sizes.button} ${sizes.gap}
              ${isActive ? 'text-white' : `${config.textColor} hover:text-gray-900`}
            `}
            role="radio"
            aria-checked={isActive}
            aria-label={`${config.label} vibe`}
            disabled={disabled}
          >
            <Icon className={sizes.icon} />
            <span className="hidden sm:inline">{config.label}</span>
          </button>
        );
      })}
    </div>
  );
});

// Compact version for mobile - just icons (larger touch targets)
export const VibeCheckPillCompact = memo(function VibeCheckPillCompact({
  currentVibe,
  onVibeChange,
  disabled = false,
  className = ''
}: Omit<VibeCheckPillProps, 'size'>) {
  return (
    <div
      className={`
        relative flex items-center justify-center rounded-full bg-gray-100 h-13 p-1
        ${disabled ? 'opacity-50 pointer-events-none' : ''}
        ${className}
      `}
      style={{ height: '52px', width: '156px' }}
      role="radiogroup"
      aria-label="Select vibe intensity"
    >
      {/* Sliding background indicator */}
      <motion.div
        className={`
          absolute rounded-full shadow-md
          ${VIBE_CONFIG[currentVibe].bgColor}
        `}
        layoutId="vibe-indicator-compact"
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 35
        }}
        style={{
          width: '48px',
          height: '48px',
          top: '2px',
          left: `calc(${VIBES.indexOf(currentVibe) * 48 + 6}px)`
        }}
      />

      {VIBES.map((vibe) => {
        const config = VIBE_CONFIG[vibe];
        const Icon = config.icon;
        const isActive = currentVibe === vibe;

        return (
          <button
            key={vibe}
            onClick={() => !disabled && onVibeChange(vibe)}
            className={`
              relative z-10 w-12 h-12 flex items-center justify-center rounded-full
              transition-colors duration-200 active:scale-[0.92]
              ${isActive ? 'text-white' : `${config.textColor} hover:text-gray-700`}
            `}
            role="radio"
            aria-checked={isActive}
            aria-label={`${config.label} vibe`}
            disabled={disabled}
          >
            <Icon className="w-5 h-5" />
          </button>
        );
      })}
    </div>
  );
});

export default VibeCheckPill;
