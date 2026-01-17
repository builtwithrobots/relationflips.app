// File: lib/books/booksService.ts
// Created: 2026-01-05
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - Book Library Data Service (Reading Status System)
// CHANGES v1.2.0: Updated to use reading_status column, removed boolean flag queries

import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { 
  FoundationBook, 
  UserUnlockedBook, 
  BookWithUnlockStatus,
  FoundationStats,
  UnlockBookRequest,
  ReadingStatus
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
      readingStatus: unlock.reading_status as ReadingStatus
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
      .select('book_id, unlocked_at, unlock_source, reading_status')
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
          readingStatus: u.reading_status as ReadingStatus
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
        readingStatus: unlock?.readingStatus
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
 * Unlock books for a user (with default status: 'next')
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
        session_id: request.sessionId,
        reading_status: 'next' // Default status for new unlocks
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
      unlock_source: unlockSource,
      reading_status: 'next' as ReadingStatus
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
      readingStatus: data.reading_status as ReadingStatus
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

/**
 * Get a random book for a question based on foundation + vibe
 * Used for dynamic book recommendations on cards
 *
 * Fallback logic:
 * 1. Try exact match: foundation + vibe_level
 * 2. If no match, try: foundation + 'chill'
 * 3. If still no match, return null
 *
 * @param foundation - The question's foundation (e.g., 'trust', 'boundaries')
 * @param vibe - The session's current vibe ('chill', 'bold', 'wild')
 * @returns A random book matching the criteria, or null if none found
 */
export async function getRandomBookForQuestion(
  foundation: string,
  vibe: 'chill' | 'bold' | 'wild'
): Promise<FoundationBook | null> {
  try {
    const supabase = await createServerSupabaseClient();

    // Normalize foundation to lowercase for DB matching
    const normalizedFoundation = foundation.toLowerCase().replace(/\s+/g, '_');

    // Step 1: Try exact match (foundation + vibe)
    const { data: exactMatches, error: exactError } = await supabase
      .from('foundation_books')
      .select('*')
      .eq('foundation', normalizedFoundation)
      .eq('vibe_level', vibe);

    if (exactError) {
      console.error('Error fetching exact match books:', exactError);
    }

    if (exactMatches && exactMatches.length > 0) {
      // Return random book from matches
      const randomIndex = Math.floor(Math.random() * exactMatches.length);
      return exactMatches[randomIndex];
    }

    // Step 2: Fallback to foundation + chill (if not already chill)
    if (vibe !== 'chill') {
      const { data: chillMatches, error: chillError } = await supabase
        .from('foundation_books')
        .select('*')
        .eq('foundation', normalizedFoundation)
        .eq('vibe_level', 'chill');

      if (chillError) {
        console.error('Error fetching chill fallback books:', chillError);
      }

      if (chillMatches && chillMatches.length > 0) {
        const randomIndex = Math.floor(Math.random() * chillMatches.length);
        return chillMatches[randomIndex];
      }
    }

    // Step 3: No books found for this foundation
    console.warn(`No books found for foundation: ${normalizedFoundation}, vibe: ${vibe}`);
    return null;
  } catch (error) {
    console.error('Exception in getRandomBookForQuestion:', error);
    return null;
  }
}

/**
 * Batch fetch random books for multiple questions
 * More efficient than individual calls - groups by foundation+vibe
 *
 * @param questions - Array of {questionId, foundation, vibe}
 * @returns Map of questionId -> FoundationBook (or null if no match)
 */
export async function getBooksForQuestions(
  questions: Array<{ questionId: string; foundation: string; vibe: 'chill' | 'bold' | 'wild' }>
): Promise<Map<string, FoundationBook | null>> {
  const result = new Map<string, FoundationBook | null>();

  try {
    const supabase = await createServerSupabaseClient();

    // Get unique foundation+vibe combinations
    const combos = new Map<string, { foundation: string; vibe: string; questionIds: string[] }>();

    for (const q of questions) {
      const normalizedFoundation = q.foundation.toLowerCase().replace(/\s+/g, '_');
      const key = `${normalizedFoundation}|${q.vibe}`;

      if (!combos.has(key)) {
        combos.set(key, { foundation: normalizedFoundation, vibe: q.vibe, questionIds: [] });
      }
      combos.get(key)!.questionIds.push(q.questionId);
    }

    // Fetch all books at once
    const { data: allBooks, error } = await supabase
      .from('foundation_books')
      .select('*');

    if (error) {
      console.error('Error fetching books for batch:', error);
      // Return empty map - all questions will have null books
      questions.forEach(q => result.set(q.questionId, null));
      return result;
    }

    // Group books by foundation+vibe for efficient lookup
    const booksByCombo = new Map<string, FoundationBook[]>();

    for (const book of allBooks || []) {
      const key = `${book.foundation}|${book.vibe_level}`;
      if (!booksByCombo.has(key)) {
        booksByCombo.set(key, []);
      }
      booksByCombo.get(key)!.push(book);
    }

    // Assign random books to each question
    for (const [comboKey, combo] of combos) {
      let availableBooks = booksByCombo.get(comboKey) || [];

      // Fallback to chill if no exact match and not already chill
      if (availableBooks.length === 0 && combo.vibe !== 'chill') {
        const chillKey = `${combo.foundation}|chill`;
        availableBooks = booksByCombo.get(chillKey) || [];
      }

      // Assign a random book to each question in this combo
      for (const questionId of combo.questionIds) {
        if (availableBooks.length > 0) {
          const randomIndex = Math.floor(Math.random() * availableBooks.length);
          result.set(questionId, availableBooks[randomIndex]);
        } else {
          result.set(questionId, null);
        }
      }
    }

    return result;
  } catch (error) {
    console.error('Exception in getBooksForQuestions:', error);
    // Return empty results on error
    questions.forEach(q => result.set(q.questionId, null));
    return result;
  }
}
