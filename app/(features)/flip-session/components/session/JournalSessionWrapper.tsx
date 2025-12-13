// File: app/(features)/flip-session/components/session/JournalSessionWrapper.tsx
// Created: 2024-12-13
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - FlipJournal Session Wrapper
// Purpose: Routing confirmation wrapper for FlipJournal sessions

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, CheckCircle2, ArrowLeft } from 'lucide-react';

interface JournalSessionWrapperProps {
  onExit: () => void;
}

export const JournalSessionWrapper: React.FC<JournalSessionWrapperProps> = ({ onExit }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#ffd9c0] via-white to-[#ff6f61] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-3xl shadow-2xl p-12 max-w-2xl w-full"
      >
        {/* Exit Button */}
        <button
          onClick={onExit}
          className="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back to Tier Selection</span>
        </button>

        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <BookOpen className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-black text-gray-900 mb-4">
            FlipJournal™
          </h1>
          
          {/* Success Badge */}
          <div className="inline-flex items-center gap-2 bg-green-50 border-2 border-green-200 rounded-xl px-6 py-3 mb-6">
            <CheckCircle2 className="w-6 h-6 text-green-600" />
            <p className="text-lg font-bold text-green-800">
              Routing Successful!
            </p>
          </div>
          
          <p className="text-sm text-green-700 mb-8">
            FlipSession → Journal Session Wrapper
          </p>
        </div>

        {/* Feature List */}
        <div className="bg-gray-50 rounded-xl p-6 mb-8">
          <h3 className="font-bold text-gray-900 text-lg mb-4">
            Journal Wrapper Will Include:
          </h3>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-purple-500 font-bold mt-1">•</span>
              <span>UniversalFlipCard for card display</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500 font-bold mt-1">•</span>
              <span>Solo reflection prompts (3-5 questions)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500 font-bold mt-1">•</span>
              <span>Voice/Text response options</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500 font-bold mt-1">•</span>
              <span>Personal growth insights</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500 font-bold mt-1">•</span>
              <span>Trend analysis over time</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500 font-bold mt-1">•</span>
              <span>InsightEngine™ self-reflection analysis</span>
            </li>
          </ul>
        </div>

        {/* Footer Note */}
        <p className="text-sm text-gray-500 text-center">
          This wrapper confirms the routing works correctly.
          <br />
          The actual Journal session will be built via artifact prototyping.
        </p>
      </motion.div>
    </div>
  );
};
