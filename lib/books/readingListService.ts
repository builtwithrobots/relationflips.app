// File: lib/books/readingListService.ts
// Created: 2026-01-06
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Reading List Management Service (Uses Existing Schema)
// CHANGES v1.0.0: Initial implementation leveraging user_unlocked_books reading progress columns

import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { BookWithUnlockStatus } from './types';

/**
 * Reading List States (mapped to existing columns):
 * - "To Read" = isUnlocked && !has_started_reading
 * - "Reading" = has_started_reading && !has_completed
 * - "Completed" = has_completed
 */

/**
 * Get user's reading list (unlocked books marked as "to read" or "reading")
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
      .eq('has_completed', false) // Exclude completed books
      .order('reading_started_at', { ascending: false, nullsFirst: false })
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
      hasStartedReading: unlock.has_started_reading,
      readingStartedAt: unlock.reading_started_at,
      hasCompleted: unlock.has_completed,
      completedAt: unlock.completed_at
    }));
  } catch (error) {
    console.error('Exception in getUserReadingList:', error);
    return [];
  }
}

/**
 * Add book to reading list (mark as started reading)
 */
export async function addToReadingList(
  userId: string, 
  bookId: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createServerSupabaseClient();
    
    // Check if book is unlocked first
    const { data: existing } = await supabase
      .from('user_unlocked_books')
      .select('id, has_started_reading')
      .eq('user_id', userId)
      .eq('book_id', bookId)
      .single();

    if (!existing) {
      return { 
        success: false, 
        error: 'Book must be unlocked before adding to reading list' 
      };
    }

    // Update to mark as started reading
    const { error } = await supabase
      .from('user_unlocked_books')
      .update({
        has_started_reading: true,
        reading_started_at: new Date().toISOString()
      })
      .eq('user_id', userId)
      .eq('book_id', bookId);

    if (error) {
      console.error('Error adding to reading list:', error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (error) {
    console.error('Exception in addToReadingList:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
}

/**
 * Remove from reading list (mark as not started)
 */
export async function removeFromReadingList(
  userId: string, 
  bookId: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createServerSupabaseClient();
    
    const { error } = await supabase
      .from('user_unlocked_books')
      .update({
        has_started_reading: false,
        reading_started_at: null
      })
      .eq('user_id', userId)
      .eq('book_id', bookId);

    if (error) {
      console.error('Error removing from reading list:', error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (error) {
    console.error('Exception in removeFromReadingList:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
}

/**
 * Mark book as completed
 */
export async function markAsCompleted(
  userId: string, 
  bookId: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createServerSupabaseClient();
    
    const { error } = await supabase
      .from('user_unlocked_books')
      .update({
        has_started_reading: true,
        has_completed: true,
        completed_at: new Date().toISOString()
      })
      .eq('user_id', userId)
      .eq('book_id', bookId);

    if (error) {
      console.error('Error marking as completed:', error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (error) {
    console.error('Exception in markAsCompleted:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
}

/**
 * Mark book as not completed (move back to reading)
 */
export async function markAsNotCompleted(
  userId: string, 
  bookId: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createServerSupabaseClient();
    
    const { error } = await supabase
      .from('user_unlocked_books')
      .update({
        has_completed: false,
        completed_at: null
      })
      .eq('user_id', userId)
      .eq('book_id', bookId);

    if (error) {
      console.error('Error marking as not completed:', error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (error) {
    console.error('Exception in markAsNotCompleted:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
}

/**
 * Get reading statistics
 */
export async function getReadingStats(userId: string): Promise<{
  toRead: number;
  reading: number;
  completed: number;
  totalUnlocked: number;
}> {
  try {
    const supabase = await createServerSupabaseClient();
    
    const { data, error } = await supabase
      .from('user_unlocked_books')
      .select('has_started_reading, has_completed')
      .eq('user_id', userId);

    if (error || !data) {
      console.error('Error fetching reading stats:', error);
      return { toRead: 0, reading: 0, completed: 0, totalUnlocked: 0 };
    }

    const stats = {
      toRead: 0,
      reading: 0,
      completed: 0,
      totalUnlocked: data.length
    };

    data.forEach(book => {
      if (book.has_completed) {
        stats.completed++;
      } else if (book.has_started_reading) {
        stats.reading++;
      } else {
        stats.toRead++;
      }
    });

    return stats;
  } catch (error) {
    console.error('Exception in getReadingStats:', error);
    return { toRead: 0, reading: 0, completed: 0, totalUnlocked: 0 };
  }
}

/**
 * Get completed books with completion dates
 */
export async function getCompletedBooks(userId: string): Promise<BookWithUnlockStatus[]> {
  try {
    const supabase = await createServerSupabaseClient();
    
    const { data, error } = await supabase
      .from('user_unlocked_books')
      .select(`
        *,
        foundation_books (*)
      `)
      .eq('user_id', userId)
      .eq('has_completed', true)
      .order('completed_at', { ascending: false });

    if (error) {
      console.error('Error fetching completed books:', error);
      return [];
    }

    if (!data) return [];

    return data.map((unlock: any) => ({
      ...unlock.foundation_books,
      isUnlocked: true,
      unlockedAt: unlock.unlocked_at,
      unlockSource: unlock.unlock_source,
      hasStartedReading: unlock.has_started_reading,
      readingStartedAt: unlock.reading_started_at,
      hasCompleted: unlock.has_completed,
      completedAt: unlock.completed_at
    }));
  } catch (error) {
    console.error('Exception in getCompletedBooks:', error);
    return [];
  }
}
