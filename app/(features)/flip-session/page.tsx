// File: app/(features)/flip-session/page.tsx
// Created: 2024-12-13
// Version: 9.0.0
// Last Version: 8.0.0
// RelationFlips™ - Complete intake flow with session integration
// CHANGES: Integrated StandardSessionWrapper and PlusSessionWrapper with proper props

'use client';

import React, { useState } from 'react';
import { TierSelector } from './components/intake/TierSelector';
import { ExperiencePathSelector } from './components/intake/ExperiencePathSelector';
import { DeckSelector } from './components/intake/DeckSelector';
import { SessionTypeSelector } from './components/intake/SessionTypeSelector';
import { ParticipantInput } from './components/intake/ParticipantInput';
import { VibeSelector } from './components/intake/VibeSelector';
import { StandardSessionWrapper } from './components/session/StandardSessionWrapper';
import { PlusSessionWrapper } from './components/session/PlusSessionWrapper';
import { JournalSessionWrapper } from './components/session/JournalSessionWrapper';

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
      />
    );
  }

  if (currentStep === 'path') {
    return (
      <ExperiencePathSelector
        onSelectPath={handlePathSelect}
      />
    );
  }

  if (currentStep === 'deck') {
    return (
      <DeckSelector
        onContinue={handleDeckContinue}
      />
    );
  }

  if (currentStep === 'type') {
    return (
      <SessionTypeSelector
        onSelectType={handleTypeSelect}
      />
    );
  }

  if (currentStep === 'participants') {
    return (
      <ParticipantInput
        participantCount={sessionData.participantCount}
        onContinue={handleParticipantsSubmit}
      />
    );
  }

  if (currentStep === 'vibe') {
    return (
      <VibeSelector
        onSelectVibe={handleVibeSelect}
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

    if (sessionData.tier === 'journal') {
      return <JournalSessionWrapper onExit={handleSessionExit} />;
    }
  }

  // Fallback
  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-600">Loading...</p>
    </div>
  );
}
