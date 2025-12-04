// File: components/backgrounds/variants/EliteMesh.tsx
// Created: 2025-12-01
// Version: 1.6.0
// Last Version: 1.5.0
// RelationFlips™ - Elite mesh gradient background with autonomous drift + magnetic cursor influence
// CHANGES v1.6.0: Added autonomous drift animation with magnetic cursor influence (70% autonomous + 30% cursor pull)

'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence, useAnimationFrame } from 'framer-motion';
import { MessageSquareHeart, Heart, MessageSquare } from 'lucide-react';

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
  
  // Cursor tracking for desktop
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  
  // Autonomous drift position
  const autonomousX = useMotionValue(0);
  const autonomousY = useMotionValue(0);
  
  // Blended position (autonomous + cursor influence)
  const blendedX = useMotionValue(0);
  const blendedY = useMotionValue(0);
  
  // Smooth spring for final position
  const springX = useSpring(blendedX, { stiffness: 30, damping: 25 });
  const springY = useSpring(blendedY, { stiffness: 30, damping: 25 });
  
  const timeRef = useRef(0);
  const centerXRef = useRef(0);
  const centerYRef = useRef(0);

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
  // SCREEN CENTER CALCULATION
  // ================================================================

  useEffect(() => {
    const updateCenter = () => {
      centerXRef.current = window.innerWidth / 2;
      centerYRef.current = window.innerHeight / 2;
    };
    
    updateCenter();
    window.addEventListener('resize', updateCenter);
    
    return () => window.removeEventListener('resize', updateCenter);
  }, []);

  // ================================================================
  // AUTONOMOUS DRIFT ANIMATION + MAGNETIC CURSOR INFLUENCE
  // ================================================================

  useAnimationFrame((time) => {
    if (isMobile) {
      // Mobile: Pure autonomous drift
      timeRef.current = time / 1000; // Convert to seconds
      
      // Smooth figure-8 pattern
      const driftX = centerXRef.current + Math.sin(timeRef.current * 0.3) * 200;
      const driftY = centerYRef.current + Math.sin(timeRef.current * 0.2) * 150;
      
      springX.set(driftX);
      springY.set(driftY);
    } else {
      // Desktop: Autonomous + cursor influence blend
      timeRef.current = time / 1000;
      
      // Autonomous drift pattern (figure-8 motion)
      const autonomousDriftX = centerXRef.current + Math.sin(timeRef.current * 0.3) * 250;
      const autonomousDriftY = centerYRef.current + Math.sin(timeRef.current * 0.2) * 180;
      
      autonomousX.set(autonomousDriftX);
      autonomousY.set(autonomousDriftY);
      
      // Get current cursor position
      const currentCursorX = cursorX.get();
      const currentCursorY = cursorY.get();
      
      // Blend: 70% autonomous + 30% cursor influence
      const AUTONOMOUS_WEIGHT = 0.7;
      const CURSOR_WEIGHT = 0.3;
      
      const finalX = autonomousDriftX * AUTONOMOUS_WEIGHT + currentCursorX * CURSOR_WEIGHT;
      const finalY = autonomousDriftY * AUTONOMOUS_WEIGHT + currentCursorY * CURSOR_WEIGHT;
      
      blendedX.set(finalX);
      blendedY.set(finalY);
    }
  });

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

      {/* Autonomous Cursor Glow with Magnetic Influence */}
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
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  // Track cursor position
  useEffect(() => {
    if (isMobile) return;
    
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isMobile]);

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

  const iconData = [
    { top: '10%', left: '8%', delay: 0.3, icon: 'heart' },
    { top: '15%', right: '10%', delay: 0.7, icon: 'message' },
    { bottom: '15%', left: '12%', delay: 1.1, icon: 'heart' },
    { bottom: '20%', right: '8%', delay: 0.5, icon: 'message' },
    { top: '45%', left: '5%', delay: 0.9, icon: 'message' },
    { top: '55%', right: '6%', delay: 1.3, icon: 'heart' },
  ];

  // Generate random animation values once per icon
  const iconAnimations = iconData.map(() => ({
    x: [0, Math.random() * 40 - 20, Math.random() * 30 - 15, 0],
    y: [0, Math.random() * -30 - 10, Math.random() * 20 - 10, 0],
    rotate: [0, Math.random() * 15 - 7.5, Math.random() * -10 + 5, 0],
  }));

  return (
    <>
      {iconData.map((icon, index) => {
        const IconComponent = icon.icon === 'heart' ? MessageSquareHeart : MessageSquare;
        const animation = iconAnimations[index];
        
        return (
          <motion.button
            key={index}
            className="absolute cursor-pointer z-10"
            style={icon}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
              opacity: 1,
              scale: 1,
              x: animation.x,
              y: animation.y,
              rotate: animation.rotate,
            }}
            transition={{
              opacity: { duration: 1.5, delay: icon.delay, ease: 'easeOut' },
              scale: { duration: 1.5, delay: icon.delay, ease: 'easeOut' },
              x: { duration: 8 + index * 2, repeat: Infinity, ease: 'easeInOut' },
              y: { duration: 7 + index * 1.5, repeat: Infinity, ease: 'easeInOut' },
              rotate: { duration: 6 + index, repeat: Infinity, ease: 'easeInOut' },
            }}
            whileHover={
              isMobile ? {} : {
                scale: 1.2,
                transition: { duration: 0.2 }
              }
            }
            whileTap={{ scale: 0.9, rotate: icon.icon === 'heart' ? 180 : 0 }}
            onClick={(e) => icon.icon === 'heart' ? handleIconClick(e, index) : null}
            onTouchStart={(e) => icon.icon === 'heart' ? handleIconClick(e, index) : null}
            aria-label={icon.icon === 'heart' ? "Interactive heart" : "Message"}
          >
            <IconComponent className="w-10 h-10 text-coral-500 drop-shadow-lg" strokeWidth={1.5} />
          </motion.button>
        );
      })}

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
