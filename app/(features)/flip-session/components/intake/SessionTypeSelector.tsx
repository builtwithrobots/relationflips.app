// File: app/(features)/flip-session/components/intake/SessionTypeSelector.tsx
// Created: 2024-12-13
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Session Type Selector (Couples vs Group)
// Purpose: Standalone component for choosing session format

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Users } from 'lucide-react';

interface SessionTypeSelectorProps {
  onSelectType: (participantCount: number) => void;
}

export const SessionTypeSelector: React.FC<SessionTypeSelectorProps> = ({
  onSelectType
}) => {
  const handleCouplesSelect = () => {
    onSelectType(2);
  };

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
            Who's Joining?
          </h1>
          <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto">
            Choose your session format for personalized questions
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
          {/* Couples Session */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -8 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleCouplesSelect}
            className="group cursor-pointer bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border-2 border-transparent hover:border-coral-500"
          >
            <div className="flex flex-col items-center text-center h-full">
              <motion.div 
                className="w-16 h-16 bg-gradient-to-br from-coral-500 to-coral-600 rounded-2xl flex items-center justify-center mb-6 shadow-md"
                whileHover={{ rotate: 5, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Heart className="w-9 h-9 text-white" />
              </motion.div>
              
              <h3 className="text-3xl font-black text-gray-900 mb-4">
                1-on-1
              </h3>

              <p className="text-gray-600 mb-8 leading-relaxed flex-grow text-lg">
                For two people. First dates, longtime partners, or friends ready to connect.
              </p>
              
              <motion.button 
                className="w-full bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-600 hover:to-coral-700 text-white font-semibold py-4 px-6 rounded-xl shadow-md hover:shadow-lg transition-all"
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
            className="relative bg-white/70 rounded-3xl shadow-lg transition-all duration-300 p-8 border-2 border-gray-200"
          >
            {/* Coming Soon Badge */}
            <div className="absolute -top-3 -right-3 bg-gradient-to-r from-coral-500 to-primary-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
              Coming Soon
            </div>

            <div className="flex flex-col items-center text-center h-full opacity-60">
              <div className="w-16 h-16 bg-gradient-to-br from-gray-300 to-gray-400 rounded-2xl flex items-center justify-center mb-6 shadow-md">
                <Users className="w-9 h-9 text-white" />
              </div>

              <h3 className="text-3xl font-black text-gray-500 mb-4">
                Group
              </h3>

              <p className="text-gray-400 mb-8 leading-relaxed flex-grow text-lg">
                Fun FlipPacks for friend groups, families, and team building. 3-6 participants.
              </p>

              <div className="w-full bg-gray-200 text-gray-400 font-semibold py-4 px-6 rounded-xl cursor-not-allowed">
                3-6 Participants
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
