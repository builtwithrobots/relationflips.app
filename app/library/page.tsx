// File: app/library/page.tsx
// Created: 2026-01-07
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Public Book Library Catalog
// CHANGES v1.1.0: Replaced static hero with auto-rotating LibraryHeroCarousel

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
      {/* Hero Carousel - Rotating Book Showcase */}
      <LibraryHeroCarousel books={books} />

      {/* Client-side interactive catalog */}
      <LibraryClient books={books} />
    </div>
  );
}
