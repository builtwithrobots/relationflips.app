// File: components/landing/EarlyAdopterBanner.tsx
// Created: 2026-01-28
// Version: 1.0.0
// RelationFlips™ - Early Adopter Sticky Banner
// Purpose: Dismissible top banner that scrolls to Early Adopter package section

'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';

export interface EarlyAdopterBannerProps {
  className?: string;
}

export function EarlyAdopterBanner({ className = '' }: EarlyAdopterBannerProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  // Check localStorage on mount
  useEffect(() => {
    setIsMounted(true);
    const dismissed = localStorage.getItem('earlyAdopterBannerDismissed');
    if (dismissed === 'true') {
      setIsVisible(false);
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem('earlyAdopterBannerDismissed', 'true');
  };

  const handleScrollToPackage = () => {
    const element = document.getElementById('early-adopter-package');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Don't render until mounted (avoid hydration mismatch)
  if (!isMounted) {
    return null;
  }

  return (
    <>
      {/* Spacer to prevent content overlap - always present even when dismissed */}
      <div className="h-12" aria-hidden="true" />

      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={`fixed top-0 left-0 right-0 z-50 ${className}`}
          >
            <div className="relative bg-gradient-to-r from-purple-600 via-pink-500 to-coral-500 shadow-lg">
            {/* Banner Content */}
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between py-3 gap-4">
                {/* Left: Icon */}
                <div className="flex-shrink-0 hidden sm:flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>

                {/* Center: Message */}
                <button
                  onClick={handleScrollToPackage}
                  className="flex-1 text-center cursor-pointer group"
                >
                  {/* Mobile Copy */}
                  <p className="text-sm sm:hidden font-semibold text-white group-hover:text-white/90 transition-colors">
                    Use Sandbox TODAY • $15.99 →
                  </p>

                  {/* Desktop Copy */}
                  <p className="hidden sm:block text-sm md:text-base font-semibold text-white group-hover:text-white/90 transition-colors">
                    Limited Time Early Adopter Pricing - Use Sandbox TODAY • $15.99 • Community Co-Creation • 30 Days Plus FREE →
                  </p>
                </button>

                {/* Right: Dismiss Button */}
                <button
                  onClick={handleDismiss}
                  className="flex-shrink-0 p-2 rounded-full hover:bg-white/20 transition-colors"
                  aria-label="Dismiss banner"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>

            {/* Animated Border Bottom */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/30"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{ originX: 0 }}
            />
          </div>
        </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
