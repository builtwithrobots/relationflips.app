// File: app/(features)/flip-session/page.tsx
// Created: 2024-12-13
// Version: 11.0.0
// Last Version: 10.0.0
// RelationFlips™ - Complete intake flow (Standard Only)
// CHANGES: Added elegant header/footer navigation with progress dots

'use client';

import React, { useState, useMemo } from 'react';
import { TierSelector } from './components/intake/TierSelector';
import { ExperiencePathSelector } from './components/intake/ExperiencePathSelector';
import { DeckSelector } from './components/intake/DeckSelector';
import { SessionTypeSelector } from './components/intake/SessionTypeSelector';
import { ParticipantInput } from './components/intake/ParticipantInput';
import { VibeSelector } from './components/intake/VibeSelector';
import { StandardSessionWrapper } from './components/session/StandardSessionWrapper';
// import { PlusSessionWrapper } from './components/session/PlusSessionWrapper'; // DISABLED - Missing dependencies
// import { JournalSessionWrapper } from './components/session/JournalSessionWrapper'; // DISABLED - Not implemented yet

type TierSelection = 'trial' | 'standard' | 'plus' | 'journal' | null;
type IntakeStep = 'tier' | 'path' | 'deck' | 'type' | 'participants' | 'vibe' | 'session';
type VibeLevel = 'chill' | 'bold' | 'wild';

interface SessionData {
  tier: TierSelection;
  path: 'quick' | 'custom' | null;
  foundations: string[];
  participantCount: number;
  participantNames: string[];
  vibe: VibeLevel | null;
}

// Step configuration for progress tracking
const QUICK_PATH_STEPS: IntakeStep[] = ['tier', 'path', 'type', 'participants', 'vibe'];
const CUSTOM_PATH_STEPS: IntakeStep[] = ['tier', 'path', 'deck', 'type', 'participants', 'vibe'];

