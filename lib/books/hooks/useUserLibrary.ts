// File: lib/books/hooks/useUserLibrary.ts
// Created: 2026-01-05
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - User Library React Hook
// CHANGES v1.0.0: Initial implementation with client-side state management

'use client';

import { useState, useEffect } from 'react';
import type { BookWithUnlockStatus, FoundationStats } from '../types';

interface UseUserLibraryReturn {
  unlockedBooks: BookWithUnlockStatus[];
  foundationStats: FoundationStats[];
  recentUnlock: BookWithUnlockStatus | null;
  loading: boolean;
  error: string | null;
  refreshLibrary: () => Promise<void>;
}

export function useUserLibrary(userId: string | null): UseUserLibraryReturn {
  const [unlockedBooks, setUnlockedBooks] = useState<BookWithUnlockStatus[]>([]);
  const [foundationStats, setFoundationStats] = useState<FoundationStats[]>([]);
  const [recentUnlock, setRecentUnlock] = useState<BookWithUnlockStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLibrary = async () => {
    if (!userId) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`/api/books/user-library?userId=${userId}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch library');
      }

      const data = await response.json();
      
      setUnlockedBooks(data.unlockedBooks || []);
      setFoundationStats(data.foundationStats || []);
      setRecentUnlock(data.recentUnlock || null);
    } catch (err) {
      console.error('Error fetching user library:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLibrary();
  }, [userId]);

  return {
    unlockedBooks,
    foundationStats,
    recentUnlock,
    loading,
    error,
    refreshLibrary: fetchLibrary
  };
}
