// File: components/ui/InfoPopover.tsx
// Created: 2026-01-27
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Info Popover Component
// CHANGE: Bottom sheet on mobile, right-side popover on desktop

'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, X } from 'lucide-react';

export interface InfoPopoverProps {
  content: string;
  className?: string;
}

export function InfoPopover({ content, className = '' }: InfoPopoverProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  // Detect mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Close on outside click (desktop only)
  useEffect(() => {
    if (!isOpen || isMobile) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, isMobile]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  // Prevent body scroll when mobile sheet is open
  useEffect(() => {
    if (isOpen && isMobile) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, isMobile]);

  return (
    <>
      <button
        ref={triggerRef}
        onClick={() => setIsOpen(!isOpen)}
        className={`inline-flex items-center justify-center w-5 h-5 rounded-full bg-gray-100 hover:bg-coral-100 text-gray-500 hover:text-coral-600 transition-colors ml-2 ${className}`}
        aria-label="More information"
        aria-expanded={isOpen}
      >
        <Info className="w-3.5 h-3.5" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {isMobile ? (
              /* Mobile: Bottom Sheet */
              <>
                {/* Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="fixed inset-0 bg-black/50 z-[100]"
                  onClick={() => setIsOpen(false)}
                />

                {/* Bottom Sheet */}
                <motion.div
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '100%' }}
                  transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                  className="fixed bottom-0 left-0 right-0 z-[101] bg-white rounded-t-2xl shadow-2xl"
                  role="dialog"
                  aria-modal="true"
                >
                  {/* Handle bar */}
                  <div className="flex justify-center pt-3 pb-2">
                    <div className="w-12 h-1 bg-gray-300 rounded-full" />
                  </div>

                  {/* Content */}
                  <div className="px-6 pb-8 pt-2">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">Feature Details</h3>
                      <button
                        onClick={() => setIsOpen(false)}
                        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"
                        aria-label="Close"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      {content}
                    </p>
                  </div>
                </motion.div>
              </>
            ) : (
              /* Desktop/Tablet: Right-side Popover */
              <motion.div
                ref={popoverRef}
                initial={{ opacity: 0, scale: 0.95, x: -10 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95, x: -10 }}
                transition={{ duration: 0.15 }}
                className="absolute z-50 w-80 bg-white rounded-lg shadow-2xl border border-gray-200 p-4 left-full ml-3 top-1/2 -translate-y-1/2"
                role="dialog"
                aria-modal="false"
              >
                <p className="text-sm text-gray-700 leading-relaxed">
                  {content}
                </p>

                {/* Arrow */}
                <div className="absolute right-full top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-gray-200 rotate-45 border-l border-b mr-1.5" />
              </motion.div>
            )}
          </>
        )}
      </AnimatePresence>
    </>
  );
}
