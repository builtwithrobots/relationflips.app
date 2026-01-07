// File: lib/books/booksService.ts
// Created: 2026-01-05
// Version: 1.1.0
// Last Version: 1.0.2
// RelationFlips™ - Book Library Data Service with Error Handling
// CHANGES v1.1.0: Removed debug logging, added comprehensive error handling, improved type safety

import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { 
  FoundationBook, 
  UserUnlockedBook, 
  BookWithUnlockStatus,
  FoundationStats,
  UnlockBookRequest 
} from './types';

/**
 * Service error wrapper with user-friendly messages
 */
class BookServiceError extends Error {
  constructor(
    message: string,
    public userMessage: string,
    public originalError?: unknown
  ) {
    super(message);
    this.name = 'BookServiceError';
  }
}

/**
 * Get total book count (dynamic - no hardcoded values)
 */
export async function getTotalBookCount(): Promise<number> {
  try {
    const supabase = await createServerSupabaseClient();
    
    const { count, error } = await supabase
      .from('foundation_books')
      .select('*', { count: 'exact', head: true });

    if (error) {
      throw new BookServiceError(
        'Database error fetching book count',
        'Unable to load library statistics',
        error
      );
    }

    return count || 0;
  } catch (error) {
    if (error instanceof BookServiceError) throw error;
    console.error('Exception in getTotalBookCount:', error);
    return 0;
  }
}

/**
 * Get all books with optional filtering
 */
export async function getAllBooks(filters?: {
  foundation?: string;
  vibeLevel?: string;
  priorityLevel?: string;
}): Promise<FoundationBook[]> {
  try {
    const supabase = await createServerSupabaseClient();
    
    let query = supabase
      .from('foundation_books')
      .select('*')
      .order('foundation', { ascending: true })
      .order('priority_level', { ascending: true });

    if (filters?.foundation) {
      query = query.eq('foundation', filters.foundation);
    }
    if (filters?.vibeLevel) {
      query = query.eq('vibe_level', filters.vibeLevel);
    }
    if (filters?.priorityLevel) {
      query = query.eq('priority_level', filters.priorityLevel);
    }

    const { data, error } = await query;

    if (error) {
      throw new BookServiceError(
        'Database error fetching books',
        'Unable to load book library',
        error
      );
    }

    return data || [];
  } catch (error) {
    if (error instanceof BookServiceError) throw error;
    console.error('Exception in getAllBooks:', error);
    return [];
  }
}

/**
 * Get books by foundation with unlock eligibility
 * Returns books that should unlock after completing a session
 */
export async function getBooksForUnlock(
  foundation: string,
  vibeLevel: 'chill' | 'spicy' | 'wild'
): Promise<FoundationBook[]> {
  try {
    const supabase = await createServerSupabaseClient();
    
    // Map vibe to priority: chill→primary, spicy→secondary, wild→tertiary
    const priorityMap: Record<string, string> = {
      'chill': 'primary',
      'spicy': 'secondary',
      'wild': 'tertiary'
    };
    const priorityLevel = priorityMap[vibeLevel] || 'primary';

    const { data, error } = await supabase
      .from('foundation_books')
      .select('*')
      .eq('foundation', foundation)
      .eq('priority_level', priorityLevel)
      .order('rating', { ascending: false, nullsFirst: false })
      .limit(3); // Unlock top 3 books per session

    if (error) {
      throw new BookServiceError(
        'Database error fetching unlock books',
        'Unable to determine book unlocks',
        error
      );
    }

    return data || [];
  } catch (error) {
    if (error instanceof BookServiceError) throw error;
    console.error('Exception in getBooksForUnlock:', error);
    return [];
  }
}

/**
 * Fallback: Get any available books when requested foundation is empty
 */
export async function getFallbackBooks(vibeLevel: string): Promise<FoundationBook[]> {
  try {
    const supabase = await createServerSupabaseClient();
    
    const priorityMap: Record<string, string> = {
      'chill': 'primary',
      'spicy': 'secondary',
      'wild': 'tertiary'
    };
    const priorityLevel = priorityMap[vibeLevel] || 'primary';

    const { data, error } = await supabase
      .from('foundation_books')
      .select('*')
      .eq('priority_level', priorityLevel)
      .order('rating', { ascending: false, nullsFirst: false })
      .limit(3);

    if (error) {
      throw new BookServiceError(
        'Database error fetching fallback books',
        'Unable to load recommendations',
        error
      );
    }

    return data || [];
  } catch (error) {
    if (error instanceof BookServiceError) throw error;
    console.error('Exception in getFallbackBooks:', error);
    return [];
  }
}

