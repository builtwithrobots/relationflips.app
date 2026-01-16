// File: app/(features)/flip-session/components/session/StandardActiveSession.tsx
// Created: 2026-01-13
// Version: 1.4.0
// Last Version: 1.3.0
// RelationFlips™ - Standard Session (Simple Card Animation)
// CHANGES: Integrate animation config from admin settings

'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Loader2, Heart, Meh, X as Skip, ChevronLeft, ChevronRight, AlertCircle, Users } from 'lucide-react';
import { personalizeQuestion, type DatabaseQuestion } from '@/lib/utils/question-helpers';
import { useAnimationConfig } from '@/hooks/useAnimationConfig';

const QUESTIONS_PER_SESSION = 20;

interface StandardActiveSessionProps {
  sessionId: string;
  participantNames: string[];
  foundations: string[];
  participantCount: number;
  initialVibe: 'chill' | 'bold' | 'wild';
  onComplete: () => void;
}

type VoteType = 'love' | 'meh' | 'skip' | null;

// Default animation values (used as fallback)
const DEFAULT_FLIP_DURATION = 0.6;
const DEFAULT_REST_DURATION = 2000; // ms before auto-flip

export const StandardActiveSession: React.FC<StandardActiveSessionProps> = ({
  sessionId,
  participantNames,
  foundations,
  participantCount,
  initialVibe,
  onComplete
}) => {
  const router = useRouter();

  // Fetch animation config from admin settings
  const { config: animationConfig, isLoading: configLoading } = useAnimationConfig('standard-session');

  // Animation timing values from config or defaults
  const flipDuration = animationConfig?.flip?.duration ?? DEFAULT_FLIP_DURATION;
  const restDuration = animationConfig?.rest ?? DEFAULT_REST_DURATION;

  // Debug logging - remove in production
  console.log('[StandardSession] Animation values:', {
    flipDuration,
    restDuration,
    configLoading,
    hasConfig: !!animationConfig
  });

  const [questions, setQuestions] = useState<DatabaseQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isFlipped, setIsFlipped] = useState(false);
  const [votes, setVotes] = useState<Record<number, VoteType>>({});
  const [isVoting, setIsVoting] = useState(false);

  const progress = ((currentIndex + 1) / QUESTIONS_PER_SESSION) * 100;
  const currentQuestion = questions[currentIndex];
  const currentVote = votes[currentIndex];

  // Load questions from API
  useEffect(() => {
    async function loadQuestions() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch('/api/questions/standard', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            foundations: foundations.length > 0 ? foundations : null,
            vibe: initialVibe,
            participantCount,
            count: QUESTIONS_PER_SESSION
          })
        });

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.error || 'Failed to load questions');
        }

        const { questions: questionsData } = await response.json();

        if (!questionsData || questionsData.length === 0) {
          throw new Error('No questions found');
        }

        setQuestions(questionsData);
        setLoading(false);
      } catch (err: any) {
        console.error('❌ Failed to load questions:', err);
        setError(err.message || 'Failed to load questions');
        setLoading(false);
      }
    }

    loadQuestions();
  }, [foundations, initialVibe, participantCount]);

  // Auto-flip card after rest duration (from admin config or default)
  useEffect(() => {
    const timer = setTimeout(() => setIsFlipped(true), restDuration);
    return () => clearTimeout(timer);
  }, [currentIndex, restDuration]);

  const getCurrentQuestion = (): string => {
    if (!currentQuestion) return '';
    return personalizeQuestion(currentQuestion.question_text, participantNames);
  };

  const handleVote = async (voteType: VoteType) => {
    if (isVoting) return;
    
    setIsVoting(true);
    setVotes(prev => ({ ...prev, [currentIndex]: voteType }));

    // TODO: Save vote to database
    // await saveQuestionVote(sessionId, currentQuestion.id, voteType);

    setTimeout(() => {
      setIsVoting(false);
      handleNext();
    }, 600);
  };

  const handleNext = () => {
    if (currentIndex >= QUESTIONS_PER_SESSION - 1) {
      router.push('/dashboard');
      onComplete();
    } else {
      setCurrentIndex(prev => prev + 1);
      setIsFlipped(false);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setIsFlipped(false);
    }
  };

  const handleExit = () => {
    if (confirm('Exit session? Progress will be saved.')) {
      router.push('/dashboard');
    }
  };

  const handleFlip = () => {
    setIsFlipped(prev => !prev);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#ffd9c0] via-white to-[#ff6f61]">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
          <Loader2 className="w-16 h-16 mx-auto mb-4 text-primary-500 animate-spin" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Loading Questions</h2>
          <p className="text-gray-600">Preparing your session...</p>
        </motion.div>
      </div>
    );
  }

  if (error || questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#ffd9c0] via-white to-[#ff6f61] p-4">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">
          <AlertCircle className="w-16 h-16 mx-auto mb-4 text-red-500" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Unable to Load Questions</h2>
          <p className="text-gray-600 mb-6">{error || 'No questions available'}</p>
          <button onClick={() => router.push('/dashboard')} className="w-full bg-primary-500 text-white py-3 rounded-xl font-semibold hover:bg-primary-600 transition-colors">
            Return to Dashboard
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#ffd9c0] via-white to-[#ff6f61] relative">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-md z-40 px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Users className="w-5 h-5 text-primary-500" />
            <div>
              <p className="text-sm font-semibold text-gray-900">{participantNames.join(', ')}</p>
              <p className="text-xs text-gray-500">Question {currentIndex + 1} of {QUESTIONS_PER_SESSION}</p>
            </div>
          </div>
          <button onClick={handleExit} className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <Skip className="w-5 h-5" />
          </button>
        </div>
        <div className="max-w-4xl mx-auto mt-2">
          <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
            <motion.div className="h-full bg-gradient-to-r from-primary-500 to-primary-600" initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.5 }} />
          </div>
        </div>
      </div>

      {/* Card with Simple Flip Animation */}
      <div className="pt-24 pb-32 px-4">
        <div className="max-w-2xl mx-auto" style={{ aspectRatio: '5/7', maxHeight: '70vh' }}>
          <motion.div
            className="relative w-full h-full cursor-pointer"
            style={{ perspective: 1000 }}
            onClick={handleFlip}
          >
            <motion.div
              className="relative w-full h-full"
              style={{ transformStyle: 'preserve-3d' }}
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: flipDuration, ease: 'easeInOut' }}
            >
              {/* Front - Logo */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-primary-500 to-primary-600 rounded-3xl shadow-2xl flex items-center justify-center"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <div className="text-center">
                  <h1 className="text-6xl font-bold text-white mb-2">RF</h1>
                  <p className="text-white/90 text-lg">RelationFlips</p>
                </div>
              </div>

              {/* Back - Question */}
              <div
                className="absolute inset-0 bg-white rounded-3xl shadow-2xl p-8 flex items-center justify-center"
                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
              >
                <div className="text-center">
                  <p className="text-2xl md:text-3xl font-semibold text-gray-900 leading-relaxed">
                    {getCurrentQuestion()}
                  </p>
                  <div className="mt-6">
                    <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                      {currentQuestion.foundation}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Controls */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 pb-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <motion.button 
              onClick={() => handleVote('love')} 
              disabled={isVoting} 
              className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${currentVote === 'love' ? 'bg-primary-500 text-white' : 'bg-white border-2 border-gray-300 text-gray-700 hover:border-primary-500'}`} 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
            >
              <Heart className={`w-5 h-5 ${currentVote === 'love' ? 'fill-white' : ''}`} />
              <span>Love</span>
            </motion.button>
            <motion.button 
              onClick={() => handleVote('meh')} 
              disabled={isVoting} 
              className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${currentVote === 'meh' ? 'bg-gray-500 text-white' : 'bg-white border-2 border-gray-300 text-gray-700 hover:border-gray-500'}`} 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
            >
              <Meh className="w-5 h-5" />
              <span>Meh</span>
            </motion.button>
            <motion.button 
              onClick={() => handleVote('skip')} 
              disabled={isVoting} 
              className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${currentVote === 'skip' ? 'bg-red-500 text-white' : 'bg-white border-2 border-gray-300 text-gray-700 hover:border-red-500'}`} 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
            >
              <Skip className="w-5 h-5" />
              <span>Pass</span>
            </motion.button>
          </div>
          <div className="flex items-center justify-between">
            <button 
              onClick={handlePrevious} 
              disabled={currentIndex === 0} 
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${currentIndex === 0 ? 'text-gray-400 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100'}`}
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Previous</span>
            </button>
            <button 
              onClick={handleNext} 
              className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <span>Next</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
