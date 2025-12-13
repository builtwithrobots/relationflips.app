// File: app/(features)/flip-session/page.tsx
// Created: 2024-12-13
// Version: 7.1.0
// Last Version: 7.0.0
// RelationFlips™ - Minimal standalone FlipJournal routing (no session-context dependency)
// CHANGES: Removed all external dependencies, standalone state management, wrapper routing

'use client';

import React, { useState } from 'react';
import { TierSelector } from './components/intake/TierSelector';
import { StandardSessionWrapper } from './components/session/StandardSessionWrapper';
import { PlusSessionWrapper } from './components/session/PlusSessionWrapper';
import { JournalSessionWrapper } from './components/session/JournalSessionWrapper';

type TierSelection = 'trial' | 'standard' | 'plus' | 'journal' | null;
type AppState = 'tier-selection' | 'session-active';

export default function FlipSessionPage() {
  const [appState, setAppState] = useState<AppState>('tier-selection');
  const [selectedTier, setSelectedTier] = useState<TierSelection>(null);

  const handleTierSelect = (tier: TierSelection) => {
    setSelectedTier(tier);
  };

  const handleTierContinue = () => {
    if (selectedTier) {
      setAppState('session-active');
    }
  };

  const handleSessionExit = () => {
    setAppState('tier-selection');
    setSelectedTier(null);
  };

  // TIER SELECTION SCREEN
  if (appState === 'tier-selection') {
    return (
      <TierSelector
        selectedTier={selectedTier}
        onSelectTier={handleTierSelect}
        onContinue={handleTierContinue}
      />
    );
  }

  // SESSION SCREEN - Route to appropriate wrapper
  if (appState === 'session-active') {
    // Standard or Trial → StandardSessionWrapper
    if (selectedTier === 'standard' || selectedTier === 'trial') {
      return <StandardSessionWrapper onExit={handleSessionExit} />;
    }

    // Plus → PlusSessionWrapper
    if (selectedTier === 'plus') {
      return <PlusSessionWrapper onExit={handleSessionExit} />;
    }

    // Journal → JournalSessionWrapper
    if (selectedTier === 'journal') {
      return <JournalSessionWrapper onExit={handleSessionExit} />;
    }
  }

  // Fallback (should never reach here)
  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-600">Loading...</p>
    </div>
  );
}
