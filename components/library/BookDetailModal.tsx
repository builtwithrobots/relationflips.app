// File: components/library/BookDetailModal.tsx
// Created: 2026-01-08
// Version: 1.2.1
// Last Version: 1.2.0
// RelationFlips™ - Elite Book Detail Modal (Headless UI)
// CHANGES v1.2.1: Made section labels more prominent (semibold + uppercase) for better visual hierarchy

'use client';

import React, { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { X, Star, ExternalLink, Target, Link2 } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { getFoundationById } from '@/lib/constants/foundations';
import type { Foundation } from '@/lib/constants/foundations';
import type { BookWithUnlockStatus } from '@/lib/books/types';

interface BookDetailModalProps {
  book: BookWithUnlockStatus | null;
  isOpen: boolean;
  onClose: () => void;
}

export function BookDetailModal({ book, isOpen, onClose }: BookDetailModalProps) {
  if (!book) return null;

  const foundation = getFoundationById(book.foundation);
  const relatedFoundations = book.related_foundations
    ?.map(rf => getFoundationById(rf))
    .filter((f): f is Foundation => f !== undefined) || [];
  
  const amazonUrl = `https://www.amazon.com/dp/${book.asin}?tag=YOUR_AFFILIATE_TAG`;
  const audibleUrl = book.audible_asin 
    ? `https://www.audible.com/pd/${book.audible_asin}?tag=YOUR_AFFILIATE_TAG`
    : null;

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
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
          <div className="flex min-h-full items-center justify-center p-4 md:p-6">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-200"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-150"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-4xl transform overflow-hidden rounded-2xl bg-white shadow-2xl transition-all">
                {/* Close Button - Fixed Top Right */}
                <button
                  onClick={onClose}
                  className="
                    absolute top-4 right-4 z-10
                    rounded-full bg-white/90 p-2
                    text-gray-400 hover:text-gray-600 hover:bg-white
                    transition-all duration-200
                    shadow-lg hover:shadow-xl
                    focus:outline-none focus:ring-2 focus:ring-coral-500
                  "
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Content Layout - Responsive */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-0 md:gap-8">
                  {/* LEFT: Book Cover (Mobile: Full Width, Desktop: 2 cols) */}
                  <div className="md:col-span-2 bg-gray-50 flex items-center justify-center p-8 md:p-6">
                    <div className="w-full max-w-[300px] md:max-w-none">
                      {book.cover_image_url ? (
                        <img
                          src={book.cover_image_url}
                          alt={`${book.title} by ${book.author}`}
                          className="w-full aspect-[2/3] object-contain rounded-lg shadow-xl"
                        />
                      ) : (
                        <div className="w-full aspect-[2/3] bg-coral-500 rounded-lg shadow-xl flex items-center justify-center p-6">
                          <div className="text-center">
                            <h3 className="text-xl font-bold text-white mb-2">
                              {book.title}
                            </h3>
                            <p className="text-white/90 text-sm">
                              {book.author}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* RIGHT: Book Details (Mobile: Full Width, Desktop: 3 cols) */}
                  <div className="md:col-span-3 p-6 md:p-8 md:pr-12 overflow-y-auto max-h-[calc(100vh-8rem)] md:max-h-[600px]">
                    {/* Title & Author */}
                    <div className="mb-4">
                      <Dialog.Title className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
                        {book.title}
                      </Dialog.Title>
                      <p className="text-base md:text-lg text-gray-600 mt-2">
                        by {book.author}
                      </p>
                    </div>

                    {/* Rating */}
                    {book.rating && (
                      <div className="flex items-center gap-2 mb-6">
                        <div className="flex items-center">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-5 h-5 ${
                                i < Math.floor(book.rating || 0)
                                  ? 'fill-yellow-400 text-yellow-400'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-base font-medium text-gray-900">
                          {book.rating}/5
                        </span>
                        {book.review_count && (
                          <span className="text-sm text-gray-500">
                            ({book.review_count.toLocaleString()} reviews)
                          </span>
                        )}
                      </div>
                    )}

                    {/* Summary/Description */}
                    <div className="mb-6">
                      <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">
                        About This Book
                      </h3>
                      <Dialog.Description className="text-sm md:text-base text-gray-700 leading-relaxed space-y-3">
                        {book.why_it_matters && (
                          <p>{book.why_it_matters}</p>
                        )}
                        {book.summary && book.summary !== book.why_it_matters && (
                          <p>{book.summary}</p>
                        )}
                        {!book.why_it_matters && !book.summary && (
                          <p className="text-gray-500 italic">
                            No description available for this book.
                          </p>
                        )}
                      </Dialog.Description>
                    </div>

                    {/* Badges - Organized by Type */}
                    <div className="mb-6">
                      <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">
                        Topics & Categories
                      </h3>
                      
                      {/* Primary Foundation */}
                      {foundation && (
                        <div className="mb-3">
                          <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Primary Foundation</p>
                          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-coral-500 text-white border-2 border-coral-500 w-fit">
                            <Target className="w-3.5 h-3.5" />
                            <span>{foundation.name}</span>
                          </div>
                        </div>
                      )}
                      
                      {/* Related Foundations */}
                      {relatedFoundations.length > 0 && (
                        <div className="mb-3">
                          <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Also Covers</p>
                          <div className="flex flex-wrap gap-2">
                            {relatedFoundations.map((relatedFoundation, i) => (
                              <div 
                                key={i}
                                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white text-teal-700 border-2 border-teal-500"
                              >
                                <Link2 className="w-3.5 h-3.5" />
                                <span>{relatedFoundation.name}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Vibe Level */}
                      {book.vibe_level && (
                        <div className="mb-3">
                          <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Vibe</p>
                          <Badge variant="vibe">
                            {book.vibe_level}
                          </Badge>
                        </div>
                      )}

                      {/* Micro Journey Tags */}
                      {book.micro_journey_tags && book.micro_journey_tags.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Tags</p>
                          <div className="flex flex-wrap gap-2">
                            {book.micro_journey_tags.map((tag, i) => (
                              <Badge key={i} variant="tag">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* CTAs */}
                    <div className="space-y-3 pt-4 border-t border-gray-200">
                      {/* Amazon CTA - Primary */}
                      <a
                        href={amazonUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          flex items-center justify-center gap-2
                          w-full rounded-full 
                          bg-gradient-to-r from-coral-500 to-coral-600 
                          px-6 py-3 text-base font-semibold text-white 
                          shadow-lg hover:from-coral-600 hover:to-coral-700 
                          transition-all duration-200
                          focus:outline-none focus:ring-2 focus:ring-coral-500 focus:ring-offset-2
                        "
                      >
                        <ExternalLink className="w-5 h-5" />
                        Buy on Amazon
                      </a>

                      {/* Audible CTA - Secondary */}
                      {audibleUrl && (
                        <a
                          href={audibleUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="
                            flex items-center justify-center gap-2
                            w-full rounded-full 
                            bg-white border-2 border-gray-300
                            px-6 py-3 text-base font-semibold text-gray-700
                            hover:border-gray-400 hover:bg-gray-50
                            transition-all duration-200
                            focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2
                          "
                        >
                          <ExternalLink className="w-5 h-5" />
                          Listen on Audible
                        </a>
                      )}
                    </div>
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
