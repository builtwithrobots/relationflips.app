// File: components/backgrounds/variants/EliteMesh.tsx
// Created: 2025-12-01
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Elite mesh gradient background with interactive heart animations
// CHANGES v1.1.0: Fixed TypeScript particle type to include angle property

'use client';

import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { MessageSquareHeart, Heart } from 'lucide-react';

// ================================================================
// TYPES
// ================================================================

interface Ripple {
  id: number;
  x: number;
  y: number;
}

interface EliteMeshProps {
  intensity?: 'subtle' | 'moderate' | 'dynamic';
  isMobile?: boolean;
}

// ================================================================
// ELITE MESH COMPONENT
// ================================================================

export function EliteMesh({ intensity = 'moderate', isMobile = false }: EliteMeshProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  
  // Cursor tracking for desktop glow
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const springX = useSpring(cursorX, { stiffness: 50, damping: 20 });
  const springY = useSpring(cursorY, { stiffness: 50, damping: 20 });

  // ================================================================
  // CURSOR TRACKING (Desktop Only)
  // ================================================================

  useEffect(() => {
    if (isMobile) return;
    
    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isMobile, cursorX, cursorY]);

  // ================================================================
  // RIPPLE CREATION
  // ================================================================

  const createRipple = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0]?.clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0]?.clientY : e.clientY;
    
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    
    const ripple: Ripple = {
      id: Date.now() + Math.random(),
      x,
      y
    };
    
    setRipples(prev => [...prev, ripple]);
    
    setTimeout(() => {
      setRipples(prev => prev.filter(r => r.id !== ripple.id));
    }, 1500);
  };

  // ================================================================
  // INTENSITY ADJUSTMENTS
  // ================================================================

  const getAnimationDuration = () => {
    switch (intensity) {
      case 'subtle': return { blob1: 18, blob2: 21, blob4: 19 };
      case 'dynamic': return { blob1: 12, blob2: 15, blob4: 13 };
      default: return { blob1: 15, blob2: 18, blob4: 16 };
    }
  };

  const durations = getAnimationDuration();
  const blurAmount = isMobile ? 60 : 80;

  // ================================================================
  // RENDER
  // ================================================================

  return (
    <div 
      className="fixed inset-0 -z-10 overflow-hidden"
      onClick={createRipple}
      onTouchStart={createRipple}
    >
      {/* Base Gradient */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, #fff5f4 0%, #f5f5f5 100%)'
        }}
      />

      {/* Blob 1 - Coral */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, #ff6f61 0%, transparent 70%)',
          filter: `blur(${blurAmount}px)`,
          opacity: 0.4,
          left: '10%',
          top: '20%',
          willChange: 'transform',
        }}
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: durations.blob1,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Blob 2 - Peach */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, #ffd9c0 0%, transparent 70%)',
          filter: `blur(${blurAmount - 20}px)`,
          opacity: 0.3,
          right: '15%',
          top: '10%',
          willChange: 'transform',
        }}
        animate={{
          x: [0, -40, 0],
          y: [0, 50, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: durations.blob2,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      />

      {/* Blob 4 - Purple */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: '350px',
          height: '350px',
          background: 'radial-gradient(circle, #e0b0ff 0%, transparent 70%)',
          filter: `blur(${blurAmount - 30}px)`,
          opacity: 0.15,
          right: '20%',
          bottom: '20%',
          willChange: 'transform',
        }}
        animate={{
          x: [0, -20, 0],
          y: [0, 20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: durations.blob4,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 3,
        }}
      />

      {/* Desktop Cursor Glow */}
      {!isMobile && (
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(255, 111, 97, 0.2) 0%, transparent 60%)',
            filter: 'blur(40px)',
            x: springX,
            y: springY,
            translateX: '-50%',
            translateY: '-50%',
            willChange: 'transform',
          }}
        />
      )}

      {/* Touch/Click Ripples */}
      <AnimatePresence>
        {ripples.map(ripple => (
          <motion.div
            key={ripple.id}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: ripple.x,
              top: ripple.y,
              width: '100px',
              height: '100px',
              background: 'radial-gradient(circle, rgba(255, 111, 97, 0.4) 0%, transparent 70%)',
            }}
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 3, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
        ))}
      </AnimatePresence>

      {/* Floating Heart Icons */}
      <FloatingHearts isMobile={isMobile} />
    </div>
  );
}

// ================================================================
// FLOATING HEARTS WITH BURST ANIMATIONS
// ================================================================

interface FloatingHeartsProps {
  isMobile: boolean;
}

function FloatingHearts({ isMobile }: FloatingHeartsProps) {
  const [burstParticles, setBurstParticles] = useState<Array<{ id: number; x: number; y: number; angle: number }>>([]);

  const handleIconClick = (e: React.MouseEvent | React.TouchEvent, iconId: number) => {
    e.stopPropagation();
    
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    // Create 8 heart particles
    const particles = Array.from({ length: 8 }, (_, i) => ({
      id: Date.now() + i,
      x,
      y,
      angle: (Math.PI * 2 * i) / 8,
    }));
    
    setBurstParticles(prev => [...prev, ...particles]);
    
    setTimeout(() => {
      setBurstParticles(prev => prev.filter(p => !particles.find(np => np.id === p.id)));
    }, 1000);
  };

  const iconPositions = [
    { top: '15%', left: '20%', delay: 0 },
    { top: '25%', right: '15%', delay: 1 },
    { bottom: '20%', left: '15%', delay: 2 },
    { bottom: '25%', right: '25%', delay: 3 },
  ];

  return (
    <>
      {iconPositions.map((pos, index) => (
        <motion.button
          key={index}
          className="absolute w-20 h-20 bg-coral-500/10 backdrop-blur-sm border-2 border-coral-500/30 rounded-full flex items-center justify-center cursor-pointer hover:bg-coral-500/20 hover:border-coral-500/50 hover:scale-110 transition-all z-10"
          style={pos}
          animate={{
            x: [0, 20, 0],
            y: [0, -15, 0],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 6 + index,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: pos.delay,
          }}
          whileTap={{ scale: 0.9, rotate: 180 }}
          onClick={(e) => handleIconClick(e, index)}
          onTouchStart={(e) => handleIconClick(e, index)}
          aria-label="Interactive heart"
        >
          <MessageSquareHeart className="w-8 h-8 text-coral-500" />
        </motion.button>
      ))}

      {/* Heart Burst Particles */}
      <AnimatePresence>
        {burstParticles.map(particle => {
          const radius = 150;
          const tx = Math.cos(particle.angle) * radius;
          const ty = Math.sin(particle.angle) * radius;
          
          return (
            <motion.div
              key={particle.id}
              className="absolute pointer-events-none"
              style={{
                left: particle.x,
                top: particle.y,
              }}
              initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
              animate={{ scale: 1, x: tx, y: ty, opacity: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
            >
              <Heart className="w-5 h-5 text-coral-500 fill-coral-500" />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </>
  );
}
