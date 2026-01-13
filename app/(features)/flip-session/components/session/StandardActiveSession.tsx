// File: app/(features)/flip-session/components/session/StandardActiveSession.tsx
// Created: 2026-01-13
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Standard Session (20 questions, voting, navigation)
// Purpose: Standard tier FlipSession experience with UniversalFlipCard

'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Loader2, Heart, Meh, X as Skip, ChevronLeft, ChevronRight, AlertCircle, Users } from 'lucide-react';
import { getStandardSessionQuestions, personalizeQuestion, type DatabaseQuestion } from '@/lib/supabase/questions';
import { UniversalFlipCard } from '@/components/universal-flip-card';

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

export const StandardActiveSession: React.FC<StandardActiveSessionProps> = ({
  sessionId,
  participantNames,
  foundations,
  participantCount,
  initialVibe,
  onComplete
}) => {
  const router = useRouter();
  
  const [questions, setQuestions] = useState<DatabaseQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [cardRotation, setCardRotation] = useState(0);
  const [votes, setVotes] = useState<Record<number, VoteType>>({});
  const [isVoting, setIsVoting] = useState(false);

  const progress = ((currentIndex + 1) / QUESTIONS_PER_SESSION) * 100;
  const currentQuestion = questions[currentIndex];
  const currentVote = votes[currentIndex];

  // Load questions
  useEffect(() => {
    async function loadQuestions() {
      setLoading(true);
      setError(null);

      try {
        const questionsData = await getStandardSessionQuestions(
          foundations.length > 0 ? foundations : null,
          initialVibe,
          participantCount,
          QUESTIONS_PER_SESSION
        );

        if (questionsData.length === 0) {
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

  // Auto-flip card after 2 seconds
  useEffect(() => {
    const timer = setTimeout(() => setCardRotation(180), 2000);
    return () => clearTimeout(timer);
  }, [currentIndex]);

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
      setCardRotation(0);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setCardRotation(0);
    }
  };

  const handleExit = () => {
    if (confirm('Exit session? Progress will be saved.')) {
      router.push('/dashboard');
    }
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

      {/* Card */}
      <div className="pt-24 pb-32 px-4">
        <div className="max-w-2xl mx-auto" style={{ aspectRatio: '5/7', maxHeight: '70vh' }}>
          <UniversalFlipCard
            question={getCurrentQuestion()}
            foundation={currentQuestion.foundation}
            vibe={currentQuestion.vibe}
            cardRotation={cardRotation}
            animationState="showing"
            onFlip={() => setCardRotation(prev => prev === 0 ? 180 : 0)}
            className="w-full h-full"
          />
        </div>
      </div>

      {/* Controls */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 pb-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <motion.button onClick={() => handleVote('love')} disabled={isVoting} className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${currentVote === 'love' ? 'bg-primary-500 text-white' : 'bg-white border-2 border-gray-300 text-gray-700 hover:border-primary-500'}`} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Heart className={`w-5 h-5 ${currentVote === 'love' ? 'fill-white' : ''}`} />
              <span>Love</span>
            </motion.button>
            <motion.button onClick={() => handleVote('meh')} disabled={isVoting} className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${currentVote === 'meh' ? 'bg-gray-500 text-white' : 'bg-white border-2 border-gray-300 text-gray-700 hover:border-gray-500'}`} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Meh className="w-5 h-5" />
              <span>Meh</span>
            </motion.button>
            <motion.button onClick={() => handleVote('skip')} disabled={isVoting} className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${currentVote === 'skip' ? 'bg-red-500 text-white' : 'bg-white border-2 border-gray-300 text-gray-700 hover:border-red-500'}`} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Skip className="w-5 h-5" />
              <span>Pass</span>
            </motion.button>
          </div>
          <div className="flex items-center justify-between">
            <button onClick={handlePrevious} disabled={currentIndex === 0} className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${currentIndex === 0 ? 'text-gray-400 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100'}`}>
              <ChevronLeft className="w-5 h-5" />
              <span>Previous</span>
            </button>
            <button onClick={handleNext} className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-gray-700 hover:bg-gray-100 transition-colors">
              <span>Next</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
