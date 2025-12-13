// File: app/(features)/flip-session/components/intake/VibeSelector.tsx
// Created: 2024-12-13
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Vibe Selector (Chill/Bold/Wild)
// Purpose: Standalone component for selecting conversation depth

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Snowflake, Zap, Flame } from 'lucide-react';

type VibeLevel = 'chill' | 'bold' | 'wild';

interface VibeSelectorProps {
  onSelectVibe: (vibe: VibeLevel) => void;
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
  onSelectVibe
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#ffd9c0] via-white to-[#ff6f61] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 mb-6">
            Set the Vibe
          </h1>
          <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto">
            Choose how deep you want to go (you can change this anytime)
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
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
                className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border-2 border-transparent hover:border-gray-200"
              >
                <div className="flex flex-col items-center text-center h-full">
                  <motion.div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-md"
                    style={{ backgroundColor: config.color }}
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <VibeIcon className="w-9 h-9 text-white" />
                  </motion.div>
                  
                  <h3 className="text-3xl font-black text-gray-900 mb-6">
                    {config.label}
                  </h3>
                  
                  <ul className="space-y-3 text-gray-600 mb-8 flex-grow text-left w-full">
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
                  
                  <motion.button
                    onClick={() => onSelectVibe(vibe)}
                    className={`w-full bg-gradient-to-r ${config.gradient} ${config.hoverGradient} text-white font-semibold py-4 px-6 rounded-xl shadow-md hover:shadow-lg transition-all`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Start {config.label}
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
