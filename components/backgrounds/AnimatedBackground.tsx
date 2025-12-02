// File: components/backgrounds/AnimatedBackground.tsx
// Created: 2025-09-30
// Version: 2.1.0
// Last Version: 2.0.0
// RelationFlips™ - Zero-Flash Background System with Progressive Enhancement
// CHANGES v2.1.0: Added 'elite-mesh' variant with interactive hearts and morphing blobs

'use client';

import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CoralPeachGradient } from './variants/CoralPeachGradient';
import { PeachFade } from './variants/PeachFade';
import { TealAccent } from './variants/TealAccent';
import { EliteMesh } from './variants/EliteMesh';

// ================================================================
// TYPES & INTERFACES
// ================================================================

export type BackgroundVariant = 'coral-peach' | 'peach-fade' | 'teal-accent' | 'elite-mesh' | 'none';
export type IntensityLevel = 'subtle' | 'moderate' | 'dynamic';
export type ParticleMode = 'none' | 'subtle' | 'moderate' | 'full';

interface AnimatedBackgroundProps {
  variant?: BackgroundVariant;
  intensity?: IntensityLevel;
  particles?: ParticleMode;
  children: React.ReactNode;
  className?: string;
  enableParallax?: boolean; // Kept for backwards compatibility, not used
}

// ================================================================
// MAIN ANIMATED BACKGROUND COMPONENT
// ================================================================

export function AnimatedBackground({
  variant = 'coral-peach',
  intensity = 'moderate',
  particles = 'subtle',
  children,
  className = '',
  enableParallax = false // Not used - performance optimization
}: AnimatedBackgroundProps) {
  
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  // ================================================================
  // DEVICE DETECTION
  // ================================================================

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  // ================================================================
  // MOBILE PERFORMANCE OPTIMIZATION
  // ================================================================

  const effectiveIntensity: IntensityLevel = isMobile && intensity === 'dynamic' 
    ? 'moderate' 
    : intensity;
    
  const effectiveParticles: ParticleMode = isMobile && particles === 'full'
    ? 'moderate'
    : particles;

  // ================================================================
  // REDUCED MOTION FALLBACK
  // ================================================================

  if (prefersReducedMotion) {
    return (
      <div className={`relative ${className}`}>
        <div className="fixed inset-0 bg-gradient-to-b from-secondary-100 to-gray-100 -z-10" />
        {children}
      </div>
    );
  }

  // ================================================================
  // VARIANT RENDERING - NO LOADING STATE (zero flash)
  // ================================================================

  const renderBackground = () => {
    switch (variant) {
      case 'coral-peach':
        return (
          <CoralPeachGradient 
            intensity={effectiveIntensity}
            particles={effectiveParticles}
            enableParallax={false}
            isMobile={isMobile}
          />
        );
      
      case 'peach-fade':
        return <PeachFade />;
      
      case 'teal-accent':
        return <TealAccent />;
      
      case 'elite-mesh':
        return (
          <EliteMesh 
            intensity={effectiveIntensity}
            isMobile={isMobile}
          />
        );
      
      case 'none':
        return null;
      
      default:
        return (
          <div 
            className="fixed inset-0 -z-10"
            style={{
              background: 'linear-gradient(to bottom, #fff5f4 0%, #f5f5f5 100%)'
            }}
          />
        );
    }
  };

  // ================================================================
  // MAIN RENDER
  // ================================================================

  return (
    <div className={`relative ${className}`}>
      {/* Background Layer - Renders immediately, no loading state */}
      {renderBackground()}
      
      {/* Content Layer */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

// ================================================================
// CONVENIENCE EXPORTS
// ================================================================

export { CoralPeachGradient, PeachFade, TealAccent, EliteMesh };
