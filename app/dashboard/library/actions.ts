// File: app/dashboard/library/actions.ts
// Created: 2026-01-06
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Library Server Actions (Automatic User ID via Clerk)
// CHANGES v1.0.0: Initial implementation with server-side user authentication

'use server';

import { auth } from '@clerk/nextjs/server';
import { revalidatePath } from 'next/cache';
import { 
  addToReadingList, 
  removeFromReadingList, 
  markAsCompleted 
} from '@/lib/books/readingListService';

/**
 * Server action: Add book to reading list
 * Automatically gets user ID from Clerk session
 */
export async function addBookToReadingListAction(bookId: string) {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return {
        success: false,
        error: 'You must be signed in to add books to your reading list'
      };
    }

    const result = await addToReadingList(userId, bookId);
    
    if (result.success) {
      // Revalidate library page to show updated state
      revalidatePath('/dashboard/library');
    }
    
    return result;
  } catch (error) {
    console.error('Error in addBookToReadingListAction:', error);
    return {
      success: false,
      error: 'An unexpected error occurred'
    };
  }
}

/**
 * Server action: Remove book from reading list
 * Automatically gets user ID from Clerk session
 */
export async function removeBookFromReadingListAction(bookId: string) {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return {
        success: false,
        error: 'You must be signed in to manage your reading list'
      };
    }

    const result = await removeFromReadingList(userId, bookId);
    
    if (result.success) {
      revalidatePath('/dashboard/library');
    }
    
    return result;
  } catch (error) {
    console.error('Error in removeBookFromReadingListAction:', error);
    return {
      success: false,
      error: 'An unexpected error occurred'
    };
  }
}

/**
 * Server action: Mark book as completed
 * Automatically gets user ID from Clerk session
 */
export async function markBookAsCompletedAction(bookId: string) {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return {
        success: false,
        error: 'You must be signed in to mark books as completed'
      };
    }

    const result = await markAsCompleted(userId, bookId);
    
    if (result.success) {
      revalidatePath('/dashboard/library');
    }
    
    return result;
  } catch (error) {
    console.error('Error in markBookAsCompletedAction:', error);
    return {
      success: false,
      error: 'An unexpected error occurred'
    };
  }
}

/**
 * Server action: Revalidate library page
 * Useful for forcing a refresh after external changes
 */
export async function revalidateLibraryAction() {
  revalidatePath('/dashboard/library');
  return { success: true };
}
