// File: app/blocked/page.tsx
// Created: 2024-12-15
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - Under Construction Page (IP Blocked)
// CHANGES v1.2.0: Fixed icon rendering, enhanced animations, removed footer

'use client';

import { MessageSquareHeart, Lock } from '@/lib/icons';
import { motion } from 'framer-motion';

export default function BlockedPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-coral/10 via-peach/10 to-teal/10 flex items-center justify-center px-4 overflow-hidden relative">
      {/* Animated background blobs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-coral/30 to-peach/30 rounded-full blur-3xl opacity-50"
      />
      
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          x: [0, -50, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-teal/30 to-coral/30 rounded-full blur-3xl opacity-50"
      />

      <div className="max-w-md w-full text-center relative z-10">
        {/* Logo with fade in */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex justify-center mb-12"
        >
          <div className="flex items-center gap-3">
            <MessageSquareHeart className="w-14 h-14 text-coral drop-shadow-lg" />
            <span className="text-4xl font-bold bg-gradient-to-r from-coral to-teal bg-clip-text text-transparent">
              RelationFlips
            </span>
          </div>
        </motion.div>

        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-10 border border-white/50"
        >
          {/* Animated Lock Icon with Pulsing Ring */}
          <div className="relative mx-auto mb-8 inline-block">
            {/* Multiple pulsing rings for more effect */}
            <motion.div
              animate={{
                scale: [1, 1.5],
                opacity: [0.6, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeOut"
              }}
              className="absolute inset-0 w-24 h-24 bg-gradient-to-br from-coral via-peach to-teal rounded-full -m-2"
            />
            
            <motion.div
              animate={{
                scale: [1, 1.5],
                opacity: [0.4, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeOut",
                delay: 0.5
              }}
              className="absolute inset-0 w-24 h-24 bg-gradient-to-br from-teal via-peach to-coral rounded-full -m-2"
            />
            
            {/* Lock container with rotation */}
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: -180 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: 0.5,
                type: "spring",
                stiffness: 200
              }}
              className="relative w-24 h-24 bg-gradient-to-br from-coral via-peach to-teal rounded-full flex items-center justify-center shadow-2xl"
            >
              <Lock className="w-12 h-12 text-white drop-shadow-md" />
            </motion.div>
          </div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-4"
          >
            Under Construction
          </motion.h1>
          
          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="text-gray-600 text-lg mb-8"
          >
            We're building something special.
            <br />
            <span className="text-coral font-medium">Check back soon.</span>
          </motion.p>

          {/* Animated progress bar */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 1.0, delay: 1.2 }}
            className="relative h-2 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 rounded-full overflow-hidden mb-6"
          >
            <motion.div
              animate={{
                x: ['-100%', '200%'],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-coral to-transparent"
            />
            
            <motion.div
              animate={{
                x: ['200%', '-100%'],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
                delay: 1
              }}
              className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-teal to-transparent opacity-50"
            />
          </motion.div>

          {/* Status indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.4 }}
            className="flex items-center justify-center gap-2 text-sm"
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-2 h-2 bg-coral rounded-full shadow-lg shadow-coral/50"
            />
            <span className="text-gray-600 font-medium">Launching Soon</span>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
