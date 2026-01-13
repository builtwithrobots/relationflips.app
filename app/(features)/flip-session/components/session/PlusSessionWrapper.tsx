// File: app/(features)/flip-session/components/session/PlusSessionWrapper.tsx
// Created: 2026-01-13
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Plus Session Wrapper with Database Integration
// CHANGES: Creates Plus session, routes to PlusActiveSession

'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Loader2, AlertCircle } from 'lucide-react';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { createPlusSession } from '@/lib/plus-session-manager';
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
  const router = useRouter();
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
        const session = await createPlusSession(user.id, {
          sessionTitle: `${participantNames.join(' & ')} Session`,
          foundationFocus: foundations,
          hostName: participantNames[0],
          guestName: participantNames[1],
          initialVibe
        });

        if (!session) {
          throw new Error('Failed to create session');
        }

        setSessionId(session.id);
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
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#ffd9c0] via-white to-[#ff6f61]">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
          <Loader2 className="w-16 h-16 mx-auto mb-4 text-primary-500 animate-spin" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Creating Your Plus Session</h2>
          <p className="text-gray-600">Setting up your experience...</p>
        </motion.div>
      </div>
    );
  }

  if (error || !sessionId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#ffd9c0] via-white to-[#ff6f61] p-4">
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
      participantNames={participantNames}
      foundations={foundations}
      initialVibe={initialVibe}
      onComplete={onExit}
    />
  );
};
