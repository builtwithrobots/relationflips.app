// File: app/library/page.tsx
// Created: 2026-01-07
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - Public Book Library Catalog
// CHANGES v1.2.0: Grid layout - static copy left, rotating carousel right

import { getAllBooks } from '@/lib/books/booksService';
import { LibraryClient } from './LibraryClient';
import { LibraryHeroCarousel } from './components/LibraryHeroCarousel';

export const metadata = {
  title: 'Book Library | RelationFlips',
  description: 'Browse our complete collection of expert-curated relationship books across 12 foundations'
};

export default async function LibraryPage() {
  // Fetch all books (public, no auth required)
  const books = await getAllBooks();

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section - Static Copy Left, Carousel Right */}
      <div className="relative isolate overflow-hidden bg-gradient-to-br from-peach-50 via-coral-50 to-white">
        <div className="mx-auto max-w-7xl px-6 pb-24 pt-10 sm:pb-32 lg:px-8 lg:py-40">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* LEFT: Static Copy */}
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                Your Complete Relationship Library
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Explore our curated collection of {books.length}+ expert-selected books across 12 relationship foundations. 
                From trust-building to communication mastery, find the perfect resource for your journey.
              </p>
              <div className="mt-10 flex items-center gap-x-6">
                <a
                  href="/pricing"
                  className="rounded-full bg-gradient-to-r from-coral-500 to-coral-600 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:from-coral-600 hover:to-coral-700 transition-all duration-200"
                >
                  Start Free Trial
                </a>
                <a 
                  href="/#features" 
                  className="text-sm font-semibold leading-6 text-gray-900 hover:text-coral-600 transition-colors"
                >
                  Learn more <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            {/* RIGHT: Rotating Book Carousel */}
            <div>
              <LibraryHeroCarousel books={books} />
            </div>
          </div>
        </div>
      </div>

      {/* Client-side interactive catalog */}
      <LibraryClient books={books} />
    </div>
  );
}
