// File: components/navigation/IntakeFooter.tsx
// Created: 2026-01-19
// RelationFlips™ - Elegant frosted glass footer for intake flow

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface IntakeFooterProps {
  onContinue: () => void;
  disabled?: boolean;
  buttonText?: string;
  showBackText?: boolean;
  onBack?: () => void;
  className?: string;
}

export const IntakeFooter: React.FC<IntakeFooterProps> = ({
  onContinue,
  disabled = false,
  buttonText = 'Continue',
  showBackText = false,
  onBack,
  className = ''
}) => {
  return (
    <motion.footer
      className={`fixed bottom-0 left-0 right-0 z-50 ${className}`}
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30, delay: 0.1 }}
    >
      {/* Frosted glass container */}
      <div className="bg-white/80 backdrop-blur-xl border-t border-white/30 shadow-sm shadow-black/5">
        <div className="max-w-4xl mx-auto px-4 py-4 sm:py-5">
          <div className="flex items-center justify-between gap-4">
            {/* Optional back text link */}
            <div className="w-16">
              {showBackText && onBack && (
                <motion.button
                  onClick={onBack}
                  className="text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors"
                  whileHover={{ x: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Back
                </motion.button>
              )}
            </div>

            {/* Continue button */}
            <motion.button
              onClick={onContinue}
              disabled={disabled}
              className={`
                flex-1 max-w-xs flex items-center justify-center gap-2
                px-8 py-4 rounded-2xl font-semibold text-base
                transition-all duration-300
                ${disabled
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-coral-500 to-primary-500 text-white shadow-lg shadow-coral-500/30 hover:shadow-xl hover:shadow-coral-500/40'
                }
              `}
              whileHover={disabled ? {} : { scale: 1.02 }}
              whileTap={disabled ? {} : { scale: 0.98 }}
            >
              <span>{buttonText}</span>
              {!disabled && (
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    repeatDelay: 1
                  }}
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.span>
              )}
            </motion.button>

            {/* Spacer for alignment */}
            <div className="w-16" />
          </div>
        </div>
      </div>

      {/* Subtle gradient glow under the button when enabled */}
      {!disabled && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-16 bg-gradient-to-t from-coral-500/10 to-transparent pointer-events-none blur-xl" />
      )}
    </motion.footer>
  );
};
