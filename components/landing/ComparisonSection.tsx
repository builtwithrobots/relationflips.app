// File: components/landing/ComparisonSection.tsx
// Created: 2026-01-25
// Version: 1.0.0
// RelationFlips™ - Comparison Section
// Purpose: "Beyond Physical Cards" - Traditional vs. Digital comparison

'use client';

import { motion } from 'framer-motion';
import { X, Check, Smartphone, Zap, BarChart3, Lock } from 'lucide-react';
import { Container } from '@/components/ui/Container';

export interface ComparisonSectionProps {
  className?: string;
}

interface ComparisonRow {
  feature: string;
  traditional: boolean;
  relationflips: boolean;
  highlight?: boolean;
}

export function ComparisonSection({ className = '' }: ComparisonSectionProps) {
  const comparisons: ComparisonRow[] = [
    { feature: 'Hundreds of curated questions', traditional: true, relationflips: true },
    { feature: 'Track your progress over time', traditional: false, relationflips: true, highlight: true },
    { feature: 'Personalized insights & recommendations', traditional: false, relationflips: true, highlight: true },
    { feature: 'Always accessible on your phone', traditional: false, relationflips: true },
    { feature: 'Never lose or damage cards', traditional: false, relationflips: true },
    { feature: 'Regular content updates', traditional: false, relationflips: true, highlight: true },
    { feature: 'Voice note responses', traditional: false, relationflips: true, highlight: true },
    { feature: 'Private & secure', traditional: true, relationflips: true },
  ];

  const benefits = [
    {
      icon: Smartphone,
      title: 'Always With You',
      description: 'Access your relationship toolkit anywhere, anytime on any device',
    },
    {
      icon: Zap,
      title: 'Constantly Evolving',
      description: 'Regular updates with new questions, features, and insights',
    },
    {
      icon: BarChart3,
      title: 'Track Your Growth',
      description: 'See your relationship journey with analytics and progress tracking',
    },
    {
      icon: Lock,
      title: 'Private & Secure',
      description: 'Your conversations stay between you and your partner',
    },
  ];

  return (
    <section id="comparison" className={`py-20 bg-white ${className}`}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Beyond Physical Cards
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We love traditional card decks, but digital offers something more—a living, evolving companion for your relationship journey.
          </p>
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto mb-16"
        >
          <div className="bg-white rounded-2xl shadow-xl border-2 border-gray-200 overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-3 gap-4 bg-gray-50 p-6 border-b-2 border-gray-200">
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                Feature
              </div>
              <div className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wide">
                Traditional Cards
              </div>
              <div className="text-center text-sm font-semibold text-coral-600 uppercase tracking-wide">
                RelationFlips™
              </div>
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-gray-200">
              {comparisons.map((row, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={`grid grid-cols-3 gap-4 p-6 ${
                    row.highlight ? 'bg-coral-50/50' : ''
                  }`}
                >
                  <div className="flex items-center">
                    <span className={`text-gray-700 ${row.highlight ? 'font-semibold' : ''}`}>
                      {row.feature}
                    </span>
                  </div>
                  <div className="flex justify-center items-center">
                    {row.traditional ? (
                      <Check className="w-6 h-6 text-gray-400" />
                    ) : (
                      <X className="w-6 h-6 text-gray-300" />
                    )}
                  </div>
                  <div className="flex justify-center items-center">
                    {row.relationflips ? (
                      <Check className="w-6 h-6 text-coral-500" />
                    ) : (
                      <X className="w-6 h-6 text-gray-300" />
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-coral-100 to-peach-100 rounded-2xl mb-4">
                <benefit.icon className="w-8 h-8 text-coral-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
