// File: components/backgrounds/variants/CoralPeachGradient.tsx
// Created: 2025-12-01
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Coral/Peach animated gradient background
// CHANGES v1.1.0: Added particles and enableParallax props for compatibility (not used)

'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface CoralPeachGradientProps {
  intensity?: 'subtle' | 'moderate' | 'dynamic';
  particles?: 'none' | 'subtle' | 'moderate' | 'full';
  enableParallax?: boolean;
  isMobile?: boolean;
}

export function CoralPeachGradient({ intensity = 'moderate', particles, enableParallax, isMobile = false }: CoralPeachGradientProps) {
  
  const getDuration = () => {
    switch (intensity) {
      case 'subtle': return 15;
      case 'dynamic': return 8;
      default: return 10;
    }
  };

  return (
    <motion.div
      className="fixed inset-0 -z-10"
      style={{
        background: 'linear-gradient(-45deg, #ff6f61, #ffd9c0, #fff5f4, #fffcf9)',
        backgroundSize: '400% 400%',
      }}
      animate={{
        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
      }}
      transition={{
        duration: getDuration(),
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
}