export default function FlipSessionPage() {
  const [currentStep, setCurrentStep] = useState<IntakeStep>('tier');
  const [sessionData, setSessionData] = useState<SessionData>({
    tier: null,
    path: null,
    foundations: [],
    participantCount: 2,
    participantNames: [],
    vibe: null
  });

  // Compute current step index and total steps based on path selection
  const stepInfo = useMemo(() => {
    const steps = sessionData.path === 'custom' ? CUSTOM_PATH_STEPS : QUICK_PATH_STEPS;
    const currentIndex = steps.indexOf(currentStep);
    return {
      steps,
      currentIndex: currentIndex >= 0 ? currentIndex : 0,
      totalSteps: steps.length
    };
  }, [currentStep, sessionData.path]);

  // BACK NAVIGATION
  const handleBack = () => {
    const { steps, currentIndex } = stepInfo;
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1]);
    }
  };

  // TIER SELECTION
  const handleTierSelect = (tier: TierSelection) => {
    setSessionData(prev => ({ ...prev, tier }));
  };

  const handleTierContinue = () => {
    setCurrentStep('path');
  };

  // PATH SELECTION
  const handlePathSelect = (path: 'quick' | 'custom') => {
    setSessionData(prev => ({ ...prev, path }));
    
    if (path === 'quick') {
      // Quick path: Use all foundations, skip deck selection
      const allFoundations = [
        'trust', 'safety', 'boundaries', 'communication', 'respect', 'intimacy',
        'playfulness', 'humor', 'vision', 'honesty', 'emotional_intelligence', 'integrity'
      ];
      setSessionData(prev => ({ ...prev, foundations: allFoundations }));
      
      // Journal and Plus skip type selection
      if (sessionData.tier === 'journal') {
        setSessionData(prev => ({ 
          ...prev, 
          participantCount: 1,
          participantNames: ['You']
        }));
        setCurrentStep('vibe');
      } else if (sessionData.tier === 'plus') {
        setSessionData(prev => ({ ...prev, participantCount: 2 }));
        setCurrentStep('participants');
      } else {
        setCurrentStep('type');
      }
    } else {
      // Custom path: Go to deck selection
      setCurrentStep('deck');
    }
  };

  // DECK SELECTION
  const handleDeckContinue = (selectedFoundations: string[]) => {
    setSessionData(prev => ({ ...prev, foundations: selectedFoundations }));
    
    // Journal and Plus skip type selection
    if (sessionData.tier === 'journal') {
      setSessionData(prev => ({ 
        ...prev, 
        participantCount: 1,
        participantNames: ['You']
      }));
      setCurrentStep('vibe');
    } else if (sessionData.tier === 'plus') {
      setSessionData(prev => ({ ...prev, participantCount: 2 }));
      setCurrentStep('participants');
    } else {
      setCurrentStep('type');
    }
  };

  // SESSION TYPE SELECTION
  const handleTypeSelect = (participantCount: number) => {
    setSessionData(prev => ({ ...prev, participantCount }));
    setCurrentStep('participants');
  };

  // PARTICIPANT INPUT
  const handleParticipantsSubmit = (names: string[]) => {
    setSessionData(prev => ({ ...prev, participantNames: names }));
    setCurrentStep('vibe');
  };

  // VIBE SELECTION
  const handleVibeSelect = (vibe: VibeLevel) => {
    setSessionData(prev => ({ ...prev, vibe }));
    setCurrentStep('session');
  };

  // SESSION EXIT
  const handleSessionExit = () => {
    setCurrentStep('tier');
    setSessionData({
      tier: null,
      path: null,
      foundations: [],
      participantCount: 2,
      participantNames: [],
      vibe: null
    });
  };

  // RENDER CURRENT STEP
  if (currentStep === 'tier') {
    return (
      <TierSelector
        selectedTier={sessionData.tier}
        onSelectTier={handleTierSelect}
        onContinue={handleTierContinue}
        currentStep={stepInfo.currentIndex}
        totalSteps={stepInfo.totalSteps}
      />
    );
  }

  if (currentStep === 'path') {
    return (
      <ExperiencePathSelector
        onSelectPath={handlePathSelect}
        currentStep={stepInfo.currentIndex}
        totalSteps={stepInfo.totalSteps}
        onBack={handleBack}
      />
    );
  }

  if (currentStep === 'deck') {
    return (
      <DeckSelector
        onContinue={handleDeckContinue}
        currentStep={stepInfo.currentIndex}
        totalSteps={stepInfo.totalSteps}
        onBack={handleBack}
      />
    );
  }

  if (currentStep === 'type') {
    return (
      <SessionTypeSelector
        onSelectType={handleTypeSelect}
        currentStep={stepInfo.currentIndex}
        totalSteps={stepInfo.totalSteps}
        onBack={handleBack}
      />
    );
  }

  if (currentStep === 'participants') {
    return (
      <ParticipantInput
        participantCount={sessionData.participantCount}
        onContinue={handleParticipantsSubmit}
        currentStep={stepInfo.currentIndex}
        totalSteps={stepInfo.totalSteps}
        onBack={handleBack}
      />
    );
  }

  if (currentStep === 'vibe') {
    return (
      <VibeSelector
        onSelectVibe={handleVibeSelect}
        currentStep={stepInfo.currentIndex}
        totalSteps={stepInfo.totalSteps}
        onBack={handleBack}
      />
    );
  }

  if (currentStep === 'session') {
    // Route to appropriate wrapper based on tier
    if (sessionData.tier === 'standard' || sessionData.tier === 'trial') {
      return (
        <StandardSessionWrapper
          participantNames={sessionData.participantNames}
          participantCount={sessionData.participantCount}
          foundations={sessionData.foundations}
          initialVibe={sessionData.vibe!}
          onExit={handleSessionExit}
        />
      );
    }

    // PLUS TIER - TEMPORARILY DISABLED
    // Missing dependencies: PrivacyTransition, VoiceRecorder, TextResponseInput
    // Will re-enable after creating missing Plus components
    /*
    if (sessionData.tier === 'plus') {
      return (
        <PlusSessionWrapper
          participantNames={sessionData.participantNames}
          foundations={sessionData.foundations}
          initialVibe={sessionData.vibe!}
          onExit={handleSessionExit}
        />
      );
    }
    */
    
    // TEMPORARY: Redirect Plus users to Standard for now
    if (sessionData.tier === 'plus') {
      return (
        <div className="relative min-h-screen flex items-center justify-center p-4">
          <div className="absolute inset-0 relationflips-bg-coral-peach-animated -z-10" />
          <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Plus Tier Coming Soon</h2>
            <p className="text-gray-600 mb-6">Plus tier with voice features is being finalized. Try Standard tier for now!</p>
            <button
              onClick={() => {
                setSessionData(prev => ({ ...prev, tier: 'standard' }));
                setCurrentStep('path');
              }}
              className="w-full bg-primary-500 text-white py-3 rounded-xl font-semibold hover:bg-primary-600 transition-colors"
            >
              Try Standard Tier
            </button>
          </div>
        </div>
      );
    }

    // JOURNAL TIER - TEMPORARILY DISABLED
    // Will re-enable after implementing journal-specific features
    if (sessionData.tier === 'journal') {
      return (
        <div className="relative min-h-screen flex items-center justify-center p-4">
          <div className="absolute inset-0 relationflips-bg-coral-peach-animated -z-10" />
          <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Journal Tier Coming Soon</h2>
            <p className="text-gray-600 mb-6">Journal tier with personal reflection features is being finalized. Try Standard tier for now!</p>
            <button
              onClick={() => {
                setSessionData(prev => ({ ...prev, tier: 'standard' }));
                setCurrentStep('path');
              }}
              className="w-full bg-primary-500 text-white py-3 rounded-xl font-semibold hover:bg-primary-600 transition-colors"
            >
              Try Standard Tier
            </button>
          </div>
        </div>
      );
    }
  }

  // Fallback
  return (
    <div className="relative min-h-screen flex items-center justify-center">
      <div className="absolute inset-0 relationflips-bg-coral-peach-animated -z-10" />
      <p className="text-gray-600">Loading...</p>
    </div>
  );
}
