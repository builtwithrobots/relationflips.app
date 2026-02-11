// File: components/landing/ComparisonSection.tsx
// Created: 2026-01-25
// Version: 2.7.1
// Last Version: 2.7.0
// RelationFlips™ - Comparison Section
// CHANGES v2.7.1:
// - All features now bold
// - VibeCheck™ and Relationship Insight Engine coral and pulsing when linked to
// - Renamed InsightEngine™ to Relationship Insight Engine
// - Life Stage Packs shows checkmark for Traditional Cards
// - Removed "Personalized session based insights" row

'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { InfoPopover } from '@/components/ui/InfoPopover';

export interface ComparisonSectionProps {
  className?: string;
}

interface ComparisonRow {
  feature: string;
  description: string;
  traditional: boolean;
  relationflips: boolean;
  highlight?: boolean;
  id?: string;
}

// Feature descriptions for info popovers
const FEATURE_DESCRIPTIONS: Record<string, string> = {
  'Hundreds of curated questions': 'Over 1,500 psychology-backed questions crafted by relationship experts, covering 12 essential foundations from Trust to Emotional Intelligence.',
  'VibeCheck™': 'Our flagship feature lets you control conversation intensity with three vibes: Chill (ease in gently), Bold (dive deeper), or Wild (go all-in). Perfect for matching your mood and comfort level.',
  'Life Stage Packs': 'Specialized question collections tailored to your relationship phase—Engagement Period, Early Marriage, Nurturing Family. Get questions that match exactly where you are in your journey.',
  'Session based recipe selection': 'Build custom conversation sessions by choosing which foundations matter most right now. Focus on Trust and Communication one night, explore Intimacy and Vision the next.',
  'Track your progress over time': 'Watch your relationship grow with analytics tracking which foundations you explore, conversation frequency, and patterns over weeks and months.',
  'Relationship Insight Engine': 'Sophisticated AI-powered relationship intelligence that analyzes your FlipSession™ conversations to reveal patterns, strengths, and growth opportunities. Get personalized insights after each session and trends over time. It\'s like having a relationship coach in your pocket.',
  'Always accessible on your phone': 'Your entire relationship toolkit lives in your pocket. Start conversations spontaneously whether you\'re at home, on a date, or traveling together.',
  'Regular content updates': 'Fresh questions added monthly based on latest relationship research, user feedback, and seasonal themes. Your deck evolves as relationships do.',
  'Speech-To-Text': 'Capture authentic responses without breaking eye contact. Speak naturally and we\'ll transcribe—perfect for deeper conversations where writing disrupts connection.',
  'Private & secure': 'End-to-end encryption protects your conversations. Your intimate discussions stay between you and your partner, never sold or shared.',
};

