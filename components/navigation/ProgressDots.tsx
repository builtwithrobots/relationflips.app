// File: components/navigation/ProgressDots.tsx
// Created: 2026-01-19
// RelationFlips™ - Elegant progress dots with animations

'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface ProgressDotsProps {
  currentStep: number;
  totalSteps: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const ProgressDots: React.FC<ProgressDotsProps> = ({
  currentStep,
  totalSteps,
  size = 'md',
  className = ''
}) => {
  const sizeClasses = {
    sm: 'w-1.5 h-1.5',
    md: 'w-2 h-2',
    lg: 'w-2.5 h-2.5'
  };

  const gapClasses = {
    sm: 'gap-1.5',
    md: 'gap-2',
    lg: 'gap-2.5'
  };

  return (
    <div className={`flex items-center ${gapClasses[size]} ${className}`}>
      {Array.from({ length: totalSteps }).map((_, index) => {
        const isCompleted = index < currentStep;
        const isCurrent = index === currentStep;

        return (
          <motion.div
            key={index}
            className={`${sizeClasses[size]} rounded-full transition-colors duration-300 ${
              isCompleted
                ? 'bg-gradient-to-r from-coral-500 to-primary-500'
                : isCurrent
                ? 'bg-gradient-to-r from-coral-400 to-primary-400 ring-2 ring-coral-200 ring-offset-1'
                : 'bg-gray-200'
            }`}
            initial={false}
            animate={{
              scale: isCurrent ? 1.2 : 1,
              opacity: 1
            }}
            transition={{
              type: 'spring',
              stiffness: 500,
              damping: 30
            }}
          >
            {/* Pulse effect on current dot */}
            {isCurrent && (
              <motion.div
                className="absolute inset-0 rounded-full bg-coral-400"
                initial={{ scale: 1, opacity: 0.5 }}
                animate={{ scale: 1.8, opacity: 0 }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeOut'
                }}
                style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
              />
            )}
          </motion.div>
        );
      })}
    </div>
  );
};
