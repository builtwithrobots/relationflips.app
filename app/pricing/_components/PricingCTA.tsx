// File: app/pricing/_components/PricingCTA.tsx
// Created: 2024-12-14
// Version: 1.0.2
// Last Version: 1.0.1
// RelationFlips™ - Pricing CTA Component
// CHANGES v1.0.2: Changed to solid orange gradient background, white primary button, outlined secondary button

'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from '@/lib/icons';

export function PricingCTA() {
  return (
    <div className="relative z-0 bg-gradient-to-br from-[#ff6f61] to-[#ff5a4a] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Ready to Go Deeper?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/95">
            Stop surface-level small talk. Start having conversations that actually strengthen your relationship.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-full sm:w-auto rounded-xl bg-white px-8 py-4 text-base font-semibold text-[#ff6f61] shadow-lg hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-all duration-200 flex items-center justify-center gap-2"
            >
              Start Your Journey
              <ArrowRight className="w-5 h-5" />
            </button>
            <Link
              href="/flip-session/universal"
              className="w-full sm:w-auto rounded-xl border-2 border-white px-8 py-4 text-base font-semibold text-white hover:bg-white/10 transition-all duration-200 flex items-center justify-center gap-2"
            >
              Try Free Sample Questions
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <p className="mt-8 text-sm text-white/80">
            30-day money-back guarantee • Cancel anytime • No commitment required
          </p>
        </motion.div>
      </div>
    </div>
  );
}
