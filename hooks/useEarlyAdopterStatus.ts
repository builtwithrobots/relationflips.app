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
        setIsEarlyAdopter(false);
        setEarlyAdopterNumber(null);
        setLoading(false);
        return;
      }

      try {
        const response = await fetch('/api/user/status');
        if (response.ok) {
          const data = await response.json();
          setIsEarlyAdopter(data.is_early_adopter || false);
          setEarlyAdopterNumber(data.early_adopter_number || null);
        }
      } catch (error) {
        console.error('Failed to fetch Early Adopter status:', error);
        setIsEarlyAdopter(false);
        setEarlyAdopterNumber(null);
      } finally {
        setLoading(false);
      }
    }

    fetchEarlyAdopterStatus();
  }, [mounted, user, isSignedIn]);

  return { isEarlyAdopter, earlyAdopterNumber, loading };
}
