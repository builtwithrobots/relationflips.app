// File: app/dashboard/library/page.tsx
// Created: 2026-01-06
// Version: 1.1.1
// Last Version: 1.1.0
// RelationFlips™ - Dashboard Library with Foundation-Specific Icons
// CHANGES v1.1.1: Fixed TypeScript error with Lucide icon className prop

import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { TrendingUp } from 'lucide-react';
import { BookCard } from '@/components/library/BookCard';
import { FoundationProgress } from '@/components/library/FoundationProgress';
import { 
  getBooksWithUnlockStatus, 
  getFoundationStats, 
  getMostRecentUnlock,
  getTotalBookCount 
} from '@/lib/books/booksService';
import { FOUNDATIONS } from '@/lib/books/constants';

export const metadata = {
  title: 'My Library | RelationFlips Dashboard',
  description: 'Your personalized relationship book library with expert recommendations'
};

export default async function DashboardLibraryPage() {
  const { userId } = await auth();
  
  if (!userId) {
    redirect('/sign-in');
  }

  // Fetch all library data
  const [booksWithStatus, foundationStats, recentUnlock, totalBooks] = await Promise.all([
    getBooksWithUnlockStatus(userId),
    getFoundationStats(userId),
    getMostRecentUnlock(userId),
    getTotalBookCount()
  ]);

  // Get unlocked books for recommendations
  const unlockedBooks = booksWithStatus.filter(b => b.isUnlocked);
  const lockedBooks = booksWithStatus.filter(b => !b.isUnlocked);
  
  // Get 3 recommended locked books (highest rated from foundations user hasn't explored)
  const recommendedBooks = lockedBooks
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, 3);

  // Create foundation stats map
  const statsMap = new Map(
    foundationStats.map(s => [s.foundation, s])
  );

  // Get foundations with books (for display)
  const foundationsWithBooks = FOUNDATIONS.map(foundation => {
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

  // Get foundation icon for recent unlock
  const recentUnlockFoundation = recentUnlock 
    ? FOUNDATIONS.find(f => f.id === recentUnlock.foundation)
    : null;
  const RecentUnlockIcon = recentUnlockFoundation?.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-peach-50 via-coral-50 to-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Your Library
          </h1>
          <p className="text-gray-600">
            {totalBooks > 0 
              ? `${totalBooks} expert-curated books to deepen your relationship`
              : 'Expert-curated books to deepen your relationship'}
          </p>
        </div>

        {/* Hero Spotlight - Recent Unlock */}
        {recentUnlock && RecentUnlockIcon && (
          <section className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center gap-2 mb-4">
              <RecentUnlockIcon className="w-5 h-5 text-coral-500" aria-hidden="true" />
              <h2 className="text-xl font-bold text-gray-900">
                Just Unlocked
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <BookCard book={recentUnlock} isHero />
              
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  {recentUnlock.why_it_matters || recentUnlock.summary}
                </p>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <a 
                    href={`https://www.amazon.com/dp/${recentUnlock.asin}?tag=YOUR_AFFILIATE_TAG`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      flex-1 bg-coral-500 text-white 
                      px-6 py-3 rounded-full 
                      font-semibold text-center
                      hover:bg-coral-600 transition-colors
                    "
                  >
                    Buy on Amazon
                  </a>
                  <button className="
                    flex-1 border-2 border-gray-300 text-gray-700
                    px-6 py-3 rounded-full 
                    font-semibold
                    hover:border-gray-400 transition-colors
                  ">
                    Add to Reading List
                  </button>
                </div>
                
                {recentUnlock.review_count && (
                  <p className="text-sm text-gray-600">
                    ⭐ {recentUnlock.review_count.toLocaleString()} readers
                  </p>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Recommended for You */}
        {recommendedBooks.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                {/* Use foundation icon for first recommended book */}
                {(() => {
                  const firstBookFoundation = FOUNDATIONS.find(
                    f => f.id === recommendedBooks[0].foundation
                  );
                  const FirstBookIcon = firstBookFoundation?.icon;
                  return FirstBookIcon ? (
                    <FirstBookIcon className="w-5 h-5 text-coral-500" aria-hidden="true" />
                  ) : null;
                })()}
                <h2 className="text-2xl font-bold text-gray-900">
                  Recommended for You
                </h2>
              </div>
              <span className="text-sm text-gray-600">
                Based on your progress
              </span>
            </div>
            
            <div className="
              flex gap-4 overflow-x-auto pb-4
              scrollbar-hide
            ">
              {recommendedBooks.map(book => (
                <BookCard
                  key={book.id}
                  book={book}
                  showReaderCount={false}
                />
              ))}
            </div>
          </section>
        )}

        {/* Foundation Progress */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-coral-500" />
            <h2 className="text-2xl font-bold text-gray-900">
              Your Progress
            </h2>
          </div>
          
          <div className="space-y-4">
            {foundationsWithBooks.map(foundation => (
              <FoundationProgress
                key={foundation.id}
                stats={foundation.stats}
                books={foundation.books}
              />
            ))}
          </div>
        </section>

        {/* Explore All CTA */}
        {lockedBooks.length > 0 && (
          <div className="text-center pt-8">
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
        )}

      </div>
    </div>
  );
}
