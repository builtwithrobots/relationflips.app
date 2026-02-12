// File: components/landing/SandboxHighlight.tsx
// Created: 2026-01-28
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Sandbox Highlight Section
// CHANGES v1.1.0: Added conditional button based on Early Adopter status
// Purpose: Test drive emphasis with feature comparison

'use client';

import { motion } from 'framer-motion';
import { Check, X, Sparkles } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { useAuth, useClerk } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useEarlyAdopterStatus } from '@/hooks/useEarlyAdopterStatus';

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
  const { isSignedIn } = useAuth();
  const { openSignUp } = useClerk();
  const router = useRouter();
  const { isEarlyAdopter, loading } = useEarlyAdopterStatus();

  // Handle CTA button click
  const handleCTAClick = async () => {
    // If already an Early Adopter, go to launch updates
    if (isEarlyAdopter) {
      router.push('/launch-updates');
      return;
    }

    // If signed in but not Early Adopter, initiate Stripe checkout
    if (isSignedIn) {
      try {
        const response = await fetch('/api/checkout/early-adopter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        });

        const data = await response.json();

        if (!response.ok) {
          alert(data.error || 'Failed to create checkout session');
          return;
        }

        // Redirect to Stripe Checkout
        if (data.url) {
          window.location.href = data.url;
        }
      } catch (error) {
        console.error('Early Adopter checkout error:', error);
        alert('Failed to start checkout. Please try again.');
      }
    } else {
      // Not signed in - open Clerk sign up modal
      openSignUp();
    }
  };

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

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          {!loading && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 text-lg font-bold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-200"
              onClick={handleCTAClick}
            >
              {isEarlyAdopter ? 'Access FlipSession™ Beta' : 'Get Sandbox Access - $15.99'}
            </motion.button>
          )}
        </motion.div>

        {/* Image Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 rounded-2xl bg-gray-100 border-2 border-dashed border-gray-300 p-12 text-center"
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
