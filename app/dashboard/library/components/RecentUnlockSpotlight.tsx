// File: app/dashboard/library/components/RecentUnlockSpotlight.tsx
// Created: 2026-01-06
// Version: 3.1.1
// Last Version: 3.1.0
// RelationFlips™ - Recent Unlock Hero Spotlight (Site-Wide Badge Consistency)
// CHANGES v3.1.1: Added Tag icon to micro journey badge for visual consistency

'use client';

import React from 'react';
import { type LucideIcon, Tag } from 'lucide-react';
import { BookCard } from '@/components/library/BookCard';
import { Badge } from '@/components/ui/Badge';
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
  const FoundationIcon: LucideIcon | undefined = foundation?.icon;

  const amazonUrl = `https://www.amazon.com/dp/${book.asin}?tag=YOUR_AFFILIATE_TAG`;

  return (
    <section className="bg-white rounded-2xl shadow-lg p-8">
      <div className="flex items-center gap-2 mb-6">
        {FoundationIcon && <FoundationIcon className="w-5 h-5 text-coral-500" />}
        <h2 className="text-xl font-bold text-gray-900">
          Latest Unlock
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
          
          {/* Single Amazon Button */}
          <div className="pt-2">
            <a 
              href={amazonUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-block w-full sm:w-auto
                bg-coral-500 text-white 
                px-8 py-3 rounded-full 
                font-semibold text-center
                hover:bg-coral-600 transition-colors
              "
            >
              Buy on Amazon
            </a>
          </div>

          {/* Badge Tags - Flush Left - Site-Wide Consistency */}
          <div className="flex flex-wrap gap-2 pt-2">
            {/* Foundation Badge - BLUE (matches admin) */}
            <Badge variant="foundation">
              {book.foundation}
            </Badge>

            {/* Audible Badge - GREEN (matches admin) */}
            {book.audible_available && (
              <Badge variant="success">
                Audible Available
              </Badge>
            )}

            {/* Vibe Badge - PURPLE (matches admin) */}
            {book.vibe_level && (
              <Badge variant="vibe">
                {book.vibe_level}
              </Badge>
            )}

            {/* First Micro Journey Tag - CORAL with Tag icon (matches admin) */}
            {book.micro_journey_tags && book.micro_journey_tags.length > 0 && (
              <Badge variant="tag" className="flex items-center gap-1">
                <Tag className="w-2.5 h-2.5" />
                {book.micro_journey_tags[0]}
              </Badge>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
