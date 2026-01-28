// File: components/landing/EarlyAdopterPackage.tsx
// Created: 2026-01-28
// Version: 1.0.0
// RelationFlips™ - Early Adopter Package Section
// Purpose: Main conversion section showing value proposition and pricing

'use client';

import { motion } from 'framer-motion';
import { Gamepad2, Lightbulb, Rocket, Gem, TrendingUp, Heart } from 'lucide-react';
import { Container } from '@/components/ui/Container';

export interface EarlyAdopterPackageProps {
  className?: string;
}

const valueCards = [
  {
    icon: Gamepad2,
    title: '🎮 Sandbox Access (Available Immediately)',
    benefits: [
      'Use RelationFlips with your partner right now',
      'Curated test batch questions across 12 foundations',
      'Real FlipSession experience on any device',
      'Contribute feedback for development',
      'No waiting for launch',
    ],
  },
  {
    icon: Lightbulb,
    title: '💡 Help Build the Community Deck',
    benefits: [
      'Submit your own question ideas',
      'Vote on others\' submissions',
      'Shape the product together',
      'Exclusive deck access forever',
    ],
  },
  {
    icon: Rocket,
    title: '🚀 Full Product - Before Public Launch',
    benefits: [
      'All 1,000+ expert questions',
      'All 12 relationship foundations',
      'Complete feature set',
      'Early access before March 15',
    ],
  },
  {
    icon: Gem,
    title: '💎 Lifetime Early Adopter Perks',
    benefits: [
      'Standard Tier: $24.99 value (you paid $15.99 - save $9)',
      'Plus Premium: 30 days FREE ($20 value)',
      'Community Deck: Exclusive access forever',
      'Early Adopter badge & priority support',
    ],
  },
  {
    icon: TrendingUp,
    title: '📈 Continuous Growth & Updates',
    benefits: [
      'Regular additions to FlipDeck (currently >1,000 questions)',
      'New features as we evolve',
      'Lifetime access to all Standard updates',
      'Product grows, your price stays locked',
    ],
  },
];

export function EarlyAdopterPackage({ className = '' }: EarlyAdopterPackageProps) {
  return (
    <section id="early-adopter-package" className={`py-20 bg-white ${className}`}>
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Be Part of the Build Process
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            Become an Early Adopter and get instant access to the Sandbox, help shape the Community Deck, and lock in lifetime benefits for just $15.99
          </p>
        </motion.div>

        {/* Value Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {valueCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative bg-gradient-to-br from-gray-50 to-white border-2 border-gray-100 rounded-2xl p-6 hover:border-coral-300 hover:shadow-lg transition-all duration-300 group"
            >
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-coral-500 to-peach-500 rounded-xl mb-4 group-hover:scale-110 transition-transform">
                <card.icon className="w-6 h-6 text-white" />
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-gray-900 mb-4 leading-tight">
                {card.title}
              </h3>

              {/* Benefits List */}
              <ul className="space-y-2">
                {card.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-coral-500 font-bold mt-0.5">•</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Pricing & CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-coral-500 via-coral-600 to-peach-500 p-10 md:p-12 shadow-2xl"
        >
          {/* Decorative Background Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -ml-32 -mb-32" />

          <div className="relative z-10 max-w-4xl mx-auto text-center">
            {/* Pricing */}
            <div className="mb-8">
              <div className="inline-block bg-white/20 backdrop-blur-sm rounded-2xl px-8 py-6 mb-4">
                <p className="text-white/90 text-lg font-semibold mb-2">Early Adopter Price</p>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-5xl md:text-6xl font-bold text-white">$15.99</span>
                </div>
                <p className="text-white/80 text-sm mt-2 line-through">Regular Price: $24.99 at Launch</p>
              </div>
              <p className="text-white/90 font-semibold text-lg">
                Limited Time Early Adopter Pricing
              </p>
            </div>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-10 py-5 text-xl font-bold text-coral-600 bg-white rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-200 mb-6"
              onClick={() => {
                // Will integrate Stripe in Phase 2
                alert('Stripe integration coming in Phase 2!');
              }}
            >
              <Heart className="w-6 h-6" />
              Become an Early Adopter - $15.99
            </motion.button>

            {/* Social Proof */}
            <p className="text-white/90 font-medium">
              Join early adopters transforming their relationships TODAY 💕
            </p>
          </div>
        </motion.div>

        {/* Image Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 border-2 border-dashed border-gray-300 p-12 text-center"
        >
          <div className="max-w-md mx-auto">
            <div className="w-20 h-20 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-4xl">🖼️</span>
            </div>
            <p className="text-gray-600 font-semibold text-lg mb-2">
              [IMAGE PLACEHOLDER]
            </p>
            <p className="text-gray-500 text-sm">
              Sandbox preview screenshot showing flip card in action
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
