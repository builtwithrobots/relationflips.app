// File: app/dashboard/library/page.tsx
// Created: 2026-01-06
// Version: 2.0.0
// Last Version: 1.2.0
// RelationFlips™ - Elite Dashboard Library Experience (Phase 1 Complete)
// CHANGES v2.0.0: Complete architectural rebuild with components, reading list, empty states, error handling

import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';
import Link from 'next/link';
import { 
  getBooksWithUnlockStatus, 
  getFoundationStats, 
  getMostRecentUnlock,
  getTotalBookCount 
} from '@/lib/books/booksService';
import { getReadingStats } from '@/lib/books/readingListService';
import { FOUNDATIONS_ARRAY } from '@/lib/constants/foundations';

// Component imports
import { LibraryHeader } from './components/LibraryHeader';
import { RecentUnlockSpotlight } from './components/RecentUnlockSpotlight';
import { RecommendedBooks } from './components/RecommendedBooks';
import { FoundationProgressList } from './components/FoundationProgressList';
import { NoUnlockedBooks, LoadingError } from './components/EmptyStates';
import { LibraryClientWrapper } from './LibraryClientWrapper';

export const metadata = {
  title: 'My Library | RelationFlips Dashboard',
  description: 'Your personalized relationship book library with expert recommendations'
};

export default async function DashboardLibraryPage() {
  const { userId } = await auth();
  
  if (!userId) {
    redirect('/sign-in');
  }

  // Parallel data fetching with error handling
  try {
    const [booksWithStatus, foundationStats, recentUnlock, totalBooks, readingStats] = await Promise.all([
      getBooksWithUnlockStatus(userId),
      getFoundationStats(userId),
      getMostRecentUnlock(userId),
      getTotalBookCount(),
      getReadingStats(userId)
    ]);

    // Check if user has any unlocked books
    const unlockedBooks = booksWithStatus.filter(b => b.isUnlocked);
    const hasUnlockedBooks = unlockedBooks.length > 0;

    // Show empty state if no books unlocked
    if (!hasUnlockedBooks) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-peach-50 via-coral-50 to-white py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <NoUnlockedBooks />
          </div>
        </div>
      );
    }

    // Get locked books for recommendations (top-rated from unexplored foundations)
    const lockedBooks = booksWithStatus.filter(b => !b.isUnlocked);
    const recommendedBooks = lockedBooks
      .sort((a, b) => (b.rating || 0) - (a.rating || 0))
      .slice(0, 6); // Increased from 3 to 6 for carousel

    // Create foundation stats map
    const statsMap = new Map(
      foundationStats.map(s => [s.foundation, s])
    );

    // Build foundations with books and stats
    const foundationsWithBooks = FOUNDATIONS_ARRAY.map(foundation => {
      const stats = statsMap.get(foundation.id) || {
        foundation: foundation.id,
        totalBooks: 0,
        unlockedBooks: 0,
        primaryBooks: 0,
        secondaryBooks: 0,
        tertiaryBooks: 0,
        hasBooks: false
      };
      
      const foundationBooks = booksWithStatus.filter(
        b => b.foundation === foundation.id
      );

      return {
        ...foundation,
        stats,
        books: foundationBooks,
        hasBooks: foundationBooks.length > 0
      };
    });

    // Get foundation IDs that have books for filter component
    const foundationsWithBooksIds = foundationsWithBooks
      .filter(f => f.hasBooks)
      .map(f => f.id);

    return (
      <div className="min-h-screen bg-gradient-to-br from-peach-50 via-coral-50 to-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Header with Stats */}
          <LibraryHeader
            totalBooks={totalBooks}
            stats={readingStats}
          />

          {/* Client-side Interactive Wrapper */}
          <LibraryClientWrapper
            recentUnlock={recentUnlock}
            recommendedBooks={recommendedBooks}
            foundationsWithBooks={foundationsWithBooks}
            foundationsWithBooksIds={foundationsWithBooksIds}
          />

          {/* Explore Public Library CTA */}
          <div className="text-center pt-8 pb-4">
            <div className="inline-block p-6 bg-white rounded-2xl shadow-lg">
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Want to See More Books?
              </h3>
              <p className="text-gray-600 mb-4">
                Browse our complete library of relationship books
              </p>
              <Link
                href="/library"
                className="
                  inline-flex items-center gap-2
                  text-coral-500 font-semibold
                  hover:text-coral-600 transition-colors
                "
              >
                Browse Complete Library ({totalBooks} books) →
              </Link>
            </div>
          </div>

        </div>
      </div>
    );
  } catch (error) {
    console.error('Error loading library:', error);
    
    // Error state with retry
    return (
      <div className="min-h-screen bg-gradient-to-br from-peach-50 via-coral-50 to-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <LoadingError onRetry={() => window.location.reload()} />
        </div>
      </div>
    );
  }
}

// Loading state
export function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-peach-50 via-coral-50 to-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="animate-pulse space-y-8">
          <div className="h-32 bg-gray-200 rounded-2xl" />
          <div className="h-96 bg-gray-200 rounded-2xl" />
          <div className="h-64 bg-gray-200 rounded-2xl" />
        </div>
      </div>
    </div>
  );
}
