// File: app/(features)/flip-session/components/session/JournalActiveSession.tsx
// Created: 2024-12-13
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - FlipJournal Solo Session with Self-Reflection Insights
// Purpose: Solo journaling experience with 3-5 questions, text/voice responses, AI insights

'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { 
  Loader2,
  MessageSquareHeart,
  Snowflake,
  Zap,
  Flame,
  X
} from 'lucide-react';
import { QuestionsService } from '@/lib/supabase/questions';
import { savePlusResponse } from '@/lib/plus-session-manager';
import { useSessionContext } from '../../lib/session-context';
import { useUser } from '@clerk/nextjs';
import { AnimatedBackground } from '@/components/backgrounds/AnimatedBackground';
import { VoiceRecorder } from '../plus/VoiceRecorder';
import { TextResponseInput } from '../plus/TextResponseInput';
import type { VibeLevel } from '../../types';
import type { DatabaseQuestion } from '../../lib/session-context';
import type { PlusResponse } from '../../types/plus-types';

// FlipJournal configuration
const JOURNAL_QUESTIONS_PER_SESSION = 5; // 3-5 questions (starting with 5)

type CardState = 'hidden' | 'entering' | 'front' | 'flipping-to-back' | 'back' | 'discarding';
type ResponseMode = 'voice' | 'text' | null;

interface DiscardedCard {
  id: string;
  foundation: string;
  vibe: string;
  discardOffset: {
    x: number;
    y: number;
    rotation: number;
  };
}

interface JournalActiveSessionProps {
  sessionId: string;
  onComplete: () => void;
}

const foundationColors: Record<string, string> = {
  trust: '#059669',
  safety: '#1e3a8a',
  boundaries: '#7c3aed',
  communication: '#ff6f61',
  respect: '#78350f',
  intimacy: '#ec4899',
  playfulness: '#e11d48',
  humor: '#84cc16',
  vision: '#6366f1',
  honesty: '#eab308',
  emotional_intelligence: '#0891b2',
  integrity: '#0f766e',
  universal: '#ff6f61',
  general: '#ff6f61'
};

const vibeConfig = {
  chill: { icon: Snowflake, label: 'Chill', color: 'bg-blue-500' },
  bold: { icon: Zap, label: 'Bold', color: 'bg-amber-500' },
  wild: { icon: Flame, label: 'Wild', color: 'bg-red-500' }
};

const montserratFont = {
  fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
  fontWeight: 800
};

const sweetBellyFont = {
  fontFamily: "cursive",
  fontWeight: 400
};

