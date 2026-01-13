// File: app/(features)/flip-session/components/session/PlusActiveSession.tsx
// Created: 2026-01-13
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Plus Session with 2-4 Player Support & Random Turn Order
// Purpose: Complete Plus session flow with card animations, privacy screens, voice/text

'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Loader2, Users, AlertCircle, X } from 'lucide-react';
import { getPlusSessionQuestions, personalizeQuestion, type DatabaseQuestion } from '@/lib/supabase/questions';
import { savePlusResponse, updatePlusSessionProgress } from '@/lib/plus-session-manager';
import { UniversalFlipCard } from '@/components/universal-flip-card';
import { PrivacyTransition } from '../plus/PrivacyTransition';
import { VoiceRecorder } from '../plus/VoiceRecorder';
import { TextResponseInput } from '../plus/TextResponseInput';
import type { PlusResponse } from '../../types/plus-types';

const QUESTIONS_PER_SESSION = 3; // TODO: Make configurable (3-5)

interface PlusActiveSessionProps {
  sessionId: string;
  participantNames: string[];
  foundations: string[];
  initialVibe: 'chill' | 'bold' | 'wild';
  onComplete: () => void;
}

type ResponseMode = 'voice' | 'text' | null;
type SessionPhase = 
  | 'loading'
  | 'showing-question'
  | 'selecting-mode'
  | 'recording-response'
  | 'privacy-transition'
  | 'complete';

