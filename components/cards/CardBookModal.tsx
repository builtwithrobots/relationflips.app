// File: components/cards/CardBookModal.tsx
// Created: 2026-01-17
// Version: 1.0.0
// RelationFlips™ - Compact Book Recommendation Modal for Cards
// Purpose: Quick, scannable book info shown when user taps book icon on card

'use client';

import React, { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { X, Star, ExternalLink, Headphones, BookOpen } from 'lucide-react';
import type { FoundationBook } from '@/lib/books/types';

interface CardBookModalProps {
  book: FoundationBook | null;
  isOpen: boolean;
  onClose: () => void;
}

export function CardBookModal({ book, isOpen, onClose }: CardBookModalProps) {
  if (!book) return null;

  const amazonUrl = `https://www.amazon.com/dp/${book.asin}?tag=relationflip-20`;
  const audibleUrl = book.audible_asin
    ? `https://www.audible.com/pd/${book.audible_asin}?tag=relationflip-20`
    : null;

  // Truncate summary to ~2-3 sentences for quick scanning
  const truncatedSummary = book.summary
    ? book.summary.split('.').slice(0, 3).join('.') + (book.summary.split('.').length > 3 ? '.' : '')
    : null;

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-[9999]" onClose={onClose}>
        {/* Backdrop */}
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
        </Transition.Child>

        {/* Modal Container */}
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-200"
              enterFrom="opacity-0 scale-95 translate-y-4"
              enterTo="opacity-100 scale-100 translate-y-0"
              leave="ease-in duration-150"
              leaveFrom="opacity-100 scale-100 translate-y-0"
              leaveTo="opacity-0 scale-95 translate-y-4"
            >
              <Dialog.Panel className="w-full max-w-sm transform overflow-hidden rounded-2xl bg-white shadow-2xl transition-all">
                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="absolute top-3 right-3 z-10 rounded-full bg-gray-100 p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-coral-500/50"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Header with label */}
                <div className="bg-gradient-to-r from-coral-50 to-orange-50 px-5 pt-4 pb-3 border-b border-coral-100">
                  <div className="flex items-center gap-2 text-coral-600">
                    <BookOpen className="w-4 h-4" />
                    <span className="text-xs font-semibold uppercase tracking-wider">Recommended Read</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  {/* Book Info Row */}
                  <div className="flex gap-4 mb-4">
                    {/* Cover Image */}
                    {book.cover_image_url ? (
                      <img
                        src={book.cover_image_url}
                        alt={`${book.title} cover`}
                        className="w-20 h-28 object-cover rounded-lg shadow-md flex-shrink-0"
                      />
                    ) : (
                      <div className="w-20 h-28 bg-gradient-to-br from-coral-400 to-coral-500 rounded-lg shadow-md flex-shrink-0 flex items-center justify-center p-2">
                        <BookOpen className="w-8 h-8 text-white/80" />
                      </div>
                    )}

                    {/* Title, Author, Rating */}
                    <div className="flex-1 min-w-0">
                      <Dialog.Title className="text-base font-bold text-gray-900 leading-tight line-clamp-2">
                        {book.title}
                      </Dialog.Title>
                      <p className="text-sm text-gray-600 mt-1">
                        by {book.author}
                      </p>

                      {/* Rating */}
                      {book.rating && (
                        <div className="flex items-center gap-1.5 mt-2">
                          <div className="flex items-center">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3.5 h-3.5 ${
                                  i < Math.floor(Number(book.rating) || 0)
                                    ? 'fill-amber-400 text-amber-400'
                                    : 'text-gray-200'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-xs font-medium text-gray-700">
                            {book.rating}
                          </span>
                          {book.review_count && (
                            <span className="text-xs text-gray-400">
                              ({book.review_count.toLocaleString()})
                            </span>
                          )}
                        </div>
                      )}

                      {/* Audible badge */}
                      {book.audible_available && (
                        <div className="mt-2">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-700">
                            <Headphones className="w-3 h-3" />
                            Audible
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Summary */}
                  {truncatedSummary && (
                    <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-4">
                      {truncatedSummary}
                    </p>
                  )}

                  {/* Why we picked this */}
                  {book.why_it_matters && (
                    <div className="bg-gray-50 rounded-xl p-3 mb-4">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                        Why we picked this
                      </p>
                      <p className="text-sm text-gray-700 leading-relaxed line-clamp-3">
                        {book.why_it_matters}
                      </p>
                    </div>
                  )}

                  {/* CTA Buttons */}
                  <div className="flex gap-2">
                    <a
                      href={amazonUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-coral-500 to-coral-600 text-white text-sm font-semibold shadow-md hover:shadow-lg hover:from-coral-600 hover:to-coral-700 transition-all focus:outline-none focus:ring-2 focus:ring-coral-500/50"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Amazon
                    </a>
                    {audibleUrl && (
                      <a
                        href={audibleUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm font-semibold shadow-md hover:shadow-lg hover:from-orange-600 hover:to-orange-700 transition-all focus:outline-none focus:ring-2 focus:ring-orange-500/50"
                      >
                        <Headphones className="w-4 h-4" />
                        Audible
                      </a>
                    )}
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
