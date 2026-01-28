// File: components/landing/SandboxHighlight.tsx
// Created: 2026-01-28
// Version: 1.0.0
// RelationFlips™ - Sandbox Highlight Section
// Purpose: Test drive emphasis with feature comparison

'use client';

import { motion } from 'framer-motion';
import { Check, X, Sparkles } from 'lucide-react';
import { Container } from '@/components/ui/Container';

export interface SandboxHighlightProps {
  className?: string;
}

const comparisonFeatures = [
  {
    feature: 'Questions',
    sandbox: 'Curated test batch',
    fullAccess: '1,000+ expert questions',
  },
  {
    feature: 'Foundations',
    sandbox: 'All 12 foundations',
    fullAccess: 'All 12 foundations',
  },
  {
    feature: 'FlipSession',
    sandbox: true,
    fullAccess: true,
  },
  {
    feature: 'Community Deck',
    sandbox: 'Help build it',
    fullAccess: 'Exclusive access',
  },
  {
    feature: 'Plus Features',
    sandbox: false,
    fullAccess: true,
  },
  {
    feature: 'When',
    sandbox: 'Immediately',
    fullAccess: 'Before March 15 launch',
  },
];

export function SandboxHighlight({ className = '' }: SandboxHighlightProps) {
  return (
    <section className={`py-20 bg-gray-50 ${className}`}>
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-coral-100 text-coral-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Available TODAY</span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Test Drive RelationFlips TODAY
          </h2>

          <p className="text-xl text-gray-700 leading-relaxed">
            Don't wait for launch. The Sandbox gives you full access to curated test batch questions so you can start meaningful conversations with your partner immediately.
          </p>
        </motion.div>

        {/* Feature Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
            {/* Table Header */}
            <div className="grid grid-cols-3 gap-4 p-6 bg-gradient-to-r from-coral-50 to-peach-50 border-b border-gray-200">
              <div className="text-sm font-semibold text-gray-600">Feature</div>
              <div className="text-center">
                <div className="inline-block bg-coral-500 text-white px-4 py-2 rounded-lg text-sm font-bold">
                  Sandbox (TODAY)
                </div>
              </div>
              <div className="text-center">
                <div className="inline-block bg-gray-700 text-white px-4 py-2 rounded-lg text-sm font-bold">
                  Full Access
                </div>
              </div>
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-gray-100">
              {comparisonFeatures.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="grid grid-cols-3 gap-4 p-6 hover:bg-gray-50 transition-colors"
                >
                  {/* Feature Name */}
                  <div className="font-semibold text-gray-900">{item.feature}</div>

                  {/* Sandbox Column */}
                  <div className="text-center">
                    {typeof item.sandbox === 'boolean' ? (
                      item.sandbox ? (
                        <Check className="w-6 h-6 text-coral-500 mx-auto" />
                      ) : (
                        <X className="w-6 h-6 text-gray-300 mx-auto" />
                      )
                    ) : (
                      <span className="text-sm text-gray-700">{item.sandbox}</span>
                    )}
                  </div>

                  {/* Full Access Column */}
                  <div className="text-center">
                    {typeof item.fullAccess === 'boolean' ? (
                      item.fullAccess ? (
                        <Check className="w-6 h-6 text-gray-700 mx-auto" />
                      ) : (
                        <X className="w-6 h-6 text-gray-300 mx-auto" />
                      )
                    ) : (
                      <span className="text-sm text-gray-700">{item.fullAccess}</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Value Prop Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-3xl mx-auto mt-12 text-center"
        >
          <blockquote className="relative">
            <div className="text-6xl text-coral-300 leading-none mb-4">"</div>
            <p className="text-xl md:text-2xl text-gray-800 font-medium italic leading-relaxed">
              Nothing is more motivating than a test drive. Use RelationFlips with your partner today and share your experiences with others...
            </p>
            <div className="text-6xl text-coral-300 leading-none mt-4 text-right">"</div>
          </blockquote>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-5 text-lg font-bold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-200"
            onClick={() => {
              const element = document.getElementById('early-adopter-package');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
          >
            Get Sandbox Access - $15.99
          </motion.button>
        </motion.div>

        {/* Image Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 border-2 border-dashed border-gray-300 p-12 text-center"
        >
          <div className="max-w-md mx-auto">
            <div className="w-20 h-20 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-4xl">🖼️</span>
            </div>
            <p className="text-gray-600 font-semibold text-lg mb-2">
              [IMAGE PLACEHOLDER]
            </p>
            <p className="text-gray-500 text-sm">
              Sandbox UI showing card flip, foundation selector, session flow
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
