// File: components/landing/ProblemSolution.tsx
// Created: 2026-01-25
// Version: 1.8.4
// Last Version: 1.8.3
// RelationFlips™ - Problem/Solution Section
// CHANGES v1.8.4: Changed InsightEngine™ to Relationship Insight Engine
// Purpose: Articulate the problem RelationFlips solves

'use client';

import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle, Heart } from 'lucide-react';
import { Container } from '@/components/ui/Container';

export interface ProblemSolutionProps {
  className?: string;
}

export function ProblemSolution({ className = '' }: ProblemSolutionProps) {
  const problems = [
    'Conversations feel repetitive or surface-level',
    'Hard to find time for meaningful connection',
    'Unsure how to deepen intimacy and trust',
    'Want to be more intentional but don\'t know where to start',
    'Worried your partner will shut down if you push the conversation too deep',
    'You have great conversations but unsure what patterns or themes are emerging',
  ];

  const solutions = [
    { text: 'Curated questions that spark real conversations' },
    { 
      text: 'Adjust ', 
      boldLink: 'VibeCheck™', 
      text2: ' intensity in real-time to keep both partners engaged',
      scrollTo: 'vibecheck-feature'
    },
    { text: 'Experience anywhere without physical card chaos' },
    { text: 'Guidance across 12 relationship foundations' },
    { text: 'Clear path to deeper connection and growth' },
    { 
      text: '', 
      boldLink: 'Relationship Insight Engine', 
      text2: ' analyzes your sessions and reveals relationship patterns you might miss',
      scrollTo: 'insightengine-feature'
    },
  ];

  const handleScrollClick = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section id="problem" className={`relative py-20 overflow-hidden bg-gray-50 shadow-[0_12px_24px_-6px_rgba(0,0,0,0.06)] ${className}`}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Relationship Growth & Discovery Shouldn't Be Difficult
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Many couples want deeper connection and can struggle with knowing what to talk about and how to make it happen.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* The Problem */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-200"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-red-100 rounded-xl">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">The Challenge</h3>
            </div>

            <ul className="space-y-4">
              {problems.map((problem, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-100 flex items-center justify-center mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-red-500" />
                  </div>
                  <span className="text-gray-700">{problem}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* The Solution */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-br from-coral-50 to-peach-50 rounded-2xl p-8 shadow-lg border-2 border-coral-200"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-coral-500 rounded-xl">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">RelationFlips™</h3>
            </div>

            <ul className="space-y-4">
              {solutions.map((solution, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-coral-500" />
                  </div>
                  <span className="text-gray-700 font-medium">
                    {solution.text}
                    {solution.boldLink && (
                      <motion.button
                        onClick={() => handleScrollClick(solution.scrollTo!)}
                        className="font-bold text-coral-600 hover:text-coral-700 cursor-pointer underline decoration-coral-300 hover:decoration-coral-500 transition-colors inline-flex items-center"
                        animate={{
                          scale: [1, 1.05, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        {solution.boldLink}
                      </motion.button>
                    )}
                    {solution.text2}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
