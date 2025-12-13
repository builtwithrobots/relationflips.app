// File: app/(features)/flip-session/components/intake/SessionTypeSelector.tsx
// Created: 2024-12-13
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Session Type Selector (Couples vs Group)
// Purpose: Standalone component for choosing session format

'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Users, Plus, Minus } from 'lucide-react';

interface SessionTypeSelectorProps {
  onSelectType: (participantCount: number) => void;
}

export const SessionTypeSelector: React.FC<SessionTypeSelectorProps> = ({
  onSelectType
}) => {
  const [groupExpanded, setGroupExpanded] = useState(false);
  const [participantCount, setParticipantCount] = useState(3);

  const handleCouplesSelect = () => {
    onSelectType(2);
  };

  const handleGroupSelect = () => {
    setGroupExpanded(true);
  };

  const handleGroupContinue = () => {
    onSelectType(participantCount);
  };

  const incrementCount = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (participantCount < 8) {
      setParticipantCount(participantCount + 1);
    }
  };

  const decrementCount = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (participantCount > 3) {
      setParticipantCount(participantCount - 1);
    }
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
                Couples
              </h3>
              
              <p className="text-gray-600 mb-8 leading-relaxed flex-grow text-lg">
                Perfect for partners exploring their relationship together. Questions designed for two people.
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

          {/* Group Session */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -8 }}
            whileTap={{ scale: 0.98 }}
            onClick={!groupExpanded ? handleGroupSelect : undefined}
            className={`group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border-2 ${
              groupExpanded ? 'border-coral-500' : 'border-transparent hover:border-coral-500'
            } ${!groupExpanded ? 'cursor-pointer' : ''}`}
          >
            <div className="flex flex-col items-center text-center h-full">
              <motion.div 
                className="w-16 h-16 bg-gradient-to-br from-coral-500 to-coral-600 rounded-2xl flex items-center justify-center mb-6 shadow-md"
                whileHover={!groupExpanded ? { rotate: -5, scale: 1.1 } : {}}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Users className="w-9 h-9 text-white" />
              </motion.div>
              
              <h3 className="text-3xl font-black text-gray-900 mb-4">
                Group
              </h3>
              
              <p className="text-gray-600 mb-8 leading-relaxed flex-grow text-lg">
                Great for friend groups, families, or team building. Supports 3-8 participants.
              </p>

              <AnimatePresence mode="wait">
                {!groupExpanded ? (
                  <motion.button 
                    key="select-group"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-full bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-600 hover:to-coral-700 text-white font-semibold py-4 px-6 rounded-xl shadow-md hover:shadow-lg transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    3-8 Participants
                  </motion.button>
                ) : (
                  <motion.div
                    key="group-counter"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="w-full space-y-4"
                  >
                    {/* Counter */}
                    <div className="flex items-center justify-center gap-4">
                      <button
                        onClick={decrementCount}
                        disabled={participantCount <= 3}
                        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                          participantCount <= 3
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            : 'bg-coral-100 text-coral-600 hover:bg-coral-200'
                        }`}
                      >
                        <Minus className="w-5 h-5" />
                      </button>
                      
                      <div className="text-center">
                        <div className="text-5xl font-black text-gray-900">
                          {participantCount}
                        </div>
                        <div className="text-sm text-gray-500 mt-1">
                          participants
                        </div>
                      </div>
                      
                      <button
                        onClick={incrementCount}
                        disabled={participantCount >= 8}
                        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                          participantCount >= 8
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            : 'bg-coral-100 text-coral-600 hover:bg-coral-200'
                        }`}
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Continue Button */}
                    <motion.button
                      onClick={handleGroupContinue}
                      className="w-full bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-600 hover:to-coral-700 text-white font-semibold py-4 px-6 rounded-xl shadow-md hover:shadow-lg transition-all"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Continue
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