export const JournalActiveSession: React.FC<JournalActiveSessionProps> = ({
  sessionId,
  onComplete
}) => {
  const router = useRouter();
  const { user } = useUser();
  const { session, endSession, getPersonalizedQuestion } = useSessionContext();

  const [questions, setQuestions] = useState<DatabaseQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Progress state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState<Record<number, string>>({});
  
  // Card animation state
  const [cardState, setCardState] = useState<CardState>('hidden');
  const [usedCards, setUsedCards] = useState<DiscardedCard[]>([]);
  
  // Response mode
  const [responseMode, setResponseMode] = useState<ResponseMode>(null);

  const currentVibe = session.currentVibe || 'chill';
  const participants = [{ id: 'self', name: 'You' }]; // Solo participant

  // Load questions
  useEffect(() => {
    async function loadQuestions() {
      if (!session?.sessionData) return;

      setLoading(true);
      setError(null);

      try {
        const foundation = session.sessionData.foundation === 'universal' 
          ? null 
          : session.sessionData.foundation;

        const rawQuestions = await QuestionsService.getSessionQuestions(
          foundation || null,
          currentVibe,
          1, // Solo session
          JOURNAL_QUESTIONS_PER_SESSION
        );

        if (rawQuestions.length === 0) {
          throw new Error('No questions found');
        }

        setQuestions(rawQuestions);
        setLoading(false);
      } catch (error: any) {
        console.error('Failed to load questions:', error);
        setError(error.message || 'Failed to load questions');
        setLoading(false);
      }
    }

    loadQuestions();
  }, [session?.sessionData, currentVibe]);

  // Start card animation when questions load
  useEffect(() => {
    if (loading || questions.length === 0) return;
    
    setCardState('entering');
    const timer = setTimeout(() => setCardState('front'), 600);
    return () => clearTimeout(timer);
  }, [loading, questions.length]);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / JOURNAL_QUESTIONS_PER_SESSION) * 100;

  const getDisplayQuestion = (): string => {
    if (!currentQuestion) return '';
    return getPersonalizedQuestion(currentQuestion);
  };

  const getFoundationColor = (foundation?: string) => {
    if (!foundation) return foundationColors.universal;
    const normalized = foundation.toLowerCase().trim();
    return foundationColors[normalized] || foundationColors.universal;
  };

  const handleResponseComplete = async (response: PlusResponse) => {
    // Extract response text based on response method
    const responseText = response.response_method === 'voice' 
      ? (response.transcription || '')
      : (response.text_response || '');

    // Save to database with session_type 'journal'
    await savePlusResponse(
      sessionId,
      currentQuestionIndex + 1,
      getDisplayQuestion(),
      {
        responseType: response.response_method,
        responseText,
        foundation: currentQuestion.foundation,
        responderRole: 'self' // Journal is always self
      }
    );

    // Store in local state
    setResponses(prev => ({
      ...prev,
      [currentQuestionIndex]: responseText
    }));

    // Advance to next question
    advanceToNextQuestion();
  };

  const advanceToNextQuestion = () => {
    setResponseMode(null);
    
    if (currentQuestionIndex >= JOURNAL_QUESTIONS_PER_SESSION - 1) {
      // Session complete - generate insights
      completeSession();
      return;
    }

    // Discard current card
    const randomX = (Math.random() - 0.5) * 60;
    const randomY = Math.random() * 20 - 10;
    const randomRotation = (Math.random() - 0.5) * 20;

    setUsedCards(prev => [...prev, {
      id: currentQuestion.id,
      foundation: currentQuestion.foundation || 'universal',
      vibe: currentVibe,
      discardOffset: {
        x: randomX,
        y: randomY,
        rotation: randomRotation
      }
    }]);

    setCardState('discarding');
    
    setTimeout(() => {
      setCurrentQuestionIndex(prev => prev + 1);
      setCardState('entering');
      setTimeout(() => setCardState('front'), 600);
    }, 800);
  };

  const completeSession = async () => {
    console.log('📓 Journal session complete, generating insights...');
    
    // Mark session as complete in database
    const { supabase } = await import('@/lib/supabase/client');
    await supabase
      .from('plus_sessions')
      .update({
        session_status: 'completed',
        completed_at: new Date().toISOString(),
        questions_answered: JOURNAL_QUESTIONS_PER_SESSION
      })
      .eq('id', sessionId);

    // Redirect to insights page
    onComplete();
  };

  const handleExit = () => {
    endSession();
    router.push('/dashboard');
  };

  if (loading) {
    return (
      <AnimatedBackground variant="coral-peach" intensity="moderate" particles="subtle">
        <div className="min-h-screen flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <Loader2 className="w-16 h-16 mx-auto mb-4 text-[#2d7d7d] animate-spin" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Preparing Your Journal
            </h2>
            <p className="text-gray-600">
              Loading reflection prompts...
            </p>
          </motion.div>
        </div>
      </AnimatedBackground>
    );
  }

  if (error) {
    return (
      <AnimatedBackground variant="coral-peach" intensity="moderate" particles="subtle">
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <X className="w-8 h-8 text-red-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Oops!</h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <button
              onClick={handleExit}
              className="px-6 py-3 bg-[#ff6f61] hover:bg-[#ff5548] text-white font-semibold rounded-xl transition-colors"
            >
              Return to Dashboard
            </button>
          </div>
        </div>
      </AnimatedBackground>
    );
  }

  if (!currentQuestion) {
    return (
      <AnimatedBackground variant="coral-peach" intensity="moderate" particles="subtle">
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="w-16 h-16 text-[#2d7d7d] animate-spin" />
        </div>
      </AnimatedBackground>
    );
  }

  const VibeIcon = vibeConfig[currentVibe].icon;

  return (
    <AnimatedBackground variant="coral-peach" intensity="moderate" particles="subtle">
      <div className="min-h-screen pb-32">
        {/* Header */}
        <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MessageSquareHeart className="w-6 h-6 text-[#ff6f61]" />
                <div>
                  <h1 className="text-lg font-bold text-gray-900">FlipJournal</h1>
                  <p className="text-xs text-gray-500">Personal Reflection</p>
                </div>
              </div>

              <button
                onClick={handleExit}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Exit session"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="mt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-gray-600">
                  Question {currentQuestionIndex + 1} of {JOURNAL_QUESTIONS_PER_SESSION}
                </span>
                <div className="flex items-center gap-1.5">
                  <VibeIcon className={`w-4 h-4 ${vibeConfig[currentVibe].color.replace('bg-', 'text-')}`} />
                  <span className="text-xs font-medium text-gray-600 capitalize">
                    {currentVibe}
                  </span>
                </div>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#ff6f61] to-[#ff8a73]"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Card Display Area */}
        <div className="relative w-full mx-auto px-4 sm:px-6 pt-8 pb-3">
          <div
            className="relative mx-auto"
            style={{ 
              width: '360px',
              height: '504px',
              maxWidth: 'calc(100vw - 2rem)'
            }}
          >
            {/* Main Question Card */}
            <motion.div
              key={`card-${currentQuestionIndex}`}
              className="absolute inset-0 w-full h-full"
              style={{ zIndex: 10, perspective: '1500px' }}
              initial={{ opacity: 1, y: cardState === 'entering' ? -100 : 0 }}
              animate={{ opacity: 1, y: cardState === 'discarding' ? 600 : 0 }}
              transition={{
                y: { duration: cardState === 'discarding' ? 0.65 : 0.6, ease: [0.34, 0, 0.84, 1] }
              }}
            >
              <motion.div
                className="relative w-full h-full"
                style={{ transformStyle: 'preserve-3d' }}
                initial={{ rotateY: 180 }}
                animate={{
                  rotateY: cardState === 'entering' || cardState === 'back' || cardState === 'discarding' ? 180 : 0
                }}
                transition={{ rotateY: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } }}
              >
                {/* FRONT */}
                <div className="absolute inset-0 w-full h-full bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200"
                  style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'rotateY(0deg)' }}>
                  <div className="h-3" style={{ backgroundColor: getFoundationColor(currentQuestion.foundation) }} />
                  
                  <div className="flex flex-col h-full p-8">
                    <div className="flex-shrink-0 mb-6">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs uppercase tracking-wide font-semibold"
                          style={{ color: getFoundationColor(currentQuestion.foundation) }}>
                          {currentQuestion.foundation?.replace('_', ' ')}
                        </span>
                        <span className="text-xs text-gray-500 uppercase tracking-wide">
                          {currentVibe} vibe
                        </span>
                      </div>
                      
                      <h2 className="text-2xl font-bold text-gray-900 leading-tight">
                        {getDisplayQuestion()}
                      </h2>
                    </div>
                    
                    <div className="flex-grow"></div>
                    
                    <div className="flex items-center justify-center gap-1 py-3">
                      <MessageSquareHeart className="w-4 h-4 text-gray-300" />
                      <p className="text-xs text-gray-300">FlipJournal™</p>
                    </div>
                  </div>
                </div>

                {/* BACK */}
                <div className="absolute inset-0 w-full h-full rounded-2xl shadow-2xl flex flex-col items-center justify-between p-8"
                  style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'rotateY(180deg)', 
                    backgroundColor: getFoundationColor(currentQuestion.foundation) }}>
                  <div></div>
                  <div className="flex flex-col items-center">
                    <div className="flex justify-center mb-4">
                      <MessageSquareHeart className="w-12 h-12 text-white" strokeWidth={2} />
                    </div>
                    <div className="inline-block">
                      <h3 className="text-3xl text-white uppercase tracking-wider text-center mb-2"
                        style={montserratFont}>
                        {(() => {
                          const displayName = (currentQuestion.foundation || 'universal').replace(/_/g, ' ');
                          const words = displayName.split(' ');
                          if (words.length > 1) {
                            return <>{words[0]}<br />{words.slice(1).join(' ')}</>;
                          }
                          return displayName;
                        })()}
                      </h3>
                      <p className="text-4xl text-white font-normal text-right" 
                        style={{...sweetBellyFont, textShadow: '0 2px 8px rgba(0,0,0,0.15)'}}>
                        {currentVibe}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-center gap-1 pb-4">
                    <MessageSquareHeart className="w-4 h-4 text-white/60" />
                    <p className="text-xs text-white/60">FlipJournal™</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Discard Pile */}
            <div className="absolute left-0 right-0 top-0 w-full h-full pointer-events-none" style={{ zIndex: -1 }}>
              {usedCards.map((usedCard, index) => {
                const stackPosition = usedCards.length - 1 - index;
                const cardOpacity = Math.max(0.85, 1 - stackPosition * 0.08);
                const isNewestCard = index === usedCards.length - 1;
                
                return (
                  <motion.div
                    key={`discard-${usedCard.id}-${index}`}
                    className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden"
                    initial={{ x: 0, y: -100, opacity: 0, rotateY: 180, rotateZ: -15, scale: 1.05 }}
                    animate={{ 
                      y: stackPosition * 4 + (usedCard.discardOffset?.y || 0),
                      x: usedCard.discardOffset?.x || 0,
                      opacity: cardOpacity,
                      rotateY: 180,
                      rotateZ: usedCard.discardOffset?.rotation || 0,
                      scale: 1 - stackPosition * 0.015
                    }}
                    transition={isNewestCard ? {
                      y: { type: 'tween', duration: 0.65, ease: [0.34, 0, 0.84, 1] },
                      x: { type: 'spring', stiffness: 120, damping: 15, mass: 0.8 },
                      rotateZ: { type: 'spring', stiffness: 100, damping: 12, mass: 1 },
                      rotateY: { duration: 0.4, ease: 'easeOut' },
                      scale: { type: 'spring', stiffness: 180, damping: 15, mass: 0.6 },
                      opacity: { duration: 0.3, ease: 'easeOut' }
                    } : {
                      type: 'spring', stiffness: 150, damping: 18, mass: 0.5, delay: stackPosition * 0.02
                    }}
                    style={{ 
                      aspectRatio: '5 / 7', 
                      backgroundColor: getFoundationColor(usedCard.foundation), 
                      zIndex: index,
                      boxShadow: isNewestCard ? '0 25px 50px -12px rgba(0, 0, 0, 0.35)' : '0 10px 20px -5px rgba(0, 0, 0, 0.25)'
                    }}
                  >
                    <div className="absolute inset-0 bg-gray-600/30"></div>
                    <div className="absolute inset-0 flex flex-col items-center justify-between p-8" style={{ transform: 'scaleX(-1)' }}>
                      <div></div>
                      <div className="flex flex-col items-center">
                        <div className="flex justify-center mb-3">
                          <MessageSquareHeart className="w-10 h-10 text-white/90" strokeWidth={2} />
                        </div>
                        <div className="inline-block">
                          <h3 className="text-2xl text-white/90 uppercase tracking-wider text-center mb-2" style={montserratFont}>
                            {(() => {
                              const displayName = usedCard.foundation.replace(/_/g, ' ');
                              const words = displayName.split(' ');
                              if (words.length > 1) {
                                return <>{words[0]}<br />{words.slice(1).join(' ')}</>;
                              }
                              return displayName;
                            })()}
                          </h3>
                          <p className="text-3xl text-white/80 text-right" style={sweetBellyFont}>
                            {usedCard.vibe}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-center gap-1 pb-4">
                        <MessageSquareHeart className="w-4 h-4 text-white/50" />
                        <p className="text-xs text-white/50">FlipJournal™</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Response Interface */}
        <div className="w-full px-4 mt-8" style={{ maxWidth: 'min(720px, 90vw)', margin: '0 auto', marginTop: '2rem', marginBottom: '6rem' }}>
          {!responseMode ? (
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">
                How would you like to respond?
              </h3>
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  onClick={() => setResponseMode('voice')}
                  className="flex-1 flex items-center justify-center gap-3 py-6 bg-gradient-to-r from-coral to-[#ff8a73] hover:from-[#ff8a73] hover:to-coral text-white rounded-xl shadow-md hover:shadow-lg transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Flame className="w-6 h-6" />
                  <span className="font-semibold text-lg">Voice Response</span>
                </motion.button>

                <motion.button
                  onClick={() => setResponseMode('text')}
                  className="flex-1 flex items-center justify-center gap-3 py-6 bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-300 hover:border-coral rounded-xl shadow-md hover:shadow-lg transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <MessageSquareHeart className="w-6 h-6" />
                  <span className="font-semibold text-lg">Text Response</span>
                </motion.button>
              </div>
            </div>
          ) : responseMode === 'voice' ? (
            <VoiceRecorder
              sessionId={sessionId}
              questionNumber={currentQuestionIndex + 1}
              questionText={getDisplayQuestion()}
              onComplete={handleResponseComplete}
              onError={(error) => console.error('Voice error:', error)}
            />
          ) : (
            <TextResponseInput
              sessionId={sessionId}
              questionNumber={currentQuestionIndex + 1}
              questionText={getDisplayQuestion()}
              onComplete={handleResponseComplete}
              onError={(error) => console.error('Text error:', error)}
            />
          )}
        </div>
      </div>
    </AnimatedBackground>
  );
};
