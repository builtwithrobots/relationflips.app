// File: components/ScrollToTop.tsx
// Created: 2025-12-01
// Version: 1.0.0
// Last Version: N/A (New File)
// RelationFlips™ - Scroll-to-top floating action button with smooth animations

'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp } from 'lucide-react';

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling down 25% (1/4) of total page height
      const scrolled = window.scrollY;
      const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercentage = (scrolled / pageHeight) * 100;

      setIsVisible(scrollPercentage > 25);
    };

    // Add scroll listener
    window.addEventListener('scroll', handleScroll);

    // Check initial position
    handleScroll();

    // Cleanup
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          onClick={scrollToTop}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-12 h-12 sm:w-14 sm:h-14 bg-coral-500 text-white rounded-full shadow-lg hover:bg-coral-600 hover:shadow-xl transition-all flex items-center justify-center group"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{
            type: 'spring',
            stiffness: 260,
            damping: 20
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Scroll to top"
        >
          <ChevronUp
            className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-y-[-2px] transition-transform"
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
