// File: app/pricing/_components/PricingHero.tsx
// Created: 2024-12-14
// Version: 1.1.2
// Last Version: 1.1.1
// RelationFlips™ - Pricing Hero Component
// CHANGES v1.1.2: EliteMesh now absolute positioned to prevent header click interference

'use client';

import { motion } from 'framer-motion';
import { EliteMesh } from '@/components/backgrounds/variants/EliteMesh';

export function PricingHero() {
  return (
    <div className="relative isolate overflow-hidden">
      {/* EliteMesh Background - Absolute positioned within hero */}
      <div className="absolute inset-0 -z-10">
        <EliteMesh intensity="moderate" isMobile={false} />
      </div>
      
      <div className="relative mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Pricing
            </h1>
            
            <p className="mt-4 text-lg leading-8 text-gray-600 max-w-2xl mx-auto">
              Start with 1,500+ psychology-backed questions. Upgrade to AI-powered insights that analyze your conversations and identify growth opportunities.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
