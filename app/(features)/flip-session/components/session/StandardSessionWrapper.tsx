// File: app/(features)/flip-session/components/session/StandardSessionWrapper.tsx
// Created: 2026-01-13
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Standard Session Wrapper with Database Integration
// CHANGES: Creates Standard session, routes to StandardActiveSession

'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Loader2, AlertCircle } from 'lucide-react';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { StandardActiveSession } from './StandardActiveSession';

interface StandardSessionWrapperProps {
  participantNames: string[];
  participantCount: number;
  foundations: string[];
  initialVibe: 'chill' | 'bold' | 'wild';
  onExit: () => void;
}

export const StandardSessionWrapper: React.FC<StandardSessionWrapperProps> = ({
  participantNames,
  participantCount,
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
        const supabase = await createServerSupabaseClient();
        
        const { data: session, error: dbError } = await supabase
          .from('user_sessions')
          .insert({
            user_id: user.id,
            clerk_user_id: user.id,
            session_name: `${participantNames.join(', ')} FlipSession`,
            session_type: 'standard',
            participant_count: participantCount,
            participant_names: participantNames,
            selected_foundations: foundations,
            current_vibe_level: initialVibe,
            questions_answered: 0,
            total_questions: 20,
            session_status: 'active',
            started_at: new Date().toISOString()
          })
          .select()
          .single();

        if (dbError || !session) {
          throw new Error(dbError?.message || 'Failed to create session');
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
  }, [user, participantNames, participantCount, foundations, initialVibe]);

  if (creating) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#ffd9c0] via-white to-[#ff6f61]">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
          <Loader2 className="w-16 h-16 mx-auto mb-4 text-primary-500 animate-spin" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Creating Your Session</h2>
          <p className="text-gray-600">Setting up your FlipSession...</p>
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
    <StandardActiveSession
      sessionId={sessionId}
      participantNames={participantNames}
      participantCount={participantCount}
      foundations={foundations}
      initialVibe={initialVibe}
      onComplete={onExit}
    />
  );
};
