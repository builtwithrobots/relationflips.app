// File: components/landing/TimelineSection.tsx
// Created: 2026-01-28
// Version: 1.0.0
// RelationFlips™ - Timeline Section
// Purpose: Early Adopter journey visualization with milestones

'use client';

import { motion } from 'framer-motion';
import { Gamepad2, Rocket, Gem, Infinity } from 'lucide-react';
import { Container } from '@/components/ui/Container';

export interface TimelineSectionProps {
  className?: string;
}

const milestones = [
  {
    icon: Gamepad2,
    emoji: '🎮',
    label: 'TODAY',
    title: 'Sandbox Access',
    benefits: [
      'Instant access after payment',
      'Curated test batch questions across 12 foundations',
      'Use with your partner immediately on any device',
      'Start submitting questions & voting',
      'Contribute feedback for development',
    ],
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-300',
  },
  {
    icon: Rocket,
    emoji: '🚀',
    label: 'BEFORE LAUNCH',
    title: 'Early Access (Exclusive Preview)',
    benefits: [
      'Full dashboard unlocks before public launch',
      'All 1,000+ questions available',
      'Plus tier 30-day trial begins',
      'Community Deck preview',
      'Shape the final product',
    ],
    color: 'from-pink-500 to-pink-600',
    bgColor: 'bg-pink-50',
    borderColor: 'border-pink-300',
  },
  {
    icon: Gem,
    emoji: '💎',
    label: 'MARCH 15',
    title: 'Launch Day',
    benefits: [
      'Community Deck goes live',
      'Your questions are in the product',
      'Early Adopter badge activates',
      'Public launch begins',
    ],
    color: 'from-coral-500 to-coral-600',
    bgColor: 'bg-coral-50',
    borderColor: 'border-coral-300',
  },
  {
    icon: Infinity,
    emoji: '♾️',
    label: 'FOREVER',
    title: 'Lifetime Benefits',
    benefits: [
      'Early Adopter status forever',
      'Community Deck exclusive access',
      'Priority support',
      'Product influence & beta features',
    ],
    color: 'from-peach-500 to-peach-600',
    bgColor: 'bg-peach-50',
    borderColor: 'border-peach-300',
  },
];

export function TimelineSection({ className = '' }: TimelineSectionProps) {
  return (
    <section className={`py-20 bg-gradient-to-br from-gray-50 to-white ${className}`}>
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
            Your Early Adopter Journey
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            From today through launch and beyond - here's what you can expect as an Early Adopter
          </p>
        </motion.div>

        {/* Desktop: Horizontal Timeline */}
        <div className="hidden lg:block mb-16">
          {/* Timeline Line */}
          <div className="relative">
            <div className="absolute top-20 left-0 right-0 h-1 bg-gradient-to-r from-purple-200 via-pink-200 via-coral-200 to-peach-200" />

            {/* Milestones */}
            <div className="grid grid-cols-4 gap-8 relative">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="relative"
                >
                  {/* Milestone Dot */}
                  <div className={`absolute top-16 left-1/2 transform -translate-x-1/2 w-10 h-10 bg-gradient-to-br ${milestone.color} rounded-full border-4 border-white shadow-lg z-10 flex items-center justify-center`}>
                    <milestone.icon className="w-5 h-5 text-white" />
                  </div>

                  {/* Milestone Card */}
                  <div className={`mt-32 ${milestone.bgColor} border-2 ${milestone.borderColor} rounded-2xl p-6 hover:shadow-lg transition-all duration-300`}>
                    {/* Label */}
                    <div className={`inline-block bg-gradient-to-br ${milestone.color} text-white px-3 py-1 rounded-full text-xs font-bold mb-3`}>
                      {milestone.label}
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <span className="text-2xl">{milestone.emoji}</span>
                      {milestone.title}
                    </h3>

                    {/* Benefits */}
                    <ul className="space-y-2">
                      {milestone.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                          <span className="text-coral-500 font-bold mt-0.5">•</span>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile & Tablet: Vertical Timeline */}
        <div className="lg:hidden space-y-8">
          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-12"
            >
              {/* Vertical Line */}
              {index < milestones.length - 1 && (
                <div className={`absolute left-5 top-12 bottom-0 w-1 bg-gradient-to-b ${milestone.color}`} />
              )}

              {/* Milestone Dot */}
              <div className={`absolute left-0 top-2 w-10 h-10 bg-gradient-to-br ${milestone.color} rounded-full border-4 border-white shadow-lg flex items-center justify-center`}>
                <milestone.icon className="w-5 h-5 text-white" />
              </div>

              {/* Milestone Card */}
              <div className={`${milestone.bgColor} border-2 ${milestone.borderColor} rounded-2xl p-6 hover:shadow-lg transition-all duration-300`}>
                {/* Label */}
                <div className={`inline-block bg-gradient-to-br ${milestone.color} text-white px-3 py-1 rounded-full text-xs font-bold mb-3`}>
                  {milestone.label}
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="text-2xl">{milestone.emoji}</span>
                  {milestone.title}
                </h3>

                {/* Benefits */}
                <ul className="space-y-2">
                  {milestone.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-coral-500 font-bold mt-0.5">•</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-lg text-gray-600 mb-6">
            Start your journey today for just $15.99
          </p>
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
            Become an Early Adopter - $15.99
          </motion.button>
        </motion.div>
      </Container>
    </section>
  );
}
