// File: lib/books/readingListService.ts
// Created: 2026-01-06
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Reading List Management Service (Simplified Status System)
// CHANGES v2.0.0: Replaced 3 functions with single updateReadingStatus(), updated stats to use reading_status

import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { BookWithUnlockStatus, ReadingStatus } from './types';

/**
 * Update book reading status
 * Single function replaces: addToReadingList, removeFromReadingList, markAsCompleted
 */
export async function updateReadingStatus(
  userId: string,
  bookId: string,
  status: ReadingStatus
): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createServerSupabaseClient();

    // Check if book is unlocked first
    const { data: existing } = await supabase
      .from('user_unlocked_books')
      .select('id')
      .eq('user_id', userId)
      .eq('book_id', bookId)
      .single();

    if (!existing) {
      return {
        success: false,
        error: 'Book must be unlocked before updating status'
      };
    }

    // Update status
    const { error } = await supabase
      .from('user_unlocked_books')
      .update({ reading_status: status })
      .eq('user_id', userId)
      .eq('book_id', bookId);

    if (error) {
      console.error('Error updating reading status:', error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (error) {
    console.error('Exception in updateReadingStatus:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

/**
 * Get user's reading list (unlocked books with any status)
 */
export async function getUserReadingList(userId: string): Promise<BookWithUnlockStatus[]> {
  try {
    const supabase = await createServerSupabaseClient();

    const { data, error } = await supabase
      .from('user_unlocked_books')
      .select(`
        *,
        foundation_books (*)
      `)
      .eq('user_id', userId)
      .order('unlocked_at', { ascending: false });

    if (error) {
      console.error('Error fetching reading list:', error);
      return [];
    }

    if (!data) return [];

    return data.map((unlock: any) => ({
      ...unlock.foundation_books,
      isUnlocked: true,
      unlockedAt: unlock.unlocked_at,
      unlockSource: unlock.unlock_source,
      readingStatus: unlock.reading_status as ReadingStatus
    }));
  } catch (error) {
    console.error('Exception in getUserReadingList:', error);
    return [];
  }
}

/**
 * Get reading statistics (counts by status)
 */
export async function getReadingStats(userId: string): Promise<{
  next: number;
  reading: number;
  read: number;
  totalUnlocked: number;
}> {
  try {
    const supabase = await createServerSupabaseClient();

    const { data, error } = await supabase
      .from('user_unlocked_books')
      .select('reading_status')
      .eq('user_id', userId);

    if (error || !data) {
      console.error('Error fetching reading stats:', error);
      return { next: 0, reading: 0, read: 0, totalUnlocked: 0 };
    }

    const stats = {
      next: 0,
      reading: 0,
      read: 0,
      totalUnlocked: data.length
    };

    data.forEach(book => {
      const status = book.reading_status as ReadingStatus;
      if (status === 'next') stats.next++;
      else if (status === 'reading') stats.reading++;
      else if (status === 'read') stats.read++;
    });

    return stats;
  } catch (error) {
    console.error('Exception in getReadingStats:', error);
    return { next: 0, reading: 0, read: 0, totalUnlocked: 0 };
  }
}

/**
 * Get books by specific status
 */
export async function getBooksByStatus(
  userId: string,
  status: ReadingStatus
): Promise<BookWithUnlockStatus[]> {
  try {
    const supabase = await createServerSupabaseClient();

    const { data, error } = await supabase
      .from('user_unlocked_books')
      .select(`
        *,
        foundation_books (*)
      `)
      .eq('user_id', userId)
      .eq('reading_status', status)
      .order('unlocked_at', { ascending: false });

    if (error) {
      console.error(`Error fetching ${status} books:`, error);
      return [];
    }

    if (!data) return [];

    return data.map((unlock: any) => ({
      ...unlock.foundation_books,
      isUnlocked: true,
      unlockedAt: unlock.unlocked_at,
      unlockSource: unlock.unlock_source,
      readingStatus: unlock.reading_status as ReadingStatus
    }));
  } catch (error) {
    console.error(`Exception in getBooksByStatus (${status}):`, error);
    return [];
  }
}

/**
 * Get completed books (status = 'read')
 * Alias for getBooksByStatus('read') for backward compatibility
 */
export async function getCompletedBooks(userId: string): Promise<BookWithUnlockStatus[]> {
  return getBooksByStatus(userId, 'read');
}
