// File: components/launch-updates/SuccessHeader.tsx
// Created: 2026-01-30
// Version: 1.0.0
// RelationFlips™ - Launch Updates Success Header
// Purpose: Welcome message for waitlist members

'use client';

import { motion } from 'framer-motion';
import { Rocket } from 'lucide-react';

export function SuccessHeader() {
  return (
    <>
      {/* Success Icon */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="flex justify-center mb-8"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-coral-500 rounded-full blur-2xl opacity-20 animate-pulse" />
          <div className="relative flex items-center justify-center w-24 h-24 bg-gradient-to-br from-coral-500 to-coral-600 rounded-full shadow-2xl">
            <Rocket className="w-14 h-14 text-white" />
          </div>
        </div>
      </motion.div>

      {/* Main Message */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          You're In! 🎉
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed mb-2">
          Welcome to the RelationFlips founding community
        </p>
        <p className="text-lg text-gray-500">
          We're building something special, and you'll be the first to experience it.
        </p>
      </motion.div>
    </>
  );
}
