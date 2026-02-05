// File: app/(features)/flip-session/components/intake/VibeSelector.tsx
// Created: 2024-12-13
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Vibe Selector (Chill/Bold/Wild)
// CHANGES v2.0.0: Added elegant header with progress dots and back navigation

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Snowflake, Zap, Flame } from 'lucide-react';
import { IntakeHeader } from '@/components/navigation';

type VibeLevel = 'chill' | 'bold' | 'wild';

interface VibeSelectorProps {
  onSelectVibe: (vibe: VibeLevel) => void;
  currentStep?: number;
  totalSteps?: number;
  onBack?: () => void;
}

const vibeConfig = {
  chill: {
    icon: Snowflake,
    label: 'Chill',
    color: '#60a5fa',
    gradient: 'from-blue-400 to-blue-500',
    hoverGradient: 'hover:from-blue-500 hover:to-blue-600',
    features: [
      'Light & comfortable questions',
      'Perfect for warming up',
      'Fun icebreakers',
      'Great for first-time users'
    ]
  },
  bold: {
    icon: Zap,
    label: 'Bold',
    color: '#f59e0b',
    gradient: 'from-amber-500 to-orange-500',
    hoverGradient: 'hover:from-amber-600 hover:to-orange-600',
    features: [
      'Meaningful conversations',
      'Thought-provoking topics',
      'Deeper connection',
      'Moderate vulnerability'
    ]
  },
  wild: {
    icon: Flame,
    label: 'Wild',
    color: '#ef4444',
    gradient: 'from-red-500 to-pink-500',
    hoverGradient: 'hover:from-red-600 hover:to-pink-600',
    features: [
      'Deep & vulnerable sharing',
      'Profound intimacy builders',
      'Challenge comfort zones',
      'Maximum connection'
    ]
  }
};

export const VibeSelector: React.FC<VibeSelectorProps> = ({
  onSelectVibe,
  currentStep = 4,
  totalSteps = 5,
  onBack
}) => {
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
        <div className="w-full max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-4 sm:mb-12"
          >
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-2 sm:mb-4">
              Set the Vibe
            </h1>
            <p className="text-sm sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Choose your depth (change anytime)
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-3 sm:gap-6">
            {(Object.entries(vibeConfig) as [VibeLevel, typeof vibeConfig.chill][]).map(([vibe, config], index) => {
              const VibeIcon = config.icon;

              return (
                <motion.div
                  key={vibe}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onSelectVibe(vibe)}
                  className="group cursor-pointer bg-white/95 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 p-4 sm:p-8 border-2 border-transparent hover:border-gray-200"
                >
                  <div className="flex flex-row sm:flex-col items-center sm:text-center gap-3 sm:gap-0 h-full">
                    <motion.div
                      className="w-10 h-10 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center sm:mb-6 shadow-md flex-shrink-0"
                      style={{ backgroundColor: config.color }}
                      whileHover={{ rotate: 10, scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <VibeIcon className="w-5 h-5 sm:w-9 sm:h-9 text-white" />
                    </motion.div>

                    <div className="flex-1 sm:flex-none">
                      <h3 className="text-xl sm:text-3xl font-black text-gray-900 sm:mb-6">
                        {config.label}
                      </h3>
                      <p className="text-xs text-gray-500 sm:hidden">
                        {config.features[0]}
                      </p>
                    </div>

                    {/* Features - Desktop only */}
                    <ul className="hidden sm:block space-y-3 text-gray-600 mb-8 flex-grow text-left w-full">
                      {config.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <div
                            className="w-2 h-2 rounded-full flex-shrink-0 mt-2"
                            style={{ backgroundColor: config.color }}
                          />
                          <span className="text-base">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Button - Desktop only, mobile uses card tap */}
                    <motion.button
                      className={`hidden sm:block w-full bg-gradient-to-r ${config.gradient} ${config.hoverGradient} text-white font-semibold py-4 px-6 rounded-xl shadow-md hover:shadow-lg transition-all`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Start {config.label}
                    </motion.button>

                    {/* Arrow indicator - Mobile only */}
                    <div className="sm:hidden text-gray-400">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
