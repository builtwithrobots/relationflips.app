// File: components/navigation/IntakeHeader.tsx
// Created: 2026-01-19
// RelationFlips™ - Elegant frosted glass header for intake flow

'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, X } from 'lucide-react';
import { ProgressDots } from './ProgressDots';
import { ExitConfirmModal } from './ExitConfirmModal';

interface IntakeHeaderProps {
  currentStep: number;
  totalSteps: number;
  onBack?: () => void;
  showBack?: boolean;
  className?: string;
}

export const IntakeHeader: React.FC<IntakeHeaderProps> = ({
  currentStep,
  totalSteps,
  onBack,
  showBack = true,
  className = ''
}) => {
  const [isExitModalOpen, setIsExitModalOpen] = useState(false);

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 ${className}`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        {/* Frosted glass container */}
        <div className="bg-white/80 backdrop-blur-xl border-b border-white/30 shadow-sm shadow-black/5">
          <div className="max-w-4xl mx-auto px-4 py-3 sm:py-4">
            <div className="flex items-center justify-between">
              {/* Back button */}
              <div className="w-10">
                {showBack && onBack && (
                  <motion.button
                    onClick={onBack}
                    className="p-2 -ml-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100/80 rounded-xl transition-all duration-200"
                    whileHover={{ x: -2 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label="Go back"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </motion.button>
                )}
              </div>

              {/* Progress dots - center */}
              <ProgressDots
                currentStep={currentStep}
                totalSteps={totalSteps}
                size="md"
              />

              {/* Close button */}
              <div className="w-10 flex justify-end">
                <motion.button
                  onClick={() => setIsExitModalOpen(true)}
                  className="p-2 -mr-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100/80 rounded-xl transition-all duration-200"
                  whileHover={{ rotate: 90 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  aria-label="Exit"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Exit confirmation modal */}
      <ExitConfirmModal
        isOpen={isExitModalOpen}
        onClose={() => setIsExitModalOpen(false)}
      />
    </>
  );
};