export const PlusActiveSession: React.FC<PlusActiveSessionProps> = ({
  sessionId,
  participantNames,
  foundations,
  initialVibe,
  onComplete
}) => {
  const router = useRouter();
  
  // Question management
  const [questions, setQuestions] = useState<DatabaseQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Participant turn management
  const [currentRoundParticipants, setCurrentRoundParticipants] = useState<string[]>([]);
  const [currentParticipantIndex, setCurrentParticipantIndex] = useState(0);
  const [totalResponses, setTotalResponses] = useState(0);
  
  // UI state
  const [sessionPhase, setSessionPhase] = useState<SessionPhase>('loading');
  const [responseMode, setResponseMode] = useState<ResponseMode>(null);
  const [cardRotation, setCardRotation] = useState(0);

  const currentVibe = initialVibe;
  const totalQuestionsInSession = QUESTIONS_PER_SESSION;
  const totalExpectedResponses = QUESTIONS_PER_SESSION * participantNames.length;
  const progress = (totalResponses / totalExpectedResponses) * 100;

  // Load questions on mount
  useEffect(() => {
    async function loadQuestions() {
      setLoading(true);
      setError(null);

      try {
        const questionsData = await getPlusSessionQuestions(
          foundations.length > 0 ? foundations : null,
          currentVibe,
          QUESTIONS_PER_SESSION
        );

        if (questionsData.length === 0) {
          throw new Error('No questions found for selected criteria');
        }

        setQuestions(questionsData);
        
        // Shuffle participants for first round
        setCurrentRoundParticipants(shuffleArray([...participantNames]));
        
        setLoading(false);
        setSessionPhase('showing-question');
      } catch (err: any) {
        console.error('❌ Failed to load questions:', err);
        setError(err.message || 'Failed to load questions');
        setLoading(false);
      }
    }

    loadQuestions();
  }, [foundations, currentVibe, participantNames]);

  // Auto-flip card to back after 2 seconds
  useEffect(() => {
    if (sessionPhase === 'showing-question') {
      const timer = setTimeout(() => {
        setCardRotation(180);
        setTimeout(() => setSessionPhase('selecting-mode'), 600);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [sessionPhase]);

  // Helper: Shuffle array
  function shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  // Get current question with personalization
  const getCurrentQuestion = (): string => {
    if (!questions[currentQuestionIndex]) return '';
    return personalizeQuestion(
      questions[currentQuestionIndex].question_text,
      participantNames
    );
  };

  // Handle response completion
  const handleResponseComplete = async (response: PlusResponse) => {
    const currentParticipant = currentRoundParticipants[currentParticipantIndex];
    const participantRole = `P${participantNames.indexOf(currentParticipant) + 1}`;

    // Save to database
    await savePlusResponse(
      sessionId,
      currentQuestionIndex + 1,
      getCurrentQuestion(),
      {
        responseType: response.response_method,
        responseText: response.response_method === 'voice' 
          ? (response.transcription || '')
          : (response.text_response || ''),
        foundation: questions[currentQuestionIndex].foundation,
        responderRole: participantRole
      }
    );

    const newTotalResponses = totalResponses + 1;
    setTotalResponses(newTotalResponses);

    // Update session progress
    await updatePlusSessionProgress(sessionId);

    // Check if this participant was last for this question
    const isLastParticipant = currentParticipantIndex === currentRoundParticipants.length - 1;

    if (isLastParticipant) {
      // All participants answered this question
      const isLastQuestion = currentQuestionIndex === QUESTIONS_PER_SESSION - 1;

      if (isLastQuestion) {
        // Session complete
        setSessionPhase('complete');
        setTimeout(() => {
          router.push(`/insights/${sessionId}`);
          onComplete();
        }, 2000);
      } else {
        // Move to next question
        setCurrentQuestionIndex(prev => prev + 1);
        setCurrentParticipantIndex(0);
        // Shuffle participants for next round
        setCurrentRoundParticipants(shuffleArray([...participantNames]));
        setCardRotation(0);
        setSessionPhase('showing-question');
        setResponseMode(null);
      }
    } else {
      // Move to next participant
      setCurrentParticipantIndex(prev => prev + 1);
      setSessionPhase('privacy-transition');
      setResponseMode(null);
    }
  };

  // Privacy transition complete
  const handlePrivacyComplete = () => {
    setCardRotation(0);
    setSessionPhase('showing-question');
  };

  // Exit session
  const handleExit = () => {
    if (confirm('Are you sure you want to exit? Progress will be saved.')) {
      router.push('/dashboard');
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#ffd9c0] via-white to-[#ff6f61]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <Loader2 className="w-16 h-16 mx-auto mb-4 text-primary-500 animate-spin" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Loading Your Questions
          </h2>
          <p className="text-gray-600">Preparing your Plus session...</p>
        </motion.div>
      </div>
    );
  }

  // Error state
  if (error || questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#ffd9c0] via-white to-[#ff6f61] p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center"
        >
          <AlertCircle className="w-16 h-16 mx-auto mb-4 text-red-500" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Unable to Load Questions
          </h2>
          <p className="text-gray-600 mb-6">{error || 'No questions available'}</p>
          <button
            onClick={() => router.push('/dashboard')}
            className="w-full bg-primary-500 text-white py-3 rounded-xl font-semibold hover:bg-primary-600 transition-colors"
          >
            Return to Dashboard
          </button>
        </motion.div>
      </div>
    );
  }

  const currentParticipant = currentRoundParticipants[currentParticipantIndex];
  const nextParticipant = currentRoundParticipants[currentParticipantIndex + 1];
  const currentQuestion = questions[currentQuestionIndex];

  // Privacy transition screen
  if (sessionPhase === 'privacy-transition' && nextParticipant) {
    return (
      <PrivacyTransition
        currentResponderName={currentParticipant}
        nextResponderName={nextParticipant}
        onReady={handlePrivacyComplete}
      />
    );
  }

  // Completion screen
  if (sessionPhase === 'complete') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#ffd9c0] via-white to-[#ff6f61]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 1 }}
            className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center"
          >
            <Users className="w-10 h-10 text-white" />
          </motion.div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Session Complete!
          </h2>
          <p className="text-gray-600 mb-4">
            Generating your relationship insights...
          </p>
          <Loader2 className="w-8 h-8 mx-auto text-primary-500 animate-spin" />
        </motion.div>
      </div>
    );
  }

  // Main session UI
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#ffd9c0] via-white to-[#ff6f61] relative">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-md z-40 px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Users className="w-5 h-5 text-primary-500" />
            <div>
              <p className="text-sm font-semibold text-gray-900">
                {currentParticipant}'s Turn
              </p>
              <p className="text-xs text-gray-500">
                Question {currentQuestionIndex + 1} of {QUESTIONS_PER_SESSION}
              </p>
            </div>
          </div>
          
          <button
            onClick={handleExit}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress bar */}
        <div className="max-w-4xl mx-auto mt-2">
          <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary-500 to-primary-600"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </div>

      {/* Card Area */}
      <div className="pt-24 pb-8 px-4">
        <div className="max-w-2xl mx-auto" style={{ aspectRatio: '5/7', maxHeight: '70vh' }}>
          <UniversalFlipCard
            question={getCurrentQuestion()}
            foundation={currentQuestion.foundation}
            vibe={currentQuestion.vibe}
            cardRotation={cardRotation}
            animationState="showing"
            className="w-full h-full"
          />
        </div>
      </div>

      {/* Response Interface */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 pb-8">
        <div className="max-w-2xl mx-auto">
          {sessionPhase === 'selecting-mode' && !responseMode && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <h3 className="text-lg font-bold text-gray-900 text-center mb-4">
                How would you like to respond?
              </h3>
              <div className="flex flex-col sm:flex-row gap-3">
                <motion.button
                  onClick={() => {
                    setResponseMode('voice');
                    setSessionPhase('recording-response');
                  }}
                  className="flex-1 flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="text-lg">🎤</span>
                  <span>Voice Response</span>
                </motion.button>

                <motion.button
                  onClick={() => {
                    setResponseMode('text');
                    setSessionPhase('recording-response');
                  }}
                  className="flex-1 flex items-center justify-center gap-2 py-4 bg-white border-2 border-gray-300 text-gray-900 rounded-xl font-semibold hover:border-primary-500 transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="text-lg">✍️</span>
                  <span>Text Response</span>
                </motion.button>
              </div>
            </motion.div>
          )}

          {sessionPhase === 'recording-response' && responseMode === 'voice' && (
            <VoiceRecorder
              sessionId={sessionId}
              questionNumber={currentQuestionIndex + 1}
              questionText={getCurrentQuestion()}
              foundation={currentQuestion.foundation}
              onComplete={handleResponseComplete}
              onError={(err) => {
                console.error('Voice error:', err);
                setResponseMode(null);
                setSessionPhase('selecting-mode');
              }}
            />
          )}

          {sessionPhase === 'recording-response' && responseMode === 'text' && (
            <TextResponseInput
              sessionId={sessionId}
              questionNumber={currentQuestionIndex + 1}
              questionText={getCurrentQuestion()}
              foundation={currentQuestion.foundation}
              onSubmit={handleResponseComplete}
              onError={(err) => {
                console.error('Text error:', err);
                setResponseMode(null);
                setSessionPhase('selecting-mode');
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};
