// File: components/landing/FinalCTA.tsx
// Created: 2026-01-25
// Version: 1.0.0
// RelationFlips™ - Final Call-to-Action Section
// Purpose: Email capture with Clerk integration, redirects to /waitlist

'use client';

import { motion } from 'framer-motion';
import { SignUpButton, SignedIn, SignedOut } from '@clerk/nextjs';
import { Heart, ArrowRight, Sparkles } from 'lucide-react';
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
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-coral-500 via-coral-600 to-peach-500 p-12 md:p-16 shadow-2xl"
        >
          {/* Decorative Background Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-48 -mt-48" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -ml-48 -mb-48" />

          {/* Content */}
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            {/* Icon */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2, type: 'spring' }}
              className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full mb-8"
            >
              <Heart className="w-10 h-10 text-white" fill="white" />
            </motion.div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Be Part of the Build Process
            </h2>

            <p className="text-xl text-white/90 mb-4 max-w-2xl mx-auto leading-relaxed">
              Join early adopters transforming their relationships through meaningful conversations.
            </p>
            <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
              Sandbox access, community co-creation, and lifetime benefits for just $15.99.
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
                <div className="text-white font-bold mb-2">✅ Use It TODAY</div>
                <div className="text-white/80 text-sm space-y-1">
                  <p>Sandbox access now</p>
                  <p>Test batch questions ready</p>
                </div>
              </div>
              <div className="text-center">
                <div className="text-white font-bold mb-2">✅ Help Build It</div>
                <div className="text-white/80 text-sm space-y-1">
                  <p>Community Deck</p>
                  <p>Submit & vote</p>
                </div>
              </div>
              <div className="text-center">
                <div className="text-white font-bold mb-2">✅ Own It Forever</div>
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

            {/* Social Proof */}
            <p className="mt-8 text-white/90 font-medium">
              Early adopters are using RelationFlips right now 💕
            </p>
          </div>
        </motion.div>

        {/* Additional Social Proof */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 bg-white rounded-2xl px-8 py-6 shadow-lg">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="w-12 h-12 rounded-full bg-gradient-to-br from-coral-400 to-peach-400 border-4 border-white flex items-center justify-center text-white font-bold"
                >
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
            </div>
            <div className="text-left">
              <p className="text-gray-900 font-bold">Early adopters using it now 💕</p>
              <p className="text-gray-600 text-sm">Be part of the build process</p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
