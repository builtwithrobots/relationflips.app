// File: app/rfadmin/question-mgmt/components/build/results-preview-components/LoadingScreen.tsx
// Created: 2024-12-29
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - AI Generation Loading Screen with Animations
// PURPOSE: Extracted from results-preview.tsx for better maintainability

'use client';

import { useState, useEffect } from 'react';
import { Loader2, Target, Lightbulb, Sparkles, Brain, Palette, MessageCircle, BookOpen, Zap, Moon, FlaskConical } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  questionCount: number;
}

const LOADING_MESSAGES = [
  { icon: Target, text: 'Analyzing your foundation selection...', type: 'progress' },
  { icon: Lightbulb, text: 'Did you know? The average couple only asks 3 deep questions per month', type: 'fact' },
  { icon: Sparkles, text: 'Selecting formulas for perfect conversation flow...', type: 'progress' },
  { icon: Brain, text: 'Fun fact: Questions starting with "Tell me about..." get 2x longer answers', type: 'fact' },
  { icon: Palette, text: 'Calibrating question intensity for your vibe...', type: 'progress' },
  { icon: MessageCircle, text: 'Pro tip: The best questions have no "right" answer', type: 'tip' },
  { icon: BookOpen, text: 'Research shows: Couples who ask deep questions are 67% more likely to stay together', type: 'fact' },
  { icon: Zap, text: 'Reviewing 156 relationship psychology formulas...', type: 'progress' },
  { icon: Moon, text: 'Remember: The best conversations happen after 10pm when defenses are down', type: 'tip' },
  { icon: FlaskConical, text: 'Quality checking character counts for mobile optimization...', type: 'progress' },
  { icon: Sparkles, text: 'Polishing your questions for maximum impact...', type: 'progress' },
  { icon: Target, text: 'Insider tip: Laughter during deep talks increases connection by 40%', type: 'tip' }
];

const LOADING_STAGES = [
  { label: 'Analyzing', progress: 25 },
  { label: 'Generating', progress: 60 },
  { label: 'Polishing', progress: 90 }
];

