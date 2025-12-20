// File: app/blocked/page.tsx
// Created: 2024-12-15
// Version: 1.6.1
// Last Version: 1.6.0
// RelationFlips™ - Under Construction Page (IP Blocked)
// CHANGES v1.6.1: Fixed coral color using inline styles instead of Tailwind arbitrary values

'use client';

import { Lock } from 'lucide-react';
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
          {/* Animated Coral Lock */}
          <div className="relative mx-auto mb-8 inline-block">
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: -180 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: 0.3,
                type: "spring",
                stiffness: 200
              }}
              style={{
                backgroundColor: '#ff6f61',
                width: '96px',
                height: '96px',
              }}
              className="rounded-full flex items-center justify-center shadow-2xl"
            >
              <motion.div
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Lock className="w-12 h-12 text-white drop-shadow-md" strokeWidth={2.5} />
              </motion.div>
            </motion.div>
          </div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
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
          
          {/* Simple Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-gray-600 text-lg"
          >
            We're building something special.
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}
