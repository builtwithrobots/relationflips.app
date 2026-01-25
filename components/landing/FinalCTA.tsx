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
              Ready to Transform Your Relationship?
            </h2>

            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Join the waitlist today and be among the first to experience RelationFlips.
              Get early access, exclusive pricing, and lifetime benefits.
            </p>

            {/* Benefits List */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10 text-white">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                <span className="font-semibold">Early Access</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                <span className="font-semibold">Founder Pricing</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                <span className="font-semibold">40% Commission</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <SignedOut>
                <SignUpButton
                  mode="modal"
                  forceRedirectUrl="/waitlist"
                >
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="group px-10 py-5 text-lg font-bold text-coral-600 bg-white rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-200 flex items-center gap-2"
                  >
                    Join the Waitlist
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </SignUpButton>
              </SignedOut>

              <SignedIn>
                <motion.a
                  href="/waitlist"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group px-10 py-5 text-lg font-bold text-coral-600 bg-white rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-200 flex items-center gap-2"
                >
                  View Waitlist Status
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.a>
              </SignedIn>
            </div>

            {/* Fine Print */}
            <p className="mt-8 text-sm text-white/80">
              No credit card required • Join 1,000+ couples on the waitlist
            </p>

            {/* Founder Program Notice */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 inline-block bg-white/20 backdrop-blur-sm rounded-full px-6 py-3"
            >
              <p className="text-white font-semibold flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                First 100 founders get lifetime benefits
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Social Proof */}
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
              <p className="text-gray-900 font-bold">1,000+ couples waiting</p>
              <p className="text-gray-600 text-sm">Join them and get early access</p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