/**
 * Get user's unlocked books with full book details
 */
export async function getUserUnlockedBooks(userId: string): Promise<BookWithUnlockStatus[]> {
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
      throw new BookServiceError(
        'Database error fetching unlocked books',
        'Unable to load your library',
        error
      );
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
    if (error instanceof BookServiceError) throw error;
    console.error('Exception in getUserUnlockedBooks:', error);
    return [];
  }
}

/**
 * Get all books with user unlock status
 */
export async function getBooksWithUnlockStatus(userId: string): Promise<BookWithUnlockStatus[]> {
  try {
    const supabase = await createServerSupabaseClient();
    
    // Get all books
    const { data: allBooks, error: booksError } = await supabase
      .from('foundation_books')
      .select('*')
      .order('foundation', { ascending: true })
      .order('priority_level', { ascending: true });

    if (booksError) {
      throw new BookServiceError(
        'Database error fetching books',
        'Unable to load book library',
        booksError
      );
    }

    // Get user's unlocks
    const { data: unlocks, error: unlocksError } = await supabase
      .from('user_unlocked_books')
      .select('book_id, unlocked_at, unlock_source, has_started_reading, reading_started_at, has_completed, completed_at')
      .eq('user_id', userId);

    if (unlocksError) {
      console.error('Error fetching unlocks (non-critical):', unlocksError);
      // Continue with empty unlocks - user just won't see unlock status
    }

    // Create unlock map
    const unlockMap = new Map(
      (unlocks || []).map(u => [
        u.book_id, 
        { 
          unlockedAt: u.unlocked_at, 
          unlockSource: u.unlock_source,
          hasStartedReading: u.has_started_reading,
          readingStartedAt: u.reading_started_at,
          hasCompleted: u.has_completed,
          completedAt: u.completed_at
        }
      ])
    );

    // Merge data
    return (allBooks || []).map(book => {
      const unlock = unlockMap.get(book.id);
      return {
        ...book,
        isUnlocked: !!unlock,
        unlockedAt: unlock?.unlockedAt,
        unlockSource: unlock?.unlockSource,
        hasStartedReading: unlock?.hasStartedReading,
        readingStartedAt: unlock?.readingStartedAt,
        hasCompleted: unlock?.hasCompleted,
        completedAt: unlock?.completedAt
      };
    });
  } catch (error) {
    if (error instanceof BookServiceError) throw error;
    console.error('Exception in getBooksWithUnlockStatus:', error);
    return [];
  }
}

/**
 * Get foundation statistics for progress tracking
 * Only returns foundations that have books
 */
export async function getFoundationStats(userId: string): Promise<FoundationStats[]> {
  try {
    const supabase = await createServerSupabaseClient();
    
    // Get all books grouped by foundation and priority
    const { data: bookStats, error: booksError } = await supabase
      .from('foundation_books')
      .select('foundation, priority_level');

    if (booksError) {
      throw new BookServiceError(
        'Database error fetching foundation stats',
        'Unable to load progress statistics',
        booksError
      );
    }

    // Get user unlocks
    const { data: unlocks, error: unlocksError } = await supabase
      .from('user_unlocked_books')
      .select(`
        book_id,
        foundation_books!inner(foundation)
      `)
      .eq('user_id', userId);

    if (unlocksError) {
      console.error('Error fetching unlock stats (non-critical):', unlocksError);
    }

    // Group stats by foundation
    const statsMap = new Map<string, FoundationStats>();

    (bookStats || []).forEach(book => {
      if (!statsMap.has(book.foundation)) {
        statsMap.set(book.foundation, {
          foundation: book.foundation,
          totalBooks: 0,
          unlockedBooks: 0,
          primaryBooks: 0,
          secondaryBooks: 0,
          tertiaryBooks: 0,
          hasBooks: true
        });
      }

      const stats = statsMap.get(book.foundation)!;
      stats.totalBooks++;
      
      if (book.priority_level === 'primary') stats.primaryBooks++;
      if (book.priority_level === 'secondary') stats.secondaryBooks++;
      if (book.priority_level === 'tertiary') stats.tertiaryBooks++;
    });

    // Add unlock counts
    (unlocks || []).forEach((unlock: any) => {
      const foundation = unlock.foundation_books.foundation;
      const stats = statsMap.get(foundation);
      if (stats) {
        stats.unlockedBooks++;
      }
    });

    return Array.from(statsMap.values());
  } catch (error) {
    if (error instanceof BookServiceError) throw error;
    console.error('Exception in getFoundationStats:', error);
    return [];
  }
}

