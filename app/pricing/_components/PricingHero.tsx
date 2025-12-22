// File: app/pricing/_components/PricingHero.tsx
// Created: 2024-12-14
// Version: 1.7.0
// Last Version: 1.6.0
// RelationFlips™ - Pricing Hero Component
// CHANGES v1.7.0: Matched store page hero styling - clean typography, removed background images

'use client';

import { motion } from 'framer-motion';

export function PricingHero() {
  return (
    <div className="relative isolate overflow-hidden bg-gradient-to-b from-peach-50 via-white to-white">
      <div className="mx-auto max-w-7xl px-6 pt-10 pb-24 sm:pb-32 lg:flex lg:px-8 lg:pt-20">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl font-black tracking-tight text-gray-900 sm:text-7xl">
              Choose Your Plan
            </h1>
            <p className="mt-6 text-xl leading-8 text-gray-600 max-w-2xl mx-auto">
              Start with a free trial, upgrade for lifetime access, get relationship intelligence
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