export function ComparisonSection({ className = '' }: ComparisonSectionProps) {
  const [highlightVibeCheck, setHighlightVibeCheck] = useState(false);
  const [highlightInsightEngine, setHighlightInsightEngine] = useState(false);

  // Listen for scroll events to featured rows
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.id === 'vibecheck-feature') {
              setHighlightVibeCheck(true);
              setTimeout(() => setHighlightVibeCheck(false), 3000);
            }
            if (entry.target.id === 'insightengine-feature') {
              setHighlightInsightEngine(true);
              setTimeout(() => setHighlightInsightEngine(false), 3000);
            }
          }
        });
      },
      {
        threshold: 0.5,
        rootMargin: '-100px 0px -100px 0px'
      }
    );

    const vibeCheckElement = document.getElementById('vibecheck-feature');
    const insightEngineElement = document.getElementById('insightengine-feature');
    
    if (vibeCheckElement) observer.observe(vibeCheckElement);
    if (insightEngineElement) observer.observe(insightEngineElement);

    return () => {
      if (vibeCheckElement) observer.unobserve(vibeCheckElement);
      if (insightEngineElement) observer.unobserve(insightEngineElement);
    };
  }, []);

  const comparisons: ComparisonRow[] = [
    { 
      feature: 'Hundreds of curated questions',
      description: FEATURE_DESCRIPTIONS['Hundreds of curated questions'],
      traditional: true, 
      relationflips: true 
    },
    { 
      feature: 'VibeCheck™',
      description: FEATURE_DESCRIPTIONS['VibeCheck™'],
      traditional: false, 
      relationflips: true, 
      highlight: true,
      id: 'vibecheck-feature'
    },
    { 
      feature: 'Life Stage Packs',
      description: FEATURE_DESCRIPTIONS['Life Stage Packs'],
      traditional: true, 
      relationflips: true, 
      highlight: true 
    },
    { 
      feature: 'Session based recipe selection',
      description: FEATURE_DESCRIPTIONS['Session based recipe selection'],
      traditional: false, 
      relationflips: true, 
      highlight: true 
    },
    { 
      feature: 'Track your progress over time',
      description: FEATURE_DESCRIPTIONS['Track your progress over time'],
      traditional: false, 
      relationflips: true, 
      highlight: true 
    },
    { 
      feature: 'Relationship Insight Engine',
      description: FEATURE_DESCRIPTIONS['Relationship Insight Engine'],
      traditional: false, 
      relationflips: true, 
      highlight: true,
      id: 'insightengine-feature'
    },
    { 
      feature: 'Always accessible on your phone',
      description: FEATURE_DESCRIPTIONS['Always accessible on your phone'],
      traditional: false, 
      relationflips: true 
    },
    { 
      feature: 'Regular content updates',
      description: FEATURE_DESCRIPTIONS['Regular content updates'],
      traditional: false, 
      relationflips: true, 
      highlight: true 
    },
    { 
      feature: 'Speech-To-Text',
      description: FEATURE_DESCRIPTIONS['Speech-To-Text'],
      traditional: false, 
      relationflips: true, 
      highlight: true 
    },
    { 
      feature: 'Private & secure',
      description: FEATURE_DESCRIPTIONS['Private & secure'],
      traditional: true, 
      relationflips: true 
    },
  ];

  return (
    <section id="comparison" className={`relative py-20 overflow-hidden shadow-[0_12px_24px_-6px_rgba(0,0,0,0.06)] ${className}`}>
      {/* Animated Coral/Peach Background - Same as Hero at 40% opacity */}
      <div className="absolute inset-0 relationflips-bg-coral-peach-animated opacity-40 -z-10" />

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
            We love traditional card decks, but digital brings more to your experience. An evolving companion for your relationship journey, and a whole lot more.
          </p>
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-2xl shadow-xl border-2 border-gray-200 overflow-visible">
            {/* Desktop Table Header - Hidden on Mobile */}
            <div className="hidden md:grid sticky top-0 z-10 grid-cols-3 gap-4 bg-gray-50 p-6 border-b-2 border-gray-200">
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

            {/* Mobile: Stacked Cards Layout */}
            <div className="md:hidden divide-y divide-gray-200 overflow-visible">
              {comparisons.map((row, index) => {
                const isPulsing = row.id === 'vibecheck-feature' || row.id === 'insightengine-feature';
                const isHighlighted =
                  (row.id === 'vibecheck-feature' && highlightVibeCheck) ||
                  (row.id === 'insightengine-feature' && highlightInsightEngine);

                return (
                  <div
                    key={index}
                    id={row.id}
                    className={`p-4 ${
                      row.highlight ? 'bg-coral-50/50' : ''
                    } relative transition-all duration-300`}
                  >
                    {/* Feature Name with Info */}
                    <div className="flex items-center justify-between mb-3">
                      <motion.span
                        className={`font-bold text-sm ${
                          isHighlighted ? 'text-coral-600' : 'text-gray-700'
                        }`}
                        animate={isHighlighted && isPulsing ? {
                          scale: [1, 1.05, 1],
                        } : {}}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        {row.feature}
                      </motion.span>
                      <InfoPopover content={row.description} />
                    </div>

                    {/* Comparison Grid */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex flex-col items-center justify-center py-2 px-3 bg-gray-50 rounded-lg">
                        <span className="text-xs font-medium text-gray-500 mb-1">Traditional</span>
                        {row.traditional ? (
                          <Check className="w-5 h-5 text-gray-400" />
                        ) : (
                          <X className="w-5 h-5 text-gray-300" />
                        )}
                      </div>
                      <div className="flex flex-col items-center justify-center py-2 px-3 bg-coral-50 rounded-lg">
                        <span className="text-xs font-semibold text-coral-600 mb-1">RelationFlips™</span>
                        {row.relationflips ? (
                          <Check className="w-5 h-5 text-coral-500" />
                        ) : (
                          <X className="w-5 h-5 text-gray-300" />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop: Table Rows - All features bold, coral pulsing for highlighted */}
            <div className="hidden md:block divide-y divide-gray-200 overflow-visible">
              {comparisons.map((row, index) => {
                const isPulsing = row.id === 'vibecheck-feature' || row.id === 'insightengine-feature';
                const isHighlighted =
                  (row.id === 'vibecheck-feature' && highlightVibeCheck) ||
                  (row.id === 'insightengine-feature' && highlightInsightEngine);

                return (
                  <div
                    key={index}
                    id={row.id}
                    className={`grid grid-cols-3 gap-4 p-6 ${
                      row.highlight ? 'bg-coral-50/50' : ''
                    } relative transition-all duration-300`}
                  >
                    <div className="flex items-center relative">
                      <motion.span
                        className={`font-bold ${
                          isHighlighted ? 'text-coral-600' : 'text-gray-700'
                        }`}
                        animate={isHighlighted && isPulsing ? {
                          scale: [1, 1.05, 1],
                        } : {}}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        {row.feature}
                      </motion.span>
                      <InfoPopover content={row.description} />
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
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
