// File: components/cards/CardBookModal.tsx
// Created: 2026-01-17
// Version: 1.0.0
// RelationFlips™ - Compact Book Recommendation Modal for Cards
// Purpose: Quick, scannable book info shown when user taps book icon on card

'use client';

import React, { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { X, Star, ExternalLink, BookOpen } from 'lucide-react';
import type { FoundationBook } from '@/lib/books/types';

interface CardBookModalProps {
  book: FoundationBook | null;
  isOpen: boolean;
  onClose: () => void;
}

export function CardBookModal({ book, isOpen, onClose }: CardBookModalProps) {
  if (!book) return null;

  const amazonUrl = `https://www.amazon.com/dp/${book.asin}?tag=relationflip-20`;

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
        <div className="fixed inset-0 overflow-hidden">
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
              <Dialog.Panel className="w-full max-w-sm max-h-[85vh] transform overflow-hidden rounded-2xl bg-white shadow-2xl transition-all flex flex-col">
                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="absolute top-3 right-3 z-10 rounded-full bg-gray-100 p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-coral-500/50"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Header with label */}
                <div className="bg-gradient-to-r from-coral-50 to-orange-50 px-5 pt-4 pb-3 border-b border-coral-100 flex-shrink-0">
                  <div className="flex items-center gap-2 text-coral-600">
                    <BookOpen className="w-4 h-4" />
                    <span className="text-xs font-semibold uppercase tracking-wider">Recommended Read</span>
                  </div>
                </div>

                {/* Book Info Row - Fixed */}
                <div className="px-5 pt-4 pb-3 flex-shrink-0">
                  <div className="flex gap-4">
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
                    </div>
                  </div>
                </div>

                {/* Copy Section - Scrollable */}
                <div className="px-5 pb-4 overflow-y-auto flex-1 min-h-0">
                  {/* Summary */}
                  {book.summary && (
                    <p className="text-sm text-gray-600 leading-relaxed mb-4">
                      {book.summary}
                    </p>
                  )}

                  {/* Why we picked this */}
                  {book.why_it_matters && (
                    <div className="bg-gray-50 rounded-xl p-3">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                        Why we picked this
                      </p>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {book.why_it_matters}
                      </p>
                    </div>
                  )}
                </div>

                {/* Footer - Fixed */}
                <div className="px-5 py-4 border-t border-gray-100 bg-white flex-shrink-0">
                  <a
                    href={amazonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-coral-500 to-coral-600 text-white text-sm font-semibold shadow-md hover:shadow-lg hover:from-coral-600 hover:to-coral-700 transition-all focus:outline-none focus:ring-2 focus:ring-coral-500/50"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View on Amazon
                  </a>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