/**
 * Unlock books for a user
 */
export async function unlockBooksForUser(request: UnlockBookRequest): Promise<boolean> {
  try {
    const supabase = await createServerSupabaseClient();
    
    const { error } = await supabase
      .from('user_unlocked_books')
      .insert({
        user_id: request.userId,
        book_id: request.bookId,
        unlock_source: request.unlockSource,
        session_id: request.sessionId
      });

    if (error) {
      // Ignore duplicate key errors (user already has book unlocked)
      if (error.code === '23505') {
        return true;
      }
      throw new BookServiceError(
        'Database error unlocking book',
        'Unable to unlock book',
        error
      );
    }

    return true;
  } catch (error) {
    if (error instanceof BookServiceError) throw error;
    console.error('Exception in unlockBooksForUser:', error);
    return false;
  }
}

/**
 * Bulk unlock books (for Plus trial or admin grants)
 */
export async function bulkUnlockBooks(
  userId: string,
  bookIds: string[],
  unlockSource: string
): Promise<{ success: boolean; unlockedCount: number; error?: string }> {
  try {
    const supabase = await createServerSupabaseClient();
    
    const unlockRecords = bookIds.map(bookId => ({
      user_id: userId,
      book_id: bookId,
      unlock_source: unlockSource
    }));

    const { data, error } = await supabase
      .from('user_unlocked_books')
      .insert(unlockRecords)
      .select();

    if (error) {
      throw new BookServiceError(
        'Database error bulk unlocking books',
        'Unable to unlock books',
        error
      );
    }

    return { success: true, unlockedCount: data?.length || 0 };
  } catch (error) {
    if (error instanceof BookServiceError) {
      return { 
        success: false, 
        unlockedCount: 0,
        error: error.userMessage 
      };
    }
    console.error('Exception in bulkUnlockBooks:', error);
    return { success: false, unlockedCount: 0, error: 'Unknown error occurred' };
  }
}

/**
 * Get most recently unlocked book for hero spotlight
 */
export async function getMostRecentUnlock(userId: string): Promise<BookWithUnlockStatus | null> {
  try {
    const supabase = await createServerSupabaseClient();
    
    const { data, error } = await supabase
      .from('user_unlocked_books')
      .select(`
        *,
        foundation_books (*)
      `)
      .eq('user_id', userId)
      .order('unlocked_at', { ascending: false })
      .limit(1)
      .single();

    if (error || !data) {
      // Not an error - user just hasn't unlocked anything yet
      return null;
    }

    return {
      ...data.foundation_books,
      isUnlocked: true,
      unlockedAt: data.unlocked_at,
      unlockSource: data.unlock_source,
      hasStartedReading: data.has_started_reading,
      readingStartedAt: data.reading_started_at,
      hasCompleted: data.has_completed,
      completedAt: data.completed_at
    };
  } catch (error) {
    console.error('Exception in getMostRecentUnlock:', error);
    return null;
  }
}

/**
 * Get reader count for a book (how many users have unlocked it)
 */
export async function getBookReaderCount(bookId: string): Promise<number> {
  try {
    const supabase = await createServerSupabaseClient();
    
    const { count, error } = await supabase
      .from('user_unlocked_books')
      .select('*', { count: 'exact', head: true })
      .eq('book_id', bookId);

    if (error) {
      console.error('Error fetching reader count:', error);
      return 0;
    }

    return count || 0;
  } catch (error) {
    console.error('Exception in getBookReaderCount:', error);
    return 0;
  }
}
