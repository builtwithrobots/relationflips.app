// File: app/(features)/flip-session/components/intake/SessionTypeSelector.tsx
// Created: 2024-12-13
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Session Type Selector (1-on-1 vs Group)
// CHANGES v2.0.0: Added elegant header with progress dots and back navigation

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Users } from 'lucide-react';
import { IntakeHeader } from '@/components/navigation';

interface SessionTypeSelectorProps {
  onSelectType: (participantCount: number) => void;
  currentStep?: number;
  totalSteps?: number;
  onBack?: () => void;
}

export const SessionTypeSelector: React.FC<SessionTypeSelectorProps> = ({
  onSelectType,
  currentStep = 2,
  totalSteps = 5,
  onBack
}) => {
  const handleCouplesSelect = () => {
    onSelectType(2);
  };

  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0 relationflips-bg-coral-peach-animated -z-10" />

      {/* Header with progress dots */}
      <IntakeHeader
        currentStep={currentStep}
        totalSteps={totalSteps}
        onBack={onBack}
        showBack={!!onBack}
      />

      <div className="min-h-screen flex items-start sm:items-center justify-center pt-20 pb-6 sm:pt-24 sm:pb-12 px-4">
        <div className="w-full max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-6 sm:mb-12"
          >
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-2 sm:mb-4">
              Who's Joining?
            </h1>
            <p className="text-sm sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Choose your session format
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-4 sm:gap-8 lg:gap-10">
            {/* 1-on-1 Session */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleCouplesSelect}
              className="group cursor-pointer bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 p-5 sm:p-8 border-2 border-transparent hover:border-coral-500"
            >
              <div className="flex flex-col items-center text-center h-full">
                <motion.div
                  className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-coral-500 to-coral-600 rounded-xl sm:rounded-2xl flex items-center justify-center mb-3 sm:mb-6 shadow-md"
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Heart className="w-6 h-6 sm:w-9 sm:h-9 text-white" />
                </motion.div>

                <h3 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2 sm:mb-4">
                  1-on-1
                </h3>

                <p className="text-gray-600 mb-4 sm:mb-8 leading-relaxed flex-grow text-sm sm:text-lg">
                  For two people. First dates, longtime partners, or friends ready to connect.
                </p>

                <motion.button
                  className="w-full bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-600 hover:to-coral-700 text-white font-semibold py-3 sm:py-4 px-6 rounded-xl shadow-md hover:shadow-lg transition-all text-sm sm:text-base"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  2 Participants
                </motion.button>
              </div>
            </motion.div>

            {/* Group Session - Coming Soon */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative bg-white/70 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-lg transition-all duration-300 p-5 sm:p-8 border-2 border-gray-200"
            >
              {/* Coming Soon Badge */}
              <div className="absolute -top-2 -right-2 sm:-top-3 sm:-right-3 bg-gradient-to-r from-coral-500 to-primary-500 text-white text-[10px] sm:text-xs font-bold px-2 sm:px-3 py-1 sm:py-1.5 rounded-full shadow-md">
                Coming Soon
              </div>

              <div className="flex flex-col items-center text-center h-full opacity-60">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-gray-300 to-gray-400 rounded-xl sm:rounded-2xl flex items-center justify-center mb-3 sm:mb-6 shadow-md">
                  <Users className="w-6 h-6 sm:w-9 sm:h-9 text-white" />
                </div>

                <h3 className="text-2xl sm:text-3xl font-black text-gray-500 mb-2 sm:mb-4">
                  Group
                </h3>

                <p className="text-gray-400 mb-4 sm:mb-8 leading-relaxed flex-grow text-sm sm:text-lg">
                  Fun FlipPacks for friend groups, families, and team building. 3-6 participants.
                </p>

                <div className="w-full bg-gray-200 text-gray-400 font-semibold py-3 sm:py-4 px-6 rounded-xl cursor-not-allowed text-sm sm:text-base">
                  3-6 Participants
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
