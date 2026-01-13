// File: app/(features)/flip-session/components/session/PlusActiveSession.tsx
// Created: 2026-01-13
// Version: 0.1.0 (STUB)
// Last Version: 1.0.0 (archived in handoff docs)
// RelationFlips™ - Plus Session Stub (Temporary Placeholder)
// NOTE: This is a temporary stub. Replace with full version when building Plus tier.

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { AlertCircle } from 'lucide-react';

interface PlusActiveSessionProps {
  sessionId: string;
  participantNames: string[];
  foundations: string[];
  initialVibe: 'chill' | 'bold' | 'wild';
  onComplete: () => void;
}

export const PlusActiveSession: React.FC<PlusActiveSessionProps> = ({
  onComplete
}) => {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#ffd9c0] via-white to-[#ff6f61] p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center"
      >
        <AlertCircle className="w-16 h-16 mx-auto mb-4 text-primary-500" />
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Plus Tier Coming Soon
        </h2>
        <p className="text-gray-600 mb-6">
          Voice features and advanced session types are being finalized.
        </p>
        <button
          onClick={() => router.push('/dashboard')}
          className="w-full bg-primary-500 text-white py-3 rounded-xl font-semibold hover:bg-primary-600 transition-colors"
        >
          Return to Dashboard
        </button>
      </motion.div>
    </div>
  );
};
