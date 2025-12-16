// File: app/blocked/page.tsx
// Created: 2024-12-15
// Version: 1.4.0
// Last Version: 1.3.0
// RelationFlips™ - Under Construction Page (IP Blocked)
// CHANGES v1.4.0: Removed teal, using coral/peach palette only

'use client';

import { Lock } from '@/lib/icons';
import { motion } from 'framer-motion';

export default function BlockedPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#ff6f61]/10 via-[#ffd9c0]/10 to-[#ff6f61]/5 flex items-center justify-center px-4 overflow-hidden relative">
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
        style={{
          background: 'radial-gradient(circle, rgba(255, 111, 97, 0.3) 0%, rgba(255, 217, 192, 0.3) 100%)',
        }}
        className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-50"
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
        style={{
          background: 'radial-gradient(circle, rgba(255, 217, 192, 0.4) 0%, rgba(255, 111, 97, 0.2) 100%)',
        }}
        className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-50"
      />

      <div className="max-w-md w-full text-center relative z-10">
        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-10 border border-white/50"
        >
          {/* Animated Lock Icon with Pulsing Rings */}
          <div className="relative mx-auto mb-8 inline-block">
            {/* Multiple pulsing rings */}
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
              style={{
                background: 'linear-gradient(135deg, #ff6f61 0%, #ffd9c0 100%)',
              }}
              className="absolute inset-0 w-24 h-24 rounded-full -m-2"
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
              style={{
                background: 'linear-gradient(135deg, #ffd9c0 0%, #ff6f61 100%)',
              }}
              className="absolute inset-0 w-24 h-24 rounded-full -m-2"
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
              style={{
                background: 'linear-gradient(135deg, #ff6f61 0%, #ffd9c0 100%)',
              }}
              className="relative w-24 h-24 rounded-full flex items-center justify-center shadow-2xl"
            >
              <Lock className="w-12 h-12 text-white drop-shadow-md" strokeWidth={2.5} />
            </motion.div>
          </div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-3xl font-bold mb-4"
            style={{
              background: 'linear-gradient(90deg, #1f2937 0%, #4b5563 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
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
            <span className="font-medium" style={{ color: '#ff6f61' }}>
              Check back soon.
            </span>
          </motion.p>

          {/* Animated progress bar */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 1.0, delay: 1.2 }}
            style={{
              background: 'linear-gradient(90deg, #f3f4f6 0%, #e5e7eb 50%, #f3f4f6 100%)',
            }}
            className="relative h-2 rounded-full overflow-hidden mb-6"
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
              style={{
                background: 'linear-gradient(90deg, transparent 0%, #ff6f61 50%, transparent 100%)',
              }}
              className="absolute inset-0 w-1/2"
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
              style={{
                background: 'linear-gradient(90deg, transparent 0%, #ffd9c0 50%, transparent 100%)',
                opacity: 0.7,
              }}
              className="absolute inset-0 w-1/3"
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
              style={{
                backgroundColor: '#ff6f61',
                boxShadow: '0 0 10px rgba(255, 111, 97, 0.5)',
              }}
              className="w-2 h-2 rounded-full"
            />
            <span className="text-gray-600 font-medium">Launching Soon</span>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
