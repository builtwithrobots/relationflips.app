// File: app/rfadmin/books/components/book-research/book-card.tsx
// Created: 2026-01-01
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Book Display Card Component
// CHANGES: Initial extraction from build-ai-tab.tsx

'use client';

import React from 'react';
import { Star, Headphones, Plus, RefreshCw, ExternalLink, BookOpen, Tag } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { BookResearchResult } from '@/app/rfadmin/books/types';

interface BookCardProps {
  bookData: BookResearchResult;
  onAddToLibrary: (bookData: BookResearchResult) => void;
  onUpdateExisting: (bookData: BookResearchResult) => void;
}

export function BookCard({ bookData, onAddToLibrary, onUpdateExisting }: BookCardProps) {
  return (
    <div className="mt-3 bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
      {bookData.existingBook && (
        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-start gap-2">
            <BookOpen className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium text-blue-900 mb-1">
                This book already exists in your library
              </p>
              <div className="text-xs text-blue-700 space-y-1">
                <p><strong>Foundation:</strong> {bookData.existingBook.foundation}</p>
                <p><strong>Vibe:</strong> {bookData.existingBook.vibe_level}</p>
                <p><strong>Priority:</strong> {bookData.existingBook.priority_level}</p>
                {bookData.existingBook.micro_journey_tags.length > 0 && (
                  <div className="flex items-start gap-1 mt-2">
                    <Tag className="w-3 h-3 mt-0.5" />
                    <div className="flex flex-wrap gap-1">
                      {bookData.existingBook.micro_journey_tags.map((tag) => (
                        <span key={tag} className="px-1.5 py-0.5 bg-blue-100 text-blue-700 rounded text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex gap-4">
        {bookData.coverImageUrl && (
          <img src={bookData.coverImageUrl} alt={bookData.title} className="w-24 h-32 object-cover rounded shadow-sm" />
        )}
        <div className="flex-1">
          <h4 className="font-semibold text-gray-900 mb-1">{bookData.title}</h4>
          <p className="text-sm text-gray-600 mb-2">by {bookData.author}</p>

          {bookData.rating && (
            <div className="flex items-center gap-2 mb-2">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="text-sm font-medium text-gray-900">{bookData.rating}</span>
              </div>
              {bookData.reviewCount && (
                <span className="text-xs text-gray-500">({bookData.reviewCount.toLocaleString()} reviews)</span>
              )}
            </div>
          )}

          {bookData.audibleAvailable && (
            <div className="flex items-center gap-1 mb-3">
              <Headphones className="w-4 h-4 text-blue-600" />
              <span className="text-xs font-medium text-blue-600">Audible Available</span>
            </div>
          )}

          {bookData.suggestedTags && bookData.suggestedTags.length > 0 && (
            <div className="mb-3">
              <p className="text-xs font-medium text-gray-700 mb-1">Suggested Tags:</p>
              <div className="flex flex-wrap gap-1">
                {bookData.suggestedTags.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 bg-coral-50 text-coral-700 rounded text-xs font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {bookData.summary && (
            <p className="text-sm text-gray-700 mb-3 line-clamp-3">{bookData.summary}</p>
          )}

          <div className="flex gap-2 flex-wrap">
            {bookData.existingBook ? (
              <Button size="sm" onClick={() => onUpdateExisting(bookData)}>
                <RefreshCw className="w-4 h-4 mr-1" />
                Update Existing
              </Button>
            ) : (
              <Button size="sm" onClick={() => onAddToLibrary(bookData)}>
                <Plus className="w-4 h-4 mr-1" />
                Add to Library
              </Button>
            )}
            <Button size="sm" variant="outline" onClick={() => window.open(`https://www.amazon.com/dp/${bookData.asin}`, '_blank')}>
              <ExternalLink className="w-4 h-4 mr-1" />
              View on Amazon
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
