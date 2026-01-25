// File: components/landing/FoundationsGrid.tsx
// Created: 2026-01-25
// Version: 1.0.0
// RelationFlips™ - 12 Foundations Grid
// Purpose: Showcase all 12 relationship foundations with colors

'use client';

import { motion } from 'framer-motion';
import { MessageSquareHeart } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { CardSystem } from '@/lib/card-system';

export interface FoundationsGridProps {
  className?: string;
}

interface Foundation {
  name: string;
  color: string;
  description: string;
}

export function FoundationsGrid({ className = '' }: FoundationsGridProps) {
  const foundations: Foundation[] = [
    {
      name: 'Trust',
      color: CardSystem.foundationColors['Trust'],
      description: 'Building reliability and faith in each other',
    },
    {
      name: 'Safety',
      color: CardSystem.foundationColors['Safety'],
      description: 'Creating a secure emotional environment',
    },
    {
      name: 'Integrity',
      color: CardSystem.foundationColors['Integrity'],
      description: 'Aligning actions with values',
    },
    {
      name: 'Communication',
      color: CardSystem.foundationColors['Communication'],
      description: 'Expressing thoughts and feelings clearly',
    },
    {
      name: 'Honesty',
      color: CardSystem.foundationColors['Honesty'],
      description: 'Being truthful and transparent',
    },
    {
      name: 'Emotional Intelligence',
      color: CardSystem.foundationColors['Emotional Intelligence'],
      description: 'Understanding and managing emotions',
    },
    {
      name: 'Intimacy',
      color: CardSystem.foundationColors['Intimacy'],
      description: 'Deepening emotional and physical closeness',
    },
    {
      name: 'Respect',
      color: CardSystem.foundationColors['Respect'],
      description: 'Honoring each other\'s worth and boundaries',
    },
    {
      name: 'Boundaries',
      color: CardSystem.foundationColors['Boundaries'],
      description: 'Setting healthy limits together',
    },
    {
      name: 'Playfulness',
      color: CardSystem.foundationColors['Playfulness'],
      description: 'Keeping joy and spontaneity alive',
    },
    {
      name: 'Humor',
      color: CardSystem.foundationColors['Humor'],
      description: 'Sharing laughter and lightness',
    },
    {
      name: 'Vision',
      color: CardSystem.foundationColors['Vision'],
      description: 'Building a shared future together',
    },
  ];

  return (
    <section id="foundations" className={`py-20 bg-gray-50 ${className}`}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            12 Foundations for Lasting Love
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Every RelationFlips card is designed around one of 12 essential relationship foundations,
            ensuring comprehensive growth across all areas of your partnership.
          </p>
        </motion.div>

        {/* Foundations Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {foundations.map((foundation, index) => (
            <motion.div
              key={foundation.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
                ease: 'easeOut',
              }}
              whileHover={{ scale: 1.05 }}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer"
            >
              {/* Color Bar */}
              <div
                className="h-2"
                style={{ backgroundColor: foundation.color }}
              />

              {/* Content */}
              <div className="p-6">
                {/* Icon */}
                <div className="flex justify-center mb-4">
                  <div
                    className="p-3 rounded-xl transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${foundation.color}20` }}
                  >
                    <MessageSquareHeart
                      className="w-8 h-8"
                      style={{ color: foundation.color }}
                    />
                  </div>
                </div>

                {/* Foundation Name */}
                <h3
                  className="text-xl font-bold text-center mb-2"
                  style={{ color: foundation.color }}
                >
                  {foundation.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 text-center leading-relaxed">
                  {foundation.description}
                </p>
              </div>

              {/* Hover Effect */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{ backgroundColor: foundation.color }}
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-3 bg-white rounded-full px-8 py-4 shadow-lg">
            <MessageSquareHeart className="w-6 h-6 text-coral-500" />
            <p className="text-gray-700">
              <span className="font-bold text-coral-600">400+ questions</span> across all 12 foundations
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
