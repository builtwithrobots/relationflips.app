// File: components/landing/CommunityDeckSection.tsx
// Created: 2026-01-28
// Version: 1.0.0
// RelationFlips™ - Community Deck Section
// Purpose: Co-creation story showing Submit → Vote → Build → Own flow

'use client';

import { motion } from 'framer-motion';
import { Lightbulb, Vote, Palette, Trophy, ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';

export interface CommunityDeckSectionProps {
  className?: string;
}

const coCreationSteps = [
  {
    number: 1,
    icon: Lightbulb,
    title: '💡 Share Your Questions',
    description: 'Submit questions that deepened YOUR relationship. What conversations changed everything for you and your partner?',
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-100',
    textColor: 'text-purple-700',
  },
  {
    number: 2,
    icon: Vote,
    title: '🗳️ Shape the Deck Together',
    description: 'Vote on other early adopters\' submissions. The community decides which questions make it into the final deck.',
    color: 'from-pink-500 to-pink-600',
    bgColor: 'bg-pink-100',
    textColor: 'text-pink-700',
  },
  {
    number: 3,
    icon: Palette,
    title: '🎨 Watch It Come to Life',
    description: 'Questions that reach the threshold automatically get added to the Community Deck. Your impact is visible.',
    color: 'from-coral-500 to-coral-600',
    bgColor: 'bg-coral-100',
    textColor: 'text-coral-700',
  },
  {
    number: 4,
    icon: Trophy,
    title: '🏆 Exclusive Forever',
    description: 'The Community Deck is yours forever. Only Early Adopters get access - it will never be sold separately.',
    color: 'from-peach-500 to-peach-600',
    bgColor: 'bg-peach-100',
    textColor: 'text-peach-700',
  },
];

export function CommunityDeckSection({ className = '' }: CommunityDeckSectionProps) {
  return (
    <section className={`py-20 bg-white ${className}`}>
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
            You Don't Just Use RelationFlips
            <span className="block mt-2 text-coral-600">You Help Build It</span>
          </h2>

          <p className="text-xl text-gray-700 leading-relaxed">
            Early Adopters co-create the Community Deck - an exclusive question collection that will never be sold separately.
          </p>
        </motion.div>

        {/* Co-Creation Flow - Mobile: Vertical, Desktop: Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {coCreationSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative"
            >
              {/* Step Card */}
              <div className={`relative bg-gradient-to-br ${step.bgColor} border-2 border-gray-200 rounded-2xl p-8 hover:border-gray-300 hover:shadow-lg transition-all duration-300 h-full`}>
                {/* Step Number Badge */}
                <div className={`absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br ${step.color} rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg`}>
                  {step.number}
                </div>

                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br ${step.color} rounded-xl mb-4`}>
                  <step.icon className="w-7 h-7 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-gray-700 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Arrow (Desktop only, between cards) */}
              {index < coCreationSteps.length - 1 && index % 2 === 0 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <ArrowRight className="w-8 h-8 text-coral-400" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Value Prop */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-600 via-pink-500 to-coral-500 p-10 md:p-12 shadow-2xl"
        >
          {/* Decorative Background Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -ml-32 -mb-32" />

          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <p className="text-2xl md:text-3xl font-bold text-white leading-relaxed">
              "This isn't just early access. This is ownership. You're building something that becomes part of RelationFlips forever."
            </p>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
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
            Join the Co-Creation - $15.99
          </motion.button>
        </motion.div>

        {/* Image Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1 }}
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
              Community Deck visualization - cards with "Created by Early Adopters" badge
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
