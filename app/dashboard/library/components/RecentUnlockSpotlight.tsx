// File: app/dashboard/library/components/RecentUnlockSpotlight.tsx
// Created: 2026-01-06
// Version: 2.0.0
// Last Version: 1.0.0
// RelationFlips™ - Recent Unlock Hero Spotlight (Simplified Status System)
// CHANGES v2.0.0: Updated to use readingStatus field and single onStatusChange callback

'use client';

import React from 'react';
import { BookmarkPlus, CheckCircle, type LucideIcon } from 'lucide-react';
import { BookCard } from '@/components/library/BookCard';
import type { BookWithUnlockStatus, ReadingStatus } from '@/lib/books/types';
import { getFoundationById } from '@/lib/constants/foundations';

interface RecentUnlockSpotlightProps {
  book: BookWithUnlockStatus;
  onStatusChange?: (bookId: string, status: ReadingStatus) => Promise<void>;
}

export function RecentUnlockSpotlight({ 
  book,
  onStatusChange
}: RecentUnlockSpotlightProps) {
  const foundation = getFoundationById(book.foundation);
  const FoundationIcon: LucideIcon = foundation?.icon || BookmarkPlus;

  const amazonUrl = `https://www.amazon.com/dp/${book.asin}?tag=YOUR_AFFILIATE_TAG`;

  // Determine current status
  const currentStatus = book.readingStatus || 'next';
  const isReading = currentStatus === 'reading';
  const isCompleted = currentStatus === 'read';
  const isNext = currentStatus === 'next';

  return (
    <section className="bg-white rounded-2xl shadow-lg p-8">
      <div className="flex items-center gap-2 mb-6">
        <FoundationIcon className="w-5 h-5 text-coral-500" />
        <h2 className="text-xl font-bold text-gray-900">
          Just Unlocked
        </h2>
        {foundation && (
          <span className="text-sm text-gray-600">
            · {foundation.name}
          </span>
        )}
      </div>
      
      <div className="grid md:grid-cols-2 gap-8 items-center">
        {/* Book Card */}
        <div className="flex justify-center">
          <div className="max-w-[280px]">
            <BookCard 
              book={book} 
              isHero 
              onStatusChange={onStatusChange}
            />
          </div>
        </div>
        
        {/* Book Details */}
        <div className="space-y-4">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              {book.title}
            </h3>
            <p className="text-lg text-gray-600">
              by {book.author}
            </p>
          </div>

          <p className="text-gray-700 leading-relaxed">
            {book.why_it_matters || book.summary || 'A valuable addition to your relationship library.'}
          </p>

          {/* Rating Display */}
          {book.rating && (
            <div className="flex items-center gap-2">
              <div className="flex items-center">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span 
                    key={i}
                    className={`text-2xl ${
                      i < Math.floor(book.rating || 0) ? 'text-yellow-400' : 'text-gray-300'
                    }`}
                  >
                    ★
                  </span>
                ))}
              </div>
              <span className="text-sm text-gray-600">
                {book.rating}/5
                {book.review_count && ` · ${book.review_count.toLocaleString()} reviews`}
              </span>
            </div>
          )}
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a 
              href={amazonUrl}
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

            {/* Status Action Buttons */}
            {isNext && (
              <button 
                onClick={() => onStatusChange?.(book.id, 'reading')}
                className="
                  flex-1 border-2 border-coral-500 text-coral-600
                  px-6 py-3 rounded-full 
                  font-semibold
                  hover:bg-coral-50 transition-colors
                  flex items-center justify-center gap-2
                "
              >
                <BookmarkPlus className="w-5 h-5" />
                Start Reading
              </button>
            )}

            {isReading && (
              <button 
                onClick={() => onStatusChange?.(book.id, 'read')}
                className="
                  flex-1 border-2 border-green-500 text-green-600
                  px-6 py-3 rounded-full 
                  font-semibold
                  hover:bg-green-50 transition-colors
                  flex items-center justify-center gap-2
                "
              >
                <CheckCircle className="w-5 h-5" />
                Mark as Read
              </button>
            )}

            {isCompleted && (
              <div className="
                flex-1 border-2 border-green-500 text-green-600
                px-6 py-3 rounded-full 
                font-semibold text-center
                flex items-center justify-center gap-2
              ">
                <CheckCircle className="w-5 h-5" />
                Completed
              </div>
            )}
          </div>

          {/* Additional Metadata */}
          <div className="flex flex-wrap gap-2 text-xs text-gray-600 pt-2">
            {book.audible_available && (
              <span className="bg-gray-100 px-3 py-1 rounded-full">
                📖 Audible Available
              </span>
            )}
            {foundation && (
              <span 
                className="px-3 py-1 rounded-full"
                style={{ 
                  backgroundColor: `${foundation.color}20`,
                  color: foundation.color
                }}
              >
                {foundation.name}
              </span>
            )}
            {book.priority_level && (
              <span className="bg-gray-100 px-3 py-1 rounded-full capitalize">
                {book.priority_level} Priority
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
