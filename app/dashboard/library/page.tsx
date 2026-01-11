// File: app/dashboard/library/page.tsx
// Created: 2026-01-06
// Version: 2.2.2
// Last Version: 2.2.1
// RelationFlips™ - Elite Dashboard Library with Personalized Title
// CHANGES v2.2.2: Capitalize first letter of userName (robmeister → Robmeister)

import { auth, currentUser } from '@clerk/nextjs/server';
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
import { NoUnlockedBooks, LoadingError } from './components/EmptyStates';
import { LibraryClientWrapper } from './LibraryClientWrapper';

export const metadata = {
  title: 'My Library | RelationFlips Dashboard',
  description: 'Your personalized relationship intelligence hub with expert recommendations'
};

export default async function DashboardLibraryPage() {
  const { userId } = await auth();
  
  if (!userId) {
    redirect('/sign-in');
  }

  // Fetch user data for personalized title with proper fallback chain
  const user = await currentUser();
  const rawName = user?.firstName || 
                  user?.fullName?.split(' ')[0] || 
                  user?.username || 
                  'Your';
  const userName = rawName.charAt(0).toUpperCase() + rawName.slice(1);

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
      .slice(0, 6);

    // Create foundation stats map
    const statsMap = new Map(
      foundationStats.map(s => [s.foundation, s])
    );

    // Build foundation data for client (ONLY SERIALIZABLE DATA - no icon components!)
    const foundationDataForClient = FOUNDATIONS_ARRAY.map(foundation => {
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

      // Return ONLY serializable data (no icon components!)
      return {
        id: foundation.id,
        name: foundation.name,
        description: foundation.description,
        color: foundation.color,
        stats,
        books: foundationBooks,
        hasBooks: foundationBooks.length > 0
      };
    });

    // Get foundation IDs that have books for filter component
    const foundationsWithBooksIds = foundationDataForClient
      .filter(f => f.hasBooks)
      .map(f => f.id);

    return (
      <div className="min-h-screen bg-gradient-to-br from-peach-50 via-coral-50 to-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Header WITH Personalized Title & Stats Tracker */}
          <LibraryHeader 
            userName={userName}
            totalBooks={totalBooks}
            stats={readingStats}
          />

          {/* Client-side Interactive Wrapper (Search/Filter moved to FoundationProgressList) */}
          <LibraryClientWrapper
            recentUnlock={recentUnlock}
            recommendedBooks={recommendedBooks}
            foundationData={foundationDataForClient}
            foundationsWithBooksIds={foundationsWithBooksIds}
          />

          {/* Orange CTA Banner - Bottom of Page */}
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl shadow-xl overflow-hidden">
            <div className="px-6 py-16 sm:py-20 lg:px-8">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Want to See More Books?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-lg text-orange-50">
                  Browse our complete library of {totalBooks}+ expert-curated relationship books. Discover your next read and unlock deeper insights into your relationships.
                </p>
                <div className="mt-8 flex items-center justify-center gap-x-6">
                  <Link
                    href="/library"
                    className="
                      rounded-full bg-white px-6 py-3
                      text-sm font-semibold text-orange-600
                      shadow-lg
                      hover:bg-orange-50
                      focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white
                      transition-all
                    "
                  >
                    Browse Complete Library
                  </Link>
                  <Link 
                    href="/how-it-works" 
                    className="text-sm font-semibold text-white hover:text-orange-50 transition-colors"
                  >
                    Learn more <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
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
          <div className="h-24 bg-gray-200 rounded-2xl" />
          <div className="h-96 bg-gray-200 rounded-2xl" />
          <div className="h-64 bg-gray-200 rounded-2xl" />
        </div>
      </div>
    </div>
  );
}
