// File: components/ui/SectionSeparator.tsx
// Created: 2024-12-16
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Professional Section Separators
// Multiple subtle, stylish separator options for visual depth and separation
// CHANGES: Added decorative-handshake and decorative-message variants with Lucide icons

'use client';

import { Heart, HeartHandshake, MessageSquareHeart } from '@/lib/icons';

type SeparatorVariant = 
  | 'gradient-fade'         // Subtle gradient fade
  | 'wave'                  // Smooth wave pattern
  | 'decorative-line'       // Line with heart icon
  | 'decorative-handshake'  // Line with handshake icon
  | 'decorative-message'    // Line with message icon
  | 'glow'                  // Radial gradient glow
  | 'dots'                  // Subtle dot pattern
  | 'mesh-fade';            // Mesh pattern transition

interface SectionSeparatorProps {
  variant?: SeparatorVariant;
  className?: string;
}

export function SectionSeparator({ 
  variant = 'gradient-fade',
  className = '' 
}: SectionSeparatorProps) {
  
  // ============================================================
  // VARIANT 1: GRADIENT FADE
  // ============================================================
  if (variant === 'gradient-fade') {
    return (
      <div className={`w-full h-px ${className}`}>
        <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
      </div>
    );
  }

  // ============================================================
  // VARIANT 2: SMOOTH WAVE
  // ============================================================
  if (variant === 'wave') {
    return (
      <div className={`relative w-full overflow-hidden ${className}`}>
        <svg
          className="w-full h-8 sm:h-12"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,0 C300,80 600,80 900,40 C1050,20 1150,0 1200,0 L1200,120 L0,120 Z"
            fill="url(#waveGradient)"
            opacity="0.1"
          />
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ff6f61" />
              <stop offset="50%" stopColor="#ffd9c0" />
              <stop offset="100%" stopColor="#ff6f61" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  }

  // ============================================================
  // VARIANT 3: DECORATIVE LINE WITH HEART ICON
  // ============================================================
  if (variant === 'decorative-line') {
    return (
      <div className={`relative flex items-center justify-center w-full py-8 ${className}`}>
        {/* Left line */}
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-gray-300" />
        
        {/* Center icon */}
        <div className="px-4">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-coral/20 to-peach/20 flex items-center justify-center">
            <Heart className="w-4 h-4 text-coral" />
          </div>
        </div>
        
        {/* Right line */}
        <div className="flex-1 h-px bg-gradient-to-l from-transparent via-gray-300 to-gray-300" />
      </div>
    );
  }

  // ============================================================
  // VARIANT 4: DECORATIVE LINE WITH HANDSHAKE ICON
  // ============================================================
  if (variant === 'decorative-handshake') {
    return (
      <div className={`relative flex items-center justify-center w-full py-8 ${className}`}>
        {/* Left line */}
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-gray-300" />
        
        {/* Center icon */}
        <div className="px-4">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-coral/20 to-peach/20 flex items-center justify-center">
            <HeartHandshake className="w-4 h-4 text-coral" />
          </div>
        </div>
        
        {/* Right line */}
        <div className="flex-1 h-px bg-gradient-to-l from-transparent via-gray-300 to-gray-300" />
      </div>
    );
  }

  // ============================================================
  // VARIANT 5: DECORATIVE LINE WITH MESSAGE ICON
  // ============================================================
  if (variant === 'decorative-message') {
    return (
      <div className={`relative flex items-center justify-center w-full py-8 ${className}`}>
        {/* Left line */}
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-gray-300" />
        
        {/* Center icon */}
        <div className="px-4">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-coral/20 to-peach/20 flex items-center justify-center">
            <MessageSquareHeart className="w-4 h-4 text-coral" />
          </div>
        </div>
        
        {/* Right line */}
        <div className="flex-1 h-px bg-gradient-to-l from-transparent via-gray-300 to-gray-300" />
      </div>
    );
  }

  // ============================================================
  // VARIANT 6: RADIAL GLOW
  // ============================================================
  if (variant === 'glow') {
    return (
      <div className={`relative w-full h-24 sm:h-32 overflow-hidden ${className}`}>
        <div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(255, 111, 97, 0.05) 0%, transparent 70%)'
          }}
        />
      </div>
    );
  }

  // ============================================================
  // VARIANT 7: DOT PATTERN
  // ============================================================
  if (variant === 'dots') {
    return (
      <div className={`relative w-full h-16 overflow-hidden ${className}`}>
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle, #ff6f61 1px, transparent 1px)`,
            backgroundSize: '20px 20px',
            backgroundPosition: 'center center'
          }}
        />
        {/* Fade edges */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-white" />
      </div>
    );
  }

  // ============================================================
  // VARIANT 8: MESH FADE
  // ============================================================
  if (variant === 'mesh-fade') {
    return (
      <div className={`relative w-full h-32 overflow-hidden ${className}`}>
        {/* Top fade */}
        <div className="absolute top-0 w-full h-1/2 bg-gradient-to-b from-white to-transparent" />
        
        {/* Mesh pattern */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255, 111, 97, 0.1) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255, 111, 97, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        />
        
        {/* Bottom fade */}
        <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-white to-transparent" />
      </div>
    );
  }

  // Default fallback
  return null;
}

// ============================================================
// CONVENIENCE COMPONENTS
// ============================================================

export function GradientSeparator({ className }: { className?: string }) {
  return <SectionSeparator variant="gradient-fade" className={className} />;
}

export function WaveSeparator({ className }: { className?: string }) {
  return <SectionSeparator variant="wave" className={className} />;
}

export function DecorativeSeparator({ className }: { className?: string }) {
  return <SectionSeparator variant="decorative-line" className={className} />;
}

export function HandshakeSeparator({ className }: { className?: string }) {
  return <SectionSeparator variant="decorative-handshake" className={className} />;
}

export function MessageSeparator({ className }: { className?: string }) {
  return <SectionSeparator variant="decorative-message" className={className} />;
}

export function GlowSeparator({ className }: { className?: string }) {
  return <SectionSeparator variant="glow" className={className} />;
}

export function DotSeparator({ className }: { className?: string }) {
  return <SectionSeparator variant="dots" className={className} />;
}

export function MeshSeparator({ className }: { className?: string }) {
  return <SectionSeparator variant="mesh-fade" className={className} />;
}
