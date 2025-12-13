// File: app/(features)/flip-session/page.tsx
// Created: 2025-10-22
// Version: 7.0.0
// Last Version: 6.2.0
// RelationFlips™ - Added FlipJournal routing with placeholders for all three tiers
// CHANGES: Journal tier support, placeholder routing, auto-skip SessionType for Journal/Plus

'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { SessionProvider, useSessionContext } from './lib/session-context';
import { TierSelector } from './components/intake/TierSelector';
import { ExperiencePathSelector } from './components/intake/ExperiencePathSelector';
import { SessionTypeSelector } from './components/intake/SessionTypeSelector';
import { ParticipantInput } from './components/intake/ParticipantInput';
import { VibeSelector } from './components/intake/VibeSelector';
import { DeckSelector } from './components/intake/DeckSelector';
import { ActiveSession } from './components/session/ActiveSession';
import { PlusActiveSession } from './components/session/PlusActiveSession';
import { StandardSessionPlaceholder } from './components/session/StandardSessionPlaceholder';
import { PlusSessionPlaceholder } from './components/session/PlusSessionPlaceholder';
import { JournalSessionPlaceholder } from './components/session/JournalSessionPlaceholder';
import { AnimatePresence, motion } from 'framer-motion';
import { fadeVariants } from './lib/animations';
import type { FlipPack } from './types';

type EnhancedIntakeStep = 'tier' | 'path' | 'custom' | 'type' | 'participants' | 'vibe' | 'complete';
type ExperiencePath = 'quick' | 'custom' | null;
type TierSelection = 'trial' | 'standard' | 'plus' | 'journal' | null;

