// File: components/library/BookDetailModal.tsx
// Created: 2026-01-08
// Version: 1.3.1
// Last Version: 1.3.0
// RelationFlips™ - Elite Book Detail Modal (Headless UI)
// CHANGES v1.3.1: Mobile optimizations - reduced padding (p-6 mobile), smaller close button, better spacing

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
        {/* Elegant Backdrop */}
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/70 backdrop-blur-md" />
        </Transition.Child>

        {/* Modal Container */}
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-5xl transform overflow-hidden rounded-3xl bg-white shadow-2xl transition-all">
                {/* Close Button - Mobile optimized */}
                <button
                  onClick={onClose}
                  className="
                    absolute top-4 right-4 lg:top-6 lg:right-6 z-10
                    rounded-full bg-white/95 p-2 lg:p-2.5
                    text-gray-400 hover:text-gray-600 hover:bg-white
                    transition-all duration-200
                    shadow-lg hover:shadow-xl
                    focus:outline-none focus:ring-2 focus:ring-coral-500/50 focus:ring-offset-2
                  "
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4 lg:w-5 lg:h-5" />
                </button>

                {/* Two-Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-5">
                  
                  {/* LEFT: Book Cover - Mobile optimized spacing */}
                  <div className="lg:col-span-2 bg-gradient-to-br from-gray-50 to-gray-100/50 flex items-start justify-center pt-8 lg:pt-12 pb-6 lg:pb-8 px-6 lg:px-10">
                    <div className="w-full max-w-[280px]">
                      {book.cover_image_url ? (
                        <img
                          src={book.cover_image_url}
                          alt={`${book.title} by ${book.author}`}
                          className="w-full aspect-[2/3] object-contain rounded-xl shadow-2xl ring-1 ring-black/5"
                        />
                      ) : (
                        <div className="w-full aspect-[2/3] bg-gradient-to-br from-coral-500 to-coral-600 rounded-xl shadow-2xl flex items-center justify-center p-6 ring-1 ring-black/5">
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

                  {/* RIGHT: Book Details - Mobile optimized */}
                  <div className="lg:col-span-3 p-6 lg:p-12 overflow-y-auto max-h-[calc(100vh-8rem)]">
                    
                    {/* Title & Author */}
                    <div className="mb-6">
                      <Dialog.Title className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-3">
                        {book.title}
                      </Dialog.Title>
                      <p className="text-lg text-gray-600">
                        by {book.author}
                      </p>
                    </div>

                    {/* Rating */}
                    {book.rating && (
                      <div className="flex items-center gap-3 mb-8 pb-8 border-b border-gray-100">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-5 h-5 ${
                                i < Math.floor(book.rating || 0)
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'fill-gray-200 text-gray-200'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-base font-semibold text-gray-900">
                          {book.rating}/5
                        </span>
                        {book.review_count && (
                          <span className="text-sm text-gray-500">
                            ({book.review_count.toLocaleString()} reviews)
                          </span>
                        )}
                      </div>
                    )}

                    {/* About This Book */}
                    <div className="mb-8">
                      <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                        <div className="h-px flex-1 bg-gradient-to-r from-coral-200 to-transparent"></div>
                        <span>About This Book</span>
                        <div className="h-px flex-1 bg-gradient-to-l from-coral-200 to-transparent"></div>
                      </h3>
                      <Dialog.Description className="text-base text-gray-700 leading-relaxed space-y-4">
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

                    {/* Topics & Categories */}
                    <div className="mb-8">
                      <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                        <div className="h-px flex-1 bg-gradient-to-r from-coral-200 to-transparent"></div>
                        <span>Topics & Categories</span>
                        <div className="h-px flex-1 bg-gradient-to-l from-coral-200 to-transparent"></div>
                      </h3>
                      
                      <div className="space-y-5">
                        {/* Foundation(s) */}
                        {(foundation || relatedFoundations.length > 0) && (
                          <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Foundation(s)</p>
                            <div className="flex flex-wrap gap-2">
                              {foundation && (
                                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-coral-500 text-white border border-coral-600 shadow-sm">
                                  <Target className="w-3.5 h-3.5" />
                                  <span>{foundation.name}</span>
                                </div>
                              )}
                              {relatedFoundations.map((relatedFoundation, i) => (
                                <div 
                                  key={i}
                                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white text-teal-700 border-2 border-teal-400 shadow-sm"
                                >
                                  <Link2 className="w-3.5 h-3.5" />
                                  <span>{relatedFoundation.name}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Vibe */}
                        {book.vibe_level && (
                          <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Vibe</p>
                            <Badge variant="vibe">
                              {book.vibe_level}
                            </Badge>
                          </div>
                        )}

                        {/* Tags */}
                        {book.micro_journey_tags && book.micro_journey_tags.length > 0 && (
                          <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Tags</p>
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
                    </div>

                    {/* CTAs - Refined Buttons */}
                    <div className="space-y-3 pt-6 border-t border-gray-100">
                      {/* Amazon CTA */}
                      <a
                        href={amazonUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          flex items-center justify-center gap-2
                          w-full rounded-full 
                          bg-gradient-to-r from-coral-500 to-coral-600 
                          px-6 py-3.5 text-base font-semibold text-white 
                          shadow-lg hover:shadow-xl
                          hover:from-coral-600 hover:to-coral-700 
                          transition-all duration-200
                          focus:outline-none focus:ring-2 focus:ring-coral-500/50 focus:ring-offset-2
                        "
                      >
                        <ExternalLink className="w-5 h-5" />
                        <span>Buy on Amazon</span>
                      </a>

                      {/* Audible CTA */}
                      {audibleUrl && (
                        <a
                          href={audibleUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="
                            flex items-center justify-center gap-2
                            w-full rounded-full 
                            bg-white border-2 border-gray-300
                            px-6 py-3.5 text-base font-semibold text-gray-700 
                            shadow-md hover:shadow-lg
                            hover:border-gray-400 hover:bg-gray-50
                            transition-all duration-200
                            focus:outline-none focus:ring-2 focus:ring-gray-400/50 focus:ring-offset-2
                          "
                        >
                          <ExternalLink className="w-5 h-5" />
                          <span>Listen on Audible</span>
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
