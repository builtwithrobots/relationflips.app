// File: app/dashboard/library/actions.ts
// Created: 2026-01-06
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Library Server Actions (Simplified Status System)
// CHANGES v2.0.0: Single updateBookStatusAction replaces 3 separate actions

'use server';

import { auth } from '@clerk/nextjs/server';
import { revalidatePath } from 'next/cache';
import { updateReadingStatus } from '@/lib/books/readingListService';
import type { ReadingStatus } from '@/lib/books/types';

/**
 * Server action: Update book reading status
 * Replaces addToReadingList, removeFromReadingList, markAsCompleted
 * Automatically gets user ID from Clerk session
 */
export async function updateBookStatusAction(
  bookId: string,
  status: ReadingStatus
) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return {
        success: false,
        error: 'You must be signed in to update book status'
      };
    }

    const result = await updateReadingStatus(userId, bookId, status);

    if (result.success) {
      // Revalidate library page to show updated state
      revalidatePath('/dashboard/library');
    }

    return result;
  } catch (error) {
    console.error('Error in updateBookStatusAction:', error);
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
