// File: components/landing/EarlyAdopterBanner.tsx
// Created: 2026-01-28
// Version: 2.4.0
// Last Version: 2.3.0
// RelationFlips™ - Early Adopter Banner
// CHANGES v2.4.0: Fixed overflow-y-hidden/overflow-x-visible CSS contradiction that broke sticky header
// Purpose: Dismissible top banner with auto-scrolling text that pauses on user touch

'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export interface EarlyAdopterBannerProps {
  className?: string;
}

export function EarlyAdopterBanner({ className = '' }: EarlyAdopterBannerProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const autoScrollIntervalRef = useRef<number | null>(null);

  // Check localStorage on mount
  useEffect(() => {
    setIsMounted(true);
    const dismissed = localStorage.getItem('earlyAdopterBannerDismissed');
    if (dismissed === 'true') {
      setIsVisible(false);
    }
  }, []);

  // Auto-scroll functionality
  useEffect(() => {
    // Wait for component to be mounted, visible, and ref to be attached
    if (!isMounted || !isVisible || !isAutoScrolling || !scrollContainerRef.current) return;

    // Small delay to ensure DOM is fully rendered
    const startDelay = setTimeout(() => {
      const container = scrollContainerRef.current;
      if (!container) return;

      const scrollSpeed = 0.5; // pixels per frame (slow scroll)

      const scroll = () => {
        if (container && isAutoScrolling) {
          container.scrollLeft += scrollSpeed;

          // Reset to start when reaching the end
          if (container.scrollLeft >= container.scrollWidth - container.clientWidth) {
            container.scrollLeft = 0;
          }
        }
      };

      autoScrollIntervalRef.current = window.setInterval(scroll, 30);
    }, 100);

    return () => {
      clearTimeout(startDelay);
      if (autoScrollIntervalRef.current) {
        clearInterval(autoScrollIntervalRef.current);
      }
    };
  }, [isAutoScrolling, isMounted, isVisible]);

  // Detect user interaction and stop auto-scroll
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleUserScroll = () => {
      setIsAutoScrolling(false);
    };

    const handleTouchStart = () => {
      setIsAutoScrolling(false);
    };

    container.addEventListener('scroll', handleUserScroll, { passive: true });
    container.addEventListener('touchstart', handleTouchStart, { passive: true });

    return () => {
      container.removeEventListener('scroll', handleUserScroll);
      container.removeEventListener('touchstart', handleTouchStart);
    };
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem('earlyAdopterBannerDismissed', 'true');
  };

  const handleScrollToTestDrive = () => {
    const element = document.getElementById('test-drive');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Don't render until mounted (avoid hydration mismatch)
  if (!isMounted) {
    return null;
  }

  return (
    <AnimatePresence mode="wait">
      {isVisible && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className={`relative overflow-y-clip ${className}`}
        >
          <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-coral-500 shadow-lg">
            {/* Mobile Layout - Horizontal Scroll */}
            <div className="sm:hidden flex items-center py-2 px-2 gap-2">
              {/* Scrollable Message Container */}
              <div
                ref={scrollContainerRef}
                className="flex-1 w-0 overflow-x-auto scrollbar-hide touch-pan-x"
              >
                <div className="inline-block min-w-max">
                  <p className="text-sm font-semibold text-white whitespace-nowrap">
                    Limited Time Early Adopter Pricing • Free To Follow Updates • Early Adopters → Use Sandbox Today!
                  </p>
                </div>
              </div>

              {/* Fixed Buttons */}
              <div className="flex items-center gap-1 flex-shrink-0">
                <button
                  onClick={handleScrollToTestDrive}
                  className="px-3 py-1 text-sm font-bold text-purple-600 bg-white rounded-full hover:bg-white/90 transition-colors shadow-md hover:shadow-lg whitespace-nowrap"
                >
                  Get Started
                </button>
                <button
                  onClick={handleDismiss}
                  className="p-2 rounded-full hover:bg-white/20 transition-colors"
                  aria-label="Dismiss banner"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>

            {/* Desktop Layout - Centered */}
            <div className="hidden sm:block">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-center py-2 gap-2 sm:gap-4">
                  {/* Center: Message with inline Get Started button */}
                  <div className="flex items-center justify-center gap-2">
                    <p className="text-sm md:text-base font-semibold text-white text-center">
                      Limited Time Early Adopter Pricing • Free To Follow Updates • Early Adopters → Use Sandbox Today!
                    </p>

                    {/* Get Started Button */}
                    <button
                      onClick={handleScrollToTestDrive}
                      className="px-4 py-1.5 text-sm font-bold text-purple-600 bg-white rounded-full hover:bg-white/90 transition-colors shadow-md hover:shadow-lg"
                    >
                      Get Started
                    </button>
                  </div>

                  {/* Right: Dismiss Button */}
                  <button
                    onClick={handleDismiss}
                    className="flex-shrink-0 p-2 rounded-full hover:bg-white/20 transition-colors ml-2"
                    aria-label="Dismiss banner"
                  >
                    <X className="w-4 h-4 text-white" />
                  </button>
                </div>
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
  );
}
