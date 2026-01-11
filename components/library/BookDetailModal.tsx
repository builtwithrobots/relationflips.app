// File: components/library/BookDetailModal.tsx
// Created: 2026-01-08
// Version: 1.4.1
// Last Version: 1.4.0
// RelationFlips™ - Elite Book Detail Modal (Headless UI)
// CHANGES v1.4.1: Reduced height (85vh), fixed scrolling on right panel only, elegant custom scrollbar, smaller book cover (240px)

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
              <Dialog.Panel className="w-full max-w-4xl max-h-[85vh] transform overflow-hidden rounded-2xl bg-white shadow-2xl transition-all flex flex-col">
                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="
                    absolute top-4 right-4 z-10
                    rounded-full bg-white/90 p-2
                    text-gray-400 hover:text-gray-600 hover:bg-white
                    transition-all duration-200
                    shadow-lg hover:shadow-xl
                    focus:outline-none focus:ring-2 focus:ring-coral-500/50
                  "
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Two-Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-5 flex-1 overflow-hidden">
                  
                  {/* LEFT: Book Cover - Fixed, no scroll */}
                  <div className="md:col-span-2 bg-gradient-to-br from-gray-50 to-gray-100/50 flex items-start justify-center pt-8 pb-8 px-8 overflow-hidden">
                    <div className="w-full max-w-[240px] mt-8">
                      {book.cover_image_url ? (
                        <img
                          src={book.cover_image_url}
                          alt={`${book.title} by ${book.author}`}
                          className="w-full aspect-[2/3] object-contain rounded-lg shadow-2xl"
                        />
                      ) : (
                        <div className="w-full aspect-[2/3] bg-gradient-to-br from-coral-500 to-coral-600 rounded-lg shadow-2xl flex items-center justify-center p-6">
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

                  {/* RIGHT: Book Details - Scrollable with elegant scrollbar */}
                  <div className="md:col-span-3 overflow-y-auto overflow-x-hidden">
                    <div className="p-6 md:p-8 pr-4 md:pr-6">
                      <style jsx>{`
                        div::-webkit-scrollbar {
                          width: 8px;
                        }
                        div::-webkit-scrollbar-track {
                          background: transparent;
                        }
                        div::-webkit-scrollbar-thumb {
                          background: #cbd5e1;
                          border-radius: 4px;
                        }
                        div::-webkit-scrollbar-thumb:hover {
                          background: #94a3b8;
                        }
                      `}</style>
                    
                    {/* Title & Author */}
                    <div className="mb-4">
                      <Dialog.Title className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
                        {book.title}
                      </Dialog.Title>
                      <p className="text-base md:text-lg text-gray-600 mt-2">
                        by {book.author}
                      </p>
                    </div>

                    {/* Rating & Badges */}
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
                        {book.audible_asin && (
                          <span className="ml-auto px-2.5 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-700 border border-orange-200">
                            Audible Available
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

                        {/* Divider */}
                        <div className="h-px bg-gradient-to-r from-coral-200 via-coral-100 to-transparent"></div>

                        {/* Vibe */}
                        {book.vibe_level && (
                          <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Vibe</p>
                            <Badge variant="vibe">
                              {book.vibe_level}
                            </Badge>
                          </div>
                        )}

                        {/* Divider */}
                        {book.micro_journey_tags && book.micro_journey_tags.length > 0 && (
                          <div className="h-px bg-gradient-to-r from-coral-200 via-coral-100 to-transparent"></div>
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

                    {/* CTA - Single Button with Divider Above */}
                    <div className="space-y-4 pt-6">
                      {/* Divider */}
                      <div className="h-px bg-gradient-to-r from-coral-200 via-coral-100 to-transparent"></div>
                      
                      {/* Amazon CTA */}
                      <a
                        href={amazonUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          flex items-center justify-center gap-2
                          w-full rounded-full 
                          bg-gradient-to-r from-coral-500 to-coral-600 
                          px-6 py-3 text-base font-semibold text-white 
                          shadow-lg hover:shadow-xl
                          hover:from-coral-600 hover:to-coral-700 
                          transition-all duration-200
                          focus:outline-none focus:ring-2 focus:ring-coral-500/50 focus:ring-offset-2
                        "
                      >
                        <ExternalLink className="w-5 h-5" />
                        <span>Buy on Amazon</span>
                      </a>
                    </div>
                    </div>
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
