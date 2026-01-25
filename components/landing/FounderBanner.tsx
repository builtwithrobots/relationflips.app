// File: components/landing/FounderBanner.tsx
// Created: 2026-01-25
// Version: 1.0.0
// RelationFlips™ - Founder's Program Banner
// Purpose: Promotional banner for first 100 users with 40% affiliate commission

'use client';

import { motion } from 'framer-motion';
import { Sparkles, Gift } from 'lucide-react';
import { Container } from '@/components/ui/Container';

export interface FounderBannerProps {
  className?: string;
}

export function FounderBanner({ className = '' }: FounderBannerProps) {
  return (
    <section className={`relative py-12 ${className}`}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-coral-500 via-coral-600 to-peach-500 p-8 md:p-12 shadow-2xl"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -ml-32 -mb-32" />

          <div className="relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              {/* Left: Content */}
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
                  <Sparkles className="w-6 h-6 text-white" />
                  <span className="text-sm font-bold text-white uppercase tracking-wider">
                    Founder's Program
                  </span>
                </div>

                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Join the First 100 Founders
                </h2>

                <p className="text-lg text-white/90 mb-6 max-w-2xl">
                  Get exclusive lifetime benefits including priority access, special pricing, and 40% affiliate commission on all referrals.
                </p>

                {/* Benefits Grid */}
                <div className="grid sm:grid-cols-3 gap-4 mb-6">
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-white mb-1">40%</div>
                    <div className="text-sm text-white/90">Affiliate Commission</div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-white mb-1">100</div>
                    <div className="text-sm text-white/90">Founding Members</div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Gift className="w-5 h-5 text-white" />
                      <span className="text-2xl font-bold text-white">∞</span>
                    </div>
                    <div className="text-sm text-white/90">Lifetime Benefits</div>
                  </div>
                </div>
              </div>

              {/* Right: CTA */}
              <div className="flex-shrink-0">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-5 text-lg font-bold text-coral-600 bg-white rounded-xl shadow-xl hover:shadow-2xl transition-all duration-200"
                  onClick={() => {
                    document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Claim Your Spot
                </motion.button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-white">Spots Remaining</span>
                <span className="text-sm font-semibold text-white">67 / 100</span>
              </div>
              <div className="w-full bg-white/30 rounded-full h-3 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '33%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                  className="h-full bg-white rounded-full shadow-lg"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