export function LoadingScreen({ questionCount }: LoadingScreenProps) {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [loadingStage, setLoadingStage] = useState(0);

  // Rotate messages every 5 seconds
  useEffect(() => {
    const messageInterval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 5000);

    return () => clearInterval(messageInterval);
  }, []);

  // Progress through stages
  useEffect(() => {
    const stageInterval = setInterval(() => {
      setLoadingStage((prev) => Math.min(prev + 1, LOADING_STAGES.length - 1));
    }, 10000);

    return () => clearInterval(stageInterval);
  }, []);

  const currentMessage = LOADING_MESSAGES[currentMessageIndex];
  const currentStage = LOADING_STAGES[loadingStage];
  const MessageIcon = currentMessage.icon;

  return (
    <div className="min-h-[600px] flex items-center justify-center p-8 bg-gradient-to-br from-coral-50 to-peach-50">
      <div className="max-w-3xl w-full">
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-12 border border-white/50">
          {/* Animated Spinner with Glow */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="relative"
              >
                <Loader2 className="w-16 h-16 text-coral-500" />
                <div className="absolute inset-0 blur-xl bg-coral-500/30 rounded-full" />
              </motion.div>
            </div>
          </div>

          {/* Stage Indicator */}
          <div className="mb-10">
            <div className="flex justify-center items-center mb-4">
              <div className="flex items-center gap-0">
                {LOADING_STAGES.map((stage, index) => (
                  <div key={stage.label} className="flex items-center">
                    <div className="flex flex-col items-center">
                      <motion.div 
                        className={`flex items-center justify-center w-12 h-12 rounded-full font-bold text-sm transition-all duration-700 ${
                          index <= loadingStage 
                            ? 'bg-coral-500 text-white shadow-lg' 
                            : 'bg-gray-200 text-gray-500'
                        }`}
                        animate={index === loadingStage ? {
                          boxShadow: [
                            '0 0 0 0 rgba(255, 111, 97, 0)',
                            '0 0 0 8px rgba(255, 111, 97, 0.2)',
                            '0 0 0 0 rgba(255, 111, 97, 0)'
                          ]
                        } : {}}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        {index + 1}
                      </motion.div>
                      
                      <span 
                        className={`mt-3 whitespace-nowrap text-sm font-semibold transition-colors duration-700 ${
                          index <= loadingStage ? 'text-coral-600' : 'text-gray-400'
                        }`}
                      >
                        {stage.label}
                      </span>
                    </div>
                    
                    {index < LOADING_STAGES.length - 1 && (
                      <div className="w-24 h-1 mx-4 bg-gray-200 rounded-full overflow-hidden relative" style={{ marginTop: '-28px' }}>
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-coral-500 to-coral-400 rounded-full"
                          initial={{ width: '0%' }}
                          animate={{ width: index < loadingStage ? '100%' : '0%' }}
                          transition={{ duration: 0.7, ease: "easeInOut" }}
                        />
                        {index < loadingStage && (
                          <motion.div
                            className="absolute inset-0 bg-coral-500/30 blur-sm rounded-full"
                            initial={{ width: '0%' }}
                            animate={{ width: '100%' }}
                            transition={{ duration: 0.7 }}
                          />
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2 mt-12">
              <div className="flex justify-between items-center text-sm font-medium text-gray-700 mb-2">
                <span>Progress</span>
                <span className="text-coral-600">{currentStage.progress}%</span>
              </div>
              
              <div className="relative h-3 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full overflow-hidden shadow-inner">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
                
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-coral-500 via-coral-400 to-coral-500 rounded-full shadow-lg"
                  initial={{ width: '0%' }}
                  animate={{ width: `${currentStage.progress}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  style={{
                    boxShadow: '0 0 20px rgba(255, 111, 97, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.3)'
                  }}
                />
                
                <motion.div
                  className="absolute top-0 right-0 w-12 h-full bg-gradient-to-l from-white/60 to-transparent rounded-r-full"
                  initial={{ width: '0%' }}
                  animate={{ width: `${currentStage.progress}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </div>
              
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Start</span>
                <span className="font-medium text-coral-600">In Progress</span>
                <span>Complete</span>
              </div>
            </div>
          </div>

          {/* Rotating Messages */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentMessageIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-8"
            >
              <div className="flex flex-col items-center justify-center gap-4 mb-3">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="flex items-center justify-center w-16 h-16 rounded-full bg-coral-100"
                >
                  <MessageIcon className="w-8 h-8 text-coral-600" />
                </motion.div>
                <p className="text-lg font-medium text-gray-800 max-w-xl">
                  {currentMessage.text}
                </p>
              </div>
              <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide ${
                currentMessage.type === 'fact' ? 'bg-blue-100 text-blue-700' :
                currentMessage.type === 'tip' ? 'bg-purple-100 text-purple-700' :
                'bg-coral-100 text-coral-700'
              }`}>
                {currentMessage.type === 'fact' ? 'Research-Backed' :
                 currentMessage.type === 'tip' ? 'Pro Tip' :
                 'AI Processing'}
              </span>
            </motion.div>
          </AnimatePresence>

          {/* Time Estimate */}
          <div className="text-center pt-6 border-t border-gray-200">
            <p className="text-sm font-semibold text-gray-700 mb-2">
              Generating {questionCount} premium questions with Claude AI
            </p>
            <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
              <div className="flex gap-1">
                <motion.div
                  className="w-1.5 h-1.5 bg-coral-500 rounded-full"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
                />
                <motion.div
                  className="w-1.5 h-1.5 bg-coral-500 rounded-full"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
                />
                <motion.div
                  className="w-1.5 h-1.5 bg-coral-500 rounded-full"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
                />
              </div>
              <span>Typically takes 10-30 seconds</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
