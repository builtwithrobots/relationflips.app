// File: app/(features)/flip-session/components/session/PlusSessionWrapper.tsx
// Created: 2026-01-13
// Version: 2.1.0
// Last Version: 2.0.0
// RelationFlips™ - Plus Session Wrapper (FIXED: Client-safe API route)
// CHANGES: Use API route instead of direct database call

'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Loader2, AlertCircle } from 'lucide-react';
import { useUser } from '@clerk/nextjs';
import { PlusActiveSession } from './PlusActiveSession';

interface PlusSessionWrapperProps {
  participantNames: string[];
  foundations: string[];
  initialVibe: 'chill' | 'bold' | 'wild';
  onExit: () => void;
}

export const PlusSessionWrapper: React.FC<PlusSessionWrapperProps> = ({
  participantNames,
  foundations,
  initialVibe,
  onExit
}) => {
  const { user } = useUser();
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [creating, setCreating] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function initSession() {
      if (!user) {
        setError('Not authenticated');
        setCreating(false);
        return;
      }

      try {
        const response = await fetch('/api/sessions/create-plus', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId: user.id,
            participantNames,
            foundations,
            initialVibe
          })
        });

        const data = await response.json();

        if (!response.ok || !data.sessionId) {
          throw new Error(data.error || 'Failed to create session');
        }

        setSessionId(data.sessionId);
        setCreating(false);
      } catch (err: any) {
        console.error('❌ Session creation failed:', err);
        setError(err.message || 'Failed to create session');
        setCreating(false);
      }
    }

    initSession();
  }, [user, participantNames, foundations, initialVibe]);

  if (creating) {
    return (
      <div className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0 relationflips-bg-coral-peach-animated -z-10" />
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
          <Loader2 className="w-16 h-16 mx-auto mb-4 text-primary-500 animate-spin" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Creating Plus Session</h2>
          <p className="text-gray-600">Setting up your experience...</p>
        </motion.div>
      </div>
    );
  }

  if (error || !sessionId) {
    return (
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="absolute inset-0 relationflips-bg-coral-peach-animated -z-10" />
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">
          <AlertCircle className="w-16 h-16 mx-auto mb-4 text-red-500" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Session Error</h2>
          <p className="text-gray-600 mb-6">{error || 'Unable to create session'}</p>
          <button onClick={onExit} className="w-full bg-primary-500 text-white py-3 rounded-xl font-semibold hover:bg-primary-600 transition-colors">
            Return to Setup
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <PlusActiveSession
      sessionId={sessionId}
      onComplete={onExit}
    />
  );
};
