// File: components/landing/TimelineSection.tsx
// Created: 2026-01-28
// Version: 1.4.0
// Last Version: 1.3.0
// RelationFlips™ - Timeline Section
// CHANGES v1.4.0: Improved timeline line visibility (darker + shadow), better vertical spacing/alignment
// Purpose: Early Adopter journey visualization with immediate sandbox emphasis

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
    label: 'TODAY',
    title: 'Sandbox Access',
    benefits: [
      'Instant access after payment',
      'Curated test batch questions across 12 foundations',
      'Use with your partner immediately on any device',
      'Start submitting questions & voting',
      'Contribute feedback for development',
    ],
    color: 'bg-purple-500',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-300',
  },
  {
    icon: Rocket,
    label: 'BEFORE LAUNCH',
    title: 'Early Access (Exclusive Preview)',
    benefits: [
      'Full dashboard unlocks before public launch',
      'All 1,000+ questions available',
      'Plus tier 30-day trial begins',
      'Community Deck preview',
      'Shape the final product',
    ],
    color: 'bg-pink-500',
    bgColor: 'bg-pink-50',
    borderColor: 'border-pink-300',
  },
  {
    icon: Gem,
    label: 'MARCH 15',
    title: 'Launch Day',
    benefits: [
      'Community Deck goes live',
      'Your questions are in the product',
      'Early Adopter badge activates',
      'Public launch begins',
    ],
    color: 'bg-coral-500',
    bgColor: 'bg-coral-50',
    borderColor: 'border-coral-300',
  },
  {
    icon: Infinity,
    label: 'FOREVER',
    title: 'Lifetime Benefits',
    benefits: [
      'Early Adopter status forever',
      'Community Deck exclusive access',
      'Priority support',
      'Product influence & beta features',
    ],
    color: 'bg-amber-500',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-300',
  },
];

export function TimelineSection({ className = '' }: TimelineSectionProps) {
  return (
    <section className={`relative py-20 overflow-hidden ${className}`}>
      {/* Animated Coral/Peach Background - Same as Hero at 40% opacity */}
      <div className="absolute inset-0 relationflips-bg-coral-peach-animated opacity-40 -z-10" />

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
            Test Drive RelationFlips™ Today!
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            You don't have to wait for launch. Sign up for waitlist access and get access to our <strong>sandbox</strong>. You'll have full access to test batch questions and app functionality so you can start meaningful conversations with your partner immediately.
          </p>
        </motion.div>

        {/* Desktop: Horizontal Timeline */}
        <div className="hidden lg:block mb-12">
          {/* Timeline Line - Darker with shadow for better visibility against animated background */}
          <div className="relative">
            <div className="absolute top-16 left-0 right-0 h-1 bg-gray-400 shadow-[0_0_8px_rgba(255,255,255,0.8)]" />

            {/* Milestones - Equal Height Grid with improved spacing */}
            <div className="grid grid-cols-4 gap-8 relative">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="relative flex flex-col"
                >
                  {/* Milestone Dot - Adjusted positioning for better alignment */}
                  <div className={`absolute top-12 left-1/2 transform -translate-x-1/2 w-10 h-10 ${milestone.color} rounded-full border-4 border-white shadow-lg z-10 flex items-center justify-center`}>
                    <milestone.icon className="w-5 h-5 text-white" />
                  </div>

                  {/* Milestone Card - Increased margin-top for better spacing from dot */}
                  <div className={`mt-28 ${milestone.bgColor} border-2 ${milestone.borderColor} rounded-2xl p-6 hover:shadow-lg transition-all duration-300 flex flex-col h-full`}>
                    {/* Label */}
                    <div className={`inline-block ${milestone.color} text-white px-3 py-1 rounded-full text-xs font-bold mb-3 self-start`}>
                      {milestone.label}
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-gray-900 mb-4">
                      {milestone.title}
                    </h3>

                    {/* Benefits - Flex grow to fill space */}
                    <ul className="space-y-2 flex-grow">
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
        <div className="lg:hidden space-y-8 mb-12">
          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-12"
            >
              {/* Vertical Line - Uses milestone color with subtle shadow */}
              {index < milestones.length - 1 && (
                <div className={`absolute left-5 top-12 bottom-0 w-1 ${milestone.color} shadow-[0_0_6px_rgba(255,255,255,0.6)]`} />
              )}

              {/* Milestone Dot */}
              <div className={`absolute left-0 top-2 w-10 h-10 ${milestone.color} rounded-full border-4 border-white shadow-lg flex items-center justify-center`}>
                <milestone.icon className="w-5 h-5 text-white" />
              </div>

              {/* Milestone Card */}
              <div className={`${milestone.bgColor} border-2 ${milestone.borderColor} rounded-2xl p-6 hover:shadow-lg transition-all duration-300`}>
                {/* Label */}
                <div className={`inline-block ${milestone.color} text-white px-3 py-1 rounded-full text-xs font-bold mb-3`}>
                  {milestone.label}
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-gray-900 mb-4">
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

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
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
      </Container>
    </section>
  );
}
