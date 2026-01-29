// File: components/landing/FinalCTA.tsx
// Created: 2026-01-25
// Version: 1.0.0
// RelationFlips™ - Final Call-to-Action Section
// Purpose: Email capture with Clerk integration, redirects to /waitlist

'use client';

import { motion } from 'framer-motion';
import { SignUpButton, SignedIn, SignedOut } from '@clerk/nextjs';
import { Heart, ArrowRight, Check } from 'lucide-react';
import { Container } from '@/components/ui/Container';

export interface FinalCTAProps {
  className?: string;
}

export function FinalCTA({ className = '' }: FinalCTAProps) {
  return (
    <section id="cta" className={`py-20 bg-gray-50 ${className}`}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-coral-500 p-12 md:p-16 shadow-2xl"
        >

          {/* Content */}
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Start Using RelationFlips Today
            </h2>

            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Join early adopters transforming their relationships through meaningful conversations.
            </p>

            {/* Pricing Display */}
            <div className="mb-8">
              <div className="inline-block bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-4 mb-3">
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-sm text-white/80">Early Adopter:</span>
                  <span className="text-4xl font-bold text-white">$15.99</span>
                </div>
                <p className="text-white/70 text-xs mt-1 line-through">Regular Price: $24.99 at Launch</p>
              </div>
              <p className="text-white/90 font-semibold">
                Limited Time Early Adopter Pricing
              </p>
            </div>

            {/* Benefits List */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 text-white font-bold mb-2">
                  <Check className="w-5 h-5" />
                  <span>Use It TODAY</span>
                </div>
                <div className="text-white/80 text-sm space-y-1">
                  <p>Sandbox access now</p>
                  <p>Test batch questions ready</p>
                </div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 text-white font-bold mb-2">
                  <Check className="w-5 h-5" />
                  <span>Help Build It</span>
                </div>
                <div className="text-white/80 text-sm space-y-1">
                  <p>Community Deck</p>
                  <p>Submit & vote</p>
                </div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 text-white font-bold mb-2">
                  <Check className="w-5 h-5" />
                  <span>Own It Forever</span>
                </div>
                <div className="text-white/80 text-sm space-y-1">
                  <p>Lifetime benefits</p>
                  <p>Never pay again</p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="flex justify-center items-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group px-10 py-5 text-lg font-bold text-coral-600 bg-white rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-200 flex items-center gap-2"
                onClick={() => {
                  // Will integrate Stripe in Phase 2
                  alert('Stripe integration coming in Phase 2!');
                }}
              >
                Become an Early Adopter - $15.99
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>

          </div>
        </motion.div>
      </Container>
    </section>
  );
}
