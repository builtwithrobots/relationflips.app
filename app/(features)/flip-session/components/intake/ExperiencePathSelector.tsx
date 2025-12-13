// File: app/(features)/flip-session/components/intake/ExperiencePathSelector.tsx
// Created: 2024-12-13
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Experience Path Selector (Quick vs Custom)
// Purpose: Standalone component for choosing session path

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Sliders } from 'lucide-react';

interface ExperiencePathSelectorProps {
  onSelectPath: (path: 'quick' | 'custom') => void;
}

export const ExperiencePathSelector: React.FC<ExperiencePathSelectorProps> = ({
  onSelectPath
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#ffd9c0] via-white to-[#ff6f61] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 mb-6">
            Choose Your Session Style
          </h1>
          <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto">
            Jump right in or customize your experience
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
          {/* Quick Session */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -8 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectPath('quick')}
            className="group cursor-pointer bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border-2 border-transparent hover:border-coral-500"
          >
            <div className="flex flex-col items-center text-center h-full">
              <motion.div 
                className="w-16 h-16 bg-gradient-to-br from-coral-500 to-coral-600 rounded-2xl flex items-center justify-center mb-6 shadow-md"
                whileHover={{ rotate: 5, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Zap className="w-9 h-9 text-white" />
              </motion.div>
              
              <h3 className="text-3xl font-black text-gray-900 mb-4">
                Quick Session
              </h3>
              
              <p className="text-gray-600 mb-8 leading-relaxed flex-grow text-lg">
                Jump right in with all 12 relationship foundations. Perfect for exploring your connection comprehensively.
              </p>
              
              <motion.button 
                className="w-full bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-600 hover:to-coral-700 text-white font-semibold py-4 px-6 rounded-xl shadow-md hover:shadow-lg transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Quick Session
              </motion.button>
            </div>
          </motion.div>

          {/* Custom Session */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -8 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectPath('custom')}
            className="group cursor-pointer bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border-2 border-transparent hover:border-coral-500"
          >
            <div className="flex flex-col items-center text-center h-full">
              <motion.div 
                className="w-16 h-16 bg-gradient-to-br from-coral-500 to-coral-600 rounded-2xl flex items-center justify-center mb-6 shadow-md"
                whileHover={{ rotate: -5, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Sliders className="w-9 h-9 text-white" />
              </motion.div>
              
              <h3 className="text-3xl font-black text-gray-900 mb-4">
                Custom Session
              </h3>
              
              <p className="text-gray-600 mb-8 leading-relaxed flex-grow text-lg">
                Choose specific relationship foundations or browse expert-curated conversation recipes.
              </p>
              
              <motion.button 
                className="w-full bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-600 hover:to-coral-700 text-white font-semibold py-4 px-6 rounded-xl shadow-md hover:shadow-lg transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Customize Session
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
