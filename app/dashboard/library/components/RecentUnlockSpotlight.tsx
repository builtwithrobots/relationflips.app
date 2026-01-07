// File: app/dashboard/library/components/RecentUnlockSpotlight.tsx
// Created: 2026-01-06
// Version: 3.0.0
// Last Version: 2.0.0
// RelationFlips™ - Recent Unlock Hero Spotlight (Simplified with Badge System)
// CHANGES v3.0.0: Changed to "Latest Unlock", single Amazon button, badge-based tags with micro journey support

'use client';

import React from 'react';
import { type LucideIcon } from 'lucide-react';
import { BookCard } from '@/components/library/BookCard';
import { Badge } from '@/components/ui/badge';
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

  // Helper function to capitalize vibe level
  const capitalizeVibe = (vibe: string | null) => {
    if (!vibe) return null;
    return vibe.charAt(0).toUpperCase() + vibe.slice(1);
  };

  // Helper function to capitalize foundation
  const capitalizeFoundation = (foundation: string) => {
    return foundation.charAt(0).toUpperCase() + foundation.slice(1);
  };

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

          {/* Badge Tags - Flush Left */}
          <div className="flex flex-wrap gap-2 pt-2">
            {/* Foundation Badge */}
            {foundation && (
              <Badge 
                variant="foundation" 
                size="sm" 
                foundationColor={foundation.color}
              >
                {capitalizeFoundation(book.foundation)}
              </Badge>
            )}

            {/* Audible Badge - Conditional */}
            {book.audible_available && (
              <Badge variant="info" size="sm">
                Audible Available
              </Badge>
            )}

            {/* Vibe Badge - Conditional */}
            {book.vibe_level && (
              <Badge variant="default" size="sm">
                {capitalizeVibe(book.vibe_level)}
              </Badge>
            )}

            {/* First Micro Journey Tag Only */}
            {book.micro_journey_tags && book.micro_journey_tags.length > 0 && (
              <Badge variant="default" size="sm">
                {book.micro_journey_tags[0]}
              </Badge>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
