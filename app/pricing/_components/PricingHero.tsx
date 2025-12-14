// File: app/pricing/_components/PricingHero.tsx
// Created: 2024-12-14
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Pricing Hero Component

'use client';

import { motion } from 'framer-motion';

export function PricingHero() {
  return (
    <div className="relative isolate overflow-hidden relationflips-bg-coral-peach-animated">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Transform Your<br />
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Relationship Today
              </span>
            </h1>
            
            <p className="mt-6 text-xl leading-8 text-white/90 max-w-2xl mx-auto">
              Psychology-backed questions and AI-powered insights for deeper, more meaningful conversations.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
