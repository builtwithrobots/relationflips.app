// File: app/dashboard/library/components/EmptyStates.tsx
// Created: 2026-01-06
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Library Empty States (All Scenarios)
// CHANGES v1.0.0: Initial implementation covering all empty state scenarios

'use client';

import React from 'react';
import Link from 'next/link';
import { BookOpen, Sparkles, Search, TrendingUp, Heart } from 'lucide-react';

interface EmptyStateProps {
  type: 
    | 'no-books-unlocked'
    | 'no-search-results'
    | 'no-books-in-foundation'
    | 'all-completed'
    | 'loading-error';
  searchQuery?: string;
  foundationName?: string;
  onRetry?: () => void;
}

export function EmptyState({ type, searchQuery, foundationName, onRetry }: EmptyStateProps) {
  
  // No Books Unlocked Yet
  if (type === 'no-books-unlocked') {
    return (
      <div className="text-center py-16 px-4">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-coral-100 mb-6">
          <BookOpen className="w-10 h-10 text-coral-500" />
        </div>
        
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          Your Library Awaits
        </h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          Complete FlipSessions to unlock expertly curated relationship books tailored to your journey.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/dashboard/sessions"
            className="
              inline-flex items-center justify-center gap-2
              bg-coral-500 text-white 
              px-8 py-4 rounded-full 
              font-semibold
              hover:bg-coral-600 transition-colors
              shadow-lg hover:shadow-xl
            "
          >
            <Sparkles className="w-5 h-5" />
            Start a FlipSession
          </Link>
          
          <Link
            href="/plus"
            className="
              inline-flex items-center justify-center gap-2
              border-2 border-coral-500 text-coral-500
              px-8 py-4 rounded-full 
              font-semibold
              hover:bg-coral-50 transition-colors
            "
          >
            <TrendingUp className="w-5 h-5" />
            Upgrade to Plus
          </Link>
        </div>

        <div className="mt-12 p-6 bg-peach-50 rounded-xl max-w-lg mx-auto">
          <h3 className="font-semibold text-gray-900 mb-2">
            How to Unlock Books
          </h3>
          <ul className="text-sm text-gray-700 space-y-2 text-left">
            <li className="flex items-start gap-2">
              <span className="text-coral-500 font-bold">1.</span>
              <span>Complete a FlipSession with your partner</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-coral-500 font-bold">2.</span>
              <span>Unlock 3 books based on your session foundation & vibe</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-coral-500 font-bold">3.</span>
              <span>Build your personalized relationship library over time</span>
            </li>
          </ul>
        </div>
      </div>
    );
  }

  // No Search Results
  if (type === 'no-search-results') {
    return (
      <div className="text-center py-16 px-4">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 mb-6">
          <Search className="w-10 h-10 text-gray-400" />
        </div>
        
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          No Books Found
        </h2>
        <p className="text-gray-600 mb-4 max-w-md mx-auto">
          We couldn't find any books matching <span className="font-semibold">"{searchQuery}"</span>
        </p>
        <p className="text-sm text-gray-500">
          Try adjusting your search or browsing by foundation
        </p>
      </div>
    );
  }

  // No Books in Foundation Yet
  if (type === 'no-books-in-foundation') {
    return (
      <div className="text-center py-12 px-4">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
          <BookOpen className="w-8 h-8 text-gray-400" />
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          {foundationName} Books Coming Soon
        </h3>
        <p className="text-gray-600 text-sm max-w-md mx-auto">
          We're curating expert recommendations for this foundation. Check back soon!
        </p>
      </div>
    );
  }

  // All Books Completed
  if (type === 'all-completed') {
    return (
      <div className="text-center py-16 px-4">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6">
          <Heart className="w-10 h-10 text-green-500" />
        </div>
        
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          Amazing Progress! 🎉
        </h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          You've read all your unlocked books! Keep completing FlipSessions to unlock more relationship wisdom.
        </p>

        <Link
          href="/dashboard/sessions"
          className="
            inline-flex items-center justify-center gap-2
            bg-coral-500 text-white 
            px-8 py-4 rounded-full 
            font-semibold
            hover:bg-coral-600 transition-colors
            shadow-lg hover:shadow-xl
          "
        >
          <Sparkles className="w-5 h-5" />
          Continue Your Journey
        </Link>
      </div>
    );
  }

  // Loading Error
  if (type === 'loading-error') {
    return (
      <div className="text-center py-16 px-4">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-100 mb-6">
          <span className="text-4xl">⚠️</span>
        </div>
        
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          Unable to Load Library
        </h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          We encountered an error loading your books. Please try again.
        </p>

        <button
          onClick={onRetry}
          className="
            inline-flex items-center justify-center gap-2
            bg-coral-500 text-white 
            px-8 py-4 rounded-full 
            font-semibold
            hover:bg-coral-600 transition-colors
          "
        >
          Try Again
        </button>

        <p className="text-sm text-gray-500 mt-6">
          If the problem persists, please{' '}
          <Link href="/support" className="text-coral-500 hover:underline">
            contact support
          </Link>
        </p>
      </div>
    );
  }

  return null;
}

// Convenience exports for specific empty states
export function NoUnlockedBooks() {
  return <EmptyState type="no-books-unlocked" />;
}

export function NoSearchResults({ query }: { query: string }) {
  return <EmptyState type="no-search-results" searchQuery={query} />;
}

export function NoBooksInFoundation({ foundationName }: { foundationName: string }) {
  return <EmptyState type="no-books-in-foundation" foundationName={foundationName} />;
}

export function AllBooksCompleted() {
  return <EmptyState type="all-completed" />;
}

export function LoadingError({ onRetry }: { onRetry: () => void }) {
  return <EmptyState type="loading-error" onRetry={onRetry} />;
}
