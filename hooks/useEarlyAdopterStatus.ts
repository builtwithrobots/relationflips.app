// File: hooks/useEarlyAdopterStatus.ts
// Created: 2026-02-12
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Early Adopter Status Hook
// CHANGES v1.1.0: Fixed hydration error by using mounted state
// Purpose: Custom hook to fetch and cache user's Early Adopter status

import { useEffect, useState } from 'react';
import { useUser } from '@clerk/nextjs';

interface EarlyAdopterStatus {
  isEarlyAdopter: boolean;
  earlyAdopterNumber: number | null;
  loading: boolean;
}

export function useEarlyAdopterStatus(): EarlyAdopterStatus {
  const { user, isSignedIn } = useUser();
  const [isEarlyAdopter, setIsEarlyAdopter] = useState(false);
  const [earlyAdopterNumber, setEarlyAdopterNumber] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  // First effect: Mark component as mounted (client-side only)
  useEffect(() => {
    setMounted(true);
  }, []);

  // Second effect: Fetch Early Adopter status
  useEffect(() => {
    if (!mounted) return;

    async function fetchEarlyAdopterStatus() {
      if (!isSignedIn) {
        console.log('[Early Adopter Hook] User not signed in');
        setIsEarlyAdopter(false);
        setEarlyAdopterNumber(null);
        setLoading(false);
        return;
      }

      try {
        console.log('[Early Adopter Hook] Fetching status from /api/user/status...');
        const response = await fetch('/api/user/status');
        if (response.ok) {
          const data = await response.json();
          console.log('[Early Adopter Hook] API Response:', {
            is_early_adopter: data.is_early_adopter,
            early_adopter_number: data.early_adopter_number
          });
          const newEarlyAdopterStatus = data.is_early_adopter || false;
          const newEarlyAdopterNumber = data.early_adopter_number || null;
          console.log('[Early Adopter Hook] Setting state:', {
            isEarlyAdopter: newEarlyAdopterStatus,
            earlyAdopterNumber: newEarlyAdopterNumber
          });
          setIsEarlyAdopter(newEarlyAdopterStatus);
          setEarlyAdopterNumber(newEarlyAdopterNumber);
        } else {
          console.error('[Early Adopter Hook] API response not OK:', response.status);
        }
      } catch (error) {
        console.error('[Early Adopter Hook] Failed to fetch Early Adopter status:', error);
        setIsEarlyAdopter(false);
        setEarlyAdopterNumber(null);
      } finally {
        setLoading(false);
        console.log('[Early Adopter Hook] Loading complete');
      }
    }

    fetchEarlyAdopterStatus();
  }, [mounted, user, isSignedIn]);

  return { isEarlyAdopter, earlyAdopterNumber, loading };
}