function FlipSessionContent() {
  const searchParams = useSearchParams();
  const [intakeStep, setIntakeStep] = useState<EnhancedIntakeStep>('tier');
  const [selectedPath, setSelectedPath] = useState<ExperiencePath>(null);
  const [isResuming, setIsResuming] = useState(false);
  const [wasResumed, setWasResumed] = useState(false);
  
  const {
    intakeFlow,
    session,
    selectDeck,
    setSessionType,
    setParticipantCount,
    setParticipantNames,
    setInitialVibe,
    setSelectedTier,
    startSession,
    selectedTier,
    plusSessionId,
    resumePausedSession,
    resumePlusSessionById,
  } = useSessionContext();
  
  // Handle dashboard resume on mount
  useEffect(() => {
    const resumeStandardId = searchParams.get('resume');
    const resumePlusId = searchParams.get('resumePlus');

    const handleDashboardResume = async () => {
      if (resumePlusId || resumeStandardId) {
        setIsResuming(true);
        setWasResumed(true);
      }

      if (resumePlusId) {
        console.log('🔄 Dashboard: Resuming Plus session', resumePlusId);
        await resumePlusSessionById(resumePlusId);
        setIntakeStep('complete');
        setIsResuming(false);
      } else if (resumeStandardId) {
        console.log('🔄 Dashboard: Resuming Standard session', resumeStandardId);
        const { supabase } = await import('@/lib/supabase/client');
        const { data: pausedSession } = await supabase
          .from('user_sessions')
          .select('*')
          .eq('id', resumeStandardId)
          .single();

        if (pausedSession) {
          await resumePausedSession(pausedSession);
          setIntakeStep('complete');
        } else {
          console.error('❌ Could not find paused session:', resumeStandardId);
        }
        setIsResuming(false);
      }
    };

    handleDashboardResume();
  }, [searchParams, resumePlusSessionById, resumePausedSession]);

  // Handle path selection flow (only for new sessions)
  useEffect(() => {
    if (selectedPath && !searchParams.get('resume') && !searchParams.get('resumePlus')) {
      proceedWithPath(selectedPath);
    }
  }, [selectedPath, selectedTier]);

  // AUTO-ADVANCE: When deck is selected in custom step, move to next step
  useEffect(() => {
    if (intakeStep === 'custom' && intakeFlow.selectedDeck) {
      console.log('✅ Deck selected, auto-advancing...');
      handleCustomContinue();
    }
  }, [intakeFlow.selectedDeck, intakeStep]);

  const proceedWithPath = (path: 'quick' | 'custom') => {
    if (path === 'custom') {
      setIntakeStep('custom');
    } else if (path === 'quick') {
      const questionCount = selectedTier === 'trial' 
        ? 10 
        : selectedTier === 'plus' 
          ? 6 
          : selectedTier === 'journal'
            ? 5
            : 999;
      
      const mockFlipPack: FlipPack = {
        id: 'universal-flipdeck',
        name: 'Universal FlipDeck™',
        description: 'All 12 relationship foundations mixed together',
        foundationFocus: 'Universal',
        foundation: 'universal',
        questionCount,
        selectedFoundations: ['universal'],
        isPremium: false,
        color: '#ff6f61',
        icon: 'Sparkles'
      };
      
      selectDeck(mockFlipPack);
      
      // Journal and Plus skip SessionType selector
      if (selectedTier === 'plus') {
        setSessionType('plus');
        setParticipantCount(2);
        setIntakeStep('participants');
      } else if (selectedTier === 'journal') {
        setSessionType('journal'); // NEW: Journal session type
        setParticipantCount(1); // Solo
        setParticipantNames(['You']); // Auto-set participant
        setIntakeStep('vibe'); // Skip participant input
      } else {
        setSessionType('regular');
        setIntakeStep('type');
      }
    }
  };

  const handleTierSelect = (tier: 'trial' | 'standard' | 'plus' | 'journal') => {
    setSelectedTier(tier);
  };

  const handleTierContinue = () => {
    setIntakeStep('path');
  };

  const handlePathSelect = (path: 'quick' | 'custom') => {
    setSelectedPath(path);
  };

  const handleCustomContinue = () => {
    if (!intakeFlow.selectedDeck) {
      console.warn('⚠️ No deck selected yet');
      return;
    }
    
    console.log('▶️ Custom continue with deck:', intakeFlow.selectedDeck.name);
    
    // Journal and Plus skip SessionType selector
    if (selectedTier === 'plus') {
      setSessionType('plus');
      setParticipantCount(2);
      setIntakeStep('participants');
    } else if (selectedTier === 'journal') {
      setSessionType('journal'); // NEW
      setParticipantCount(1); // Solo
      setParticipantNames(['You']); // Auto-set
      setIntakeStep('vibe'); // Skip participant input
    } else {
      setIntakeStep('type');
    }
  };

  const handleTypeContinue = () => {
    setIntakeStep('participants');
  };

  const handleUpdateParticipantName = (index: number, name: string) => {
    const newNames = [...intakeFlow.participantNames];
    newNames[index] = name;
    setParticipantNames(newNames);
  };

  const handleParticipantsContinue = () => {
    setIntakeStep('vibe');
  };

  // ROUTE TO PLACEHOLDERS based on tier
  if (intakeStep === 'complete' && session.isSessionActive) {
    // Standard tier → Standard placeholder
    if (selectedTier === 'standard' || selectedTier === 'trial') {
      return <StandardSessionPlaceholder />;
    }
    
    // Plus tier → Plus placeholder  
    if (selectedTier === 'plus') {
      return <PlusSessionPlaceholder />;
    }
    
    // Journal tier → Journal placeholder
    if (selectedTier === 'journal') {
      return <JournalSessionPlaceholder />;
    }

    // Fallback to old routing (for resumed sessions)
    if (selectedTier === 'plus' && plusSessionId) {
      return (
        <PlusActiveSession
          sessionId={plusSessionId}
          onComplete={() => console.log('Plus session completed')}
        />
      );
    }

    return <ActiveSession />;
  }

  if (isResuming) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#ffd9c0] via-white to-[#ff6f61]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#ff6f61] mx-auto mb-4"></div>
          <p className="text-gray-600">Resuming your session...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full">
      <AnimatePresence mode="wait">
        {intakeStep === 'tier' && (
          <motion.div
            key="tier"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={fadeVariants}
            className="flex items-center justify-center min-h-screen"
          >
            <TierSelector
              selectedTier={selectedTier}
              onSelectTier={handleTierSelect}
              onContinue={handleTierContinue}
            />
          </motion.div>
        )}

        {intakeStep === 'path' && (
          <motion.div
            key="path"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={fadeVariants}
            className="flex items-center justify-center min-h-screen"
          >
            <ExperiencePathSelector
              selectedPath={selectedPath}
              onSelectPath={handlePathSelect}
            />
          </motion.div>
        )}

        {intakeStep === 'custom' && (
          <motion.div
            key="custom"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={fadeVariants}
            className="flex items-center justify-center min-h-screen"
          >
            <DeckSelector
              selectedDeck={intakeFlow.selectedDeck}
              onSelectDeck={selectDeck}
              onContinue={handleCustomContinue}
            />
          </motion.div>
        )}

        {intakeStep === 'type' && intakeFlow.selectedDeck && (
          <motion.div
            key="type"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={fadeVariants}
            className="flex items-center justify-center min-h-screen"
          >
            <SessionTypeSelector
              sessionType={intakeFlow.sessionType}
              participantCount={intakeFlow.participantCount}
              onSelectType={setSessionType}
              onSetParticipantCount={setParticipantCount}
              onContinue={handleTypeContinue}
            />
          </motion.div>
        )}

        {intakeStep === 'participants' && intakeFlow.sessionType && (
          <motion.div
            key="participants"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={fadeVariants}
            className="flex items-center justify-center min-h-screen"
          >
            <ParticipantInput
              sessionType={intakeFlow.sessionType}
              participantNames={intakeFlow.participantNames}
              onUpdateName={handleUpdateParticipantName}
              onContinue={handleParticipantsContinue}
            />
          </motion.div>
        )}

        {intakeStep === 'vibe' && (
          <motion.div
            key="vibe"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={fadeVariants}
            className="flex items-center justify-center min-h-screen"
          >
            <VibeSelector
              initialVibe={intakeFlow.initialVibe}
              onSelectVibe={setInitialVibe}
              onStartSession={(vibe) => {
                startSession(vibe);
                setIntakeStep('complete');
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FlipSessionPage() {
  return (
    <SessionProvider>
      <FlipSessionContent />
    </SessionProvider>
  );
}
