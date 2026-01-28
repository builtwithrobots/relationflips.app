// File: components/landing/FoundationsGrid.tsx
// Created: 2026-01-25
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - 12 Foundations Grid
// CHANGES v2.0.0: Updated icons per design system, mobile tabs by category, updated title
// Purpose: Showcase all 12 relationship foundations with colors

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Shield, ShieldCheck, Target, Compass,
  MessageCircle, Eye, HeartHandshake,
  Heart, Award, Sparkles, Smile, Telescope
} from 'lucide-react';
import { Container } from '@/components/ui/Container';

export interface FoundationsGridProps {
  className?: string;
}

interface Foundation {
  name: string;
  icon: any;
  color: string;
  description: string;
  category: string;
}

const foundations: Foundation[] = [
  // Psychological Safety & Regulation
  {
    name: 'Trust',
    icon: Shield,
    color: '#059669',
    description: 'Building reliability and emotional safety',
    category: 'safety',
  },
  {
    name: 'Safety',
    icon: ShieldCheck,
    color: '#1e3a8a',
    description: 'Creating secure emotional environments',
    category: 'safety',
  },
  {
    name: 'Boundaries',
    icon: Target,
    color: '#7c3aed',
    description: 'Healthy limits and personal space',
    category: 'safety',
  },
  {
    name: 'Integrity',
    icon: Compass,
    color: '#0f766e',
    description: 'Alignment between values and actions',
    category: 'safety',
  },
  // Expression & Connection
  {
    name: 'Communication',
    icon: MessageCircle,
    color: '#ff6f61',
    description: 'Clear, honest, loving dialogue',
    category: 'connection',
  },
  {
    name: 'Honesty',
    icon: Eye,
    color: '#eab308',
    description: 'Authenticity and transparency',
    category: 'connection',
  },
  {
    name: 'Emotional Intelligence',
    icon: HeartHandshake,
    color: '#0891b2',
    description: 'Awareness and regulation of emotions',
    category: 'connection',
  },
  // Intimacy & Bonding
  {
    name: 'Intimacy',
    icon: Heart,
    color: '#ec4899',
    description: 'Deep emotional and physical connection',
    category: 'intimacy',
  },
  {
    name: 'Respect',
    icon: Award,
    color: '#78350f',
    description: 'Honoring differences and individual worth',
    category: 'intimacy',
  },
  // Development & Joy
  {
    name: 'Playfulness',
    icon: Sparkles,
    color: '#e11d48',
    description: 'Maintaining joy and lightness',
    category: 'joy',
  },
  {
    name: 'Humor',
    icon: Smile,
    color: '#84cc16',
    description: 'Using lightness to navigate challenges',
    category: 'joy',
  },
  {
    name: 'Vision',
    icon: Telescope,
    color: '#6366f1',
    description: 'Aligning dreams and future direction',
    category: 'joy',
  },
];

const categories = [
  { key: 'all', label: 'All Foundations', count: 12 },
  { key: 'safety', label: 'Safety & Regulation', count: 4 },
  { key: 'connection', label: 'Expression & Connection', count: 3 },
  { key: 'intimacy', label: 'Intimacy & Bonding', count: 2 },
  { key: 'joy', label: 'Development & Joy', count: 3 },
];

export function FoundationsGrid({ className = '' }: FoundationsGridProps) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredFoundations = activeCategory === 'all'
    ? foundations
    : foundations.filter(f => f.category === activeCategory);

  return (
    <section id="foundations" className={`py-20 bg-gray-50 ${className}`}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            12 Foundations for Lasting Relationships
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Every RelationFlips card is designed around one of 12 essential relationship foundations,
            ensuring comprehensive growth across all areas of your partnership.
          </p>
        </motion.div>

        {/* Category Tabs - Mobile Friendly */}
        <div className="mb-8 overflow-x-auto">
          <div className="flex gap-2 min-w-max md:justify-center px-4 md:px-0">
            {categories.map((category) => (
              <button
                key={category.key}
                onClick={() => setActiveCategory(category.key)}
                className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                  activeCategory === category.key
                    ? 'bg-coral-500 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {category.label} ({category.count})
              </button>
            ))}
          </div>
        </div>

        {/* Foundations Grid */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto"
        >
          {filteredFoundations.map((foundation, index) => (
            <motion.div
              key={foundation.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.3,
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
                    <foundation.icon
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
        </motion.div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-3 bg-white rounded-full px-8 py-4 shadow-lg">
            <Heart className="w-6 h-6 text-coral-500" />
            <p className="text-gray-700">
              <span className="font-bold text-coral-600">1,000+ questions</span> across all 12 foundations
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
