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
      // Show button after scrolling down 1/3 of the page
      const scrollThreshold = window.innerHeight / 3;
      setIsVisible(window.scrollY > scrollThreshold);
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
          className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-coral-500 text-white rounded-full shadow-lg hover:bg-coral-600 transition-colors flex items-center justify-center group"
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
            className="w-6 h-6 group-hover:translate-y-[-2px] transition-transform" 
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
