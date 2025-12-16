// File: app/blocked/page.tsx
// Created: 2024-12-15
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Under Construction Page (IP Blocked)
// CHANGES v1.1.0: Removed product clues, added animations, using Lucide icons

'use client';

import { MessageSquareHeart, Lock } from '@/lib/icons';
import { motion } from 'framer-motion';

export default function BlockedPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-coral/5 via-peach/5 to-teal/5 flex items-center justify-center px-4 overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-0 left-0 w-96 h-96 bg-coral/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-0 right-0 w-96 h-96 bg-teal/20 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-md w-full text-center relative z-10">
        {/* Logo with fade in */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-8"
        >
          <div className="flex items-center gap-2">
            <MessageSquareHeart className="w-12 h-12 text-coral" />
            <span className="text-3xl font-bold text-gray-900">
              RelationFlips
            </span>
          </div>
        </motion.div>

        {/* Main Card with scale animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100 backdrop-blur-sm"
        >
          {/* Animated Lock Icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              duration: 0.5, 
              delay: 0.4,
              type: "spring",
              stiffness: 200
            }}
            className="relative mx-auto mb-6 inline-block"
          >
            {/* Pulsing ring */}
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 w-20 h-20 bg-gradient-to-br from-coral to-peach rounded-full -m-3"
            />
            
            {/* Lock container */}
            <div className="relative w-20 h-20 bg-gradient-to-br from-coral to-peach rounded-full flex items-center justify-center shadow-lg">
              <Lock className="w-10 h-10 text-white" />
            </div>
          </motion.div>

          {/* Heading with stagger */}
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-2xl font-bold text-gray-900 mb-3"
          >
            Under Construction
          </motion.h1>
          
          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="text-gray-600 mb-6"
          >
            We're building something special. Check back soon.
          </motion.p>

          {/* Animated gradient bar */}
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "100%" }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="relative h-1 bg-gray-100 rounded-full overflow-hidden mb-6"
          >
            <motion.div
              animate={{
                x: ['-100%', '100%'],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-coral to-transparent"
            />
          </motion.div>

          {/* Coming Soon with pulse */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            className="text-xs text-gray-500"
          >
            <motion.span
              animate={{
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="inline-block"
            >
              ●
            </motion.span>
            {' '}Launching Soon
          </motion.p>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.4 }}
          className="mt-8 text-sm text-gray-500"
        >
          © 2024 RelationFlips. All rights reserved.
        </motion.p>
      </div>
    </div>
  );
}
