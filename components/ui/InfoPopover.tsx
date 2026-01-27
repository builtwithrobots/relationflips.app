// File: components/ui/InfoPopover.tsx
// Created: 2026-01-27
// Version: 1.0.0
// Last Version: N/A (Initial Release)
// RelationFlips™ - Info Popover Component
// Lightweight, accessible tooltip for feature descriptions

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
  const [position, setPosition] = useState<'top' | 'bottom'>('bottom');
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  // Calculate position to avoid viewport edges
  useEffect(() => {
    if (!isOpen || !triggerRef.current) return;

    const rect = triggerRef.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;

    // Position above if not enough space below
    setPosition(spaceBelow < 150 && spaceAbove > spaceBelow ? 'top' : 'bottom');
  }, [isOpen]);

  // Close on outside click
  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  return (
    <div className={`relative inline-block ${className}`}>
      <button
        ref={triggerRef}
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-gray-100 hover:bg-coral-100 text-gray-500 hover:text-coral-600 transition-colors ml-2"
        aria-label="More information"
        aria-expanded={isOpen}
      >
        <Info className="w-3.5 h-3.5" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={popoverRef}
            initial={{ opacity: 0, scale: 0.95, y: position === 'bottom' ? -10 : 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: position === 'bottom' ? -10 : 10 }}
            transition={{ duration: 0.15 }}
            className={`absolute z-50 w-72 bg-white rounded-lg shadow-2xl border border-gray-200 p-4 ${
              position === 'bottom' ? 'top-full mt-2' : 'bottom-full mb-2'
            } left-1/2 -translate-x-1/2`}
            role="dialog"
            aria-modal="false"
          >
            {/* Close button for mobile */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors lg:hidden"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            <p className="text-sm text-gray-700 leading-relaxed pr-6 lg:pr-0">
              {content}
            </p>

            {/* Arrow */}
            <div
              className={`absolute left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-gray-200 rotate-45 ${
                position === 'bottom'
                  ? '-top-1.5 border-t border-l'
                  : '-bottom-1.5 border-b border-r'
              }`}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
