// File: app/pricing/_components/PricingHero.tsx
// Created: 2024-12-14
// Version: 1.4.4
// Last Version: 1.4.3
// RelationFlips™ - Pricing Hero Component
// CHANGES v1.4.4: Increased vertical height (py-24 sm:py-32) for better photo visibility

'use client';

import { motion } from 'framer-motion';

export function PricingHero() {
  return (
    <div className="relative isolate overflow-hidden bg-white py-24 sm:py-32">
      {/* ============================================================ */}
      {/* SUBTLE PHOTO BACKGROUND                                      */}
      {/* Image: Couple relaxing at home (Unsplash)                    */}
      {/* ============================================================ */}
      <img
        alt=""
        src="https://plus.unsplash.com/premium_photo-1721829327047-6b2b7ebabea5?q=80&w=2400&auto=format&fit=crop"
        className="absolute inset-0 -z-10 size-full object-cover object-center opacity-[0.07]"
      />
      
      {/* ============================================================ */}
      {/* DECORATIVE GRADIENT BLOB - RIGHT SIDE                        */}
      {/* ============================================================ */}
      <div 
        className="hidden sm:absolute sm:-top-10 sm:right-1/2 sm:-z-10 sm:mr-10 sm:block sm:transform-gpu sm:blur-3xl"
        aria-hidden="true"
      >
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
          className="aspect-[1097/845] w-[68.5625rem] bg-gradient-to-tr from-[#ff6f61] to-[#ffd9c0] opacity-20"
        />
      </div>
      
      {/* ============================================================ */}
      {/* DECORATIVE GRADIENT BLOB - LEFT SIDE                         */}
      {/* ============================================================ */}
      <div 
        className="absolute -top-52 left-1/2 -z-10 -translate-x-1/2 transform-gpu blur-3xl sm:top-[-28rem] sm:ml-16 sm:translate-x-0 sm:transform-gpu"
        aria-hidden="true"
      >
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
          className="aspect-[1097/845] w-[68.5625rem] bg-gradient-to-tr from-[#ffd9c0] to-[#2d7d7d] opacity-15"
        />
      </div>

      {/* ============================================================ */}
      {/* HERO CONTENT                                                 */}
      {/* ============================================================ */}
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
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
