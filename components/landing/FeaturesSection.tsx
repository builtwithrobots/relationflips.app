// File: components/landing/FeaturesSection.tsx
// Created: 2026-01-25
// Version: 1.0.0
// RelationFlips™ - Features Showcase Section
// Purpose: Highlight key features and benefits

'use client';

import { motion } from 'framer-motion';
import {
  MessageSquareHeart,
  Mic,
  BarChart3,
  BookOpen,
  Sparkles,
  Users,
  Calendar,
  Target,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';

export interface FeaturesSectionProps {
  className?: string;
}

interface Feature {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  color: string;
}

export function FeaturesSection({ className = '' }: FeaturesSectionProps) {
  const features: Feature[] = [
    {
      icon: MessageSquareHeart,
      title: 'FlipSession™',
      description: 'Interactive card sessions designed to spark meaningful conversations and deeper connection',
      color: 'coral',
    },
    {
      icon: Mic,
      title: 'Voice Responses',
      description: 'Record your thoughts and feelings with voice notes for authentic, in-the-moment reflections',
      color: 'peach',
    },
    {
      icon: BarChart3,
      title: 'Progress Tracking',
      description: 'Visualize your relationship journey with insights across all 12 foundations',
      color: 'coral',
    },
    {
      icon: BookOpen,
      title: 'Digital Library',
      description: 'Access your complete card collection organized by foundation, vibe, and session history',
      color: 'peach',
    },
    {
      icon: Sparkles,
      title: 'Smart Recommendations',
      description: 'Get personalized card suggestions based on your relationship goals and growth areas',
      color: 'coral',
    },
    {
      icon: Users,
      title: 'Partner Sync',
      description: 'Share sessions and insights with your partner for aligned growth and accountability',
      color: 'peach',
    },
    {
      icon: Calendar,
      title: 'Session Scheduling',
      description: 'Set reminders and create routines to make relationship time a consistent priority',
      color: 'coral',
    },
    {
      icon: Target,
      title: 'Goal Setting',
      description: 'Define relationship milestones and track progress toward your shared vision',
      color: 'peach',
    },
  ];

  return (
    <section id="features" className={`py-20 bg-white ${className}`}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to Grow Together
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            RelationFlips combines thoughtful design with powerful features to create
            a complete relationship growth platform.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isCoralFeature = feature.color === 'coral';

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: 'easeOut',
                }}
                className="group relative"
              >
                {/* Feature Card */}
                <div className="h-full bg-white rounded-2xl p-6 border-2 border-gray-200 hover:border-coral-300 transition-all duration-300 hover:shadow-xl">
                  {/* Icon */}
                  <div className="mb-4">
                    <div
                      className={`inline-flex items-center justify-center w-14 h-14 rounded-xl transition-transform duration-300 group-hover:scale-110 ${
                        isCoralFeature
                          ? 'bg-gradient-to-br from-coral-100 to-coral-200'
                          : 'bg-gradient-to-br from-peach-100 to-peach-200'
                      }`}
                    >
                      <Icon
                        className={`w-7 h-7 ${
                          isCoralFeature ? 'text-coral-600' : 'text-peach-600'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="inline-block bg-gradient-to-r from-coral-50 to-peach-50 rounded-2xl p-8 max-w-3xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              More Features Coming Soon
            </h3>
            <p className="text-gray-600 mb-6">
              We're constantly adding new features based on user feedback. Join the waitlist
              to get early access and help shape the future of RelationFlips.
            </p>
            <button
              onClick={() => {
                document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 rounded-xl hover:from-coral-600 hover:to-coral-700 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
            >
              Join the Waitlist
            </button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
