// File: components/marketing/AnnouncementBanner.tsx
// Created: 2026-05-26
// Version: 1.0.0
// RelationFlips™ - Generic Announcement Banner
// Purpose: Reusable dismissible top banner. Controlled by NEXT_PUBLIC_ANNOUNCEMENT_BANNER_*
//   env vars so we can toggle promos/launch notices without code changes. Default OFF.
//
// Env vars:
//   NEXT_PUBLIC_ANNOUNCEMENT_BANNER_ENABLED  - "true" to render
//   NEXT_PUBLIC_ANNOUNCEMENT_BANNER_MESSAGE  - text to display
//   NEXT_PUBLIC_ANNOUNCEMENT_BANNER_CTA_LABEL - optional button label
//   NEXT_PUBLIC_ANNOUNCEMENT_BANNER_CTA_HREF  - optional button href
//   NEXT_PUBLIC_ANNOUNCEMENT_BANNER_ID         - bump this to re-show a previously dismissed banner

'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Link from 'next/link';

export interface AnnouncementBannerProps {
  className?: string;
}

export function AnnouncementBanner({ className = '' }: AnnouncementBannerProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  const enabled = process.env.NEXT_PUBLIC_ANNOUNCEMENT_BANNER_ENABLED === 'true';
  const message = process.env.NEXT_PUBLIC_ANNOUNCEMENT_BANNER_MESSAGE || '';
  const ctaLabel = process.env.NEXT_PUBLIC_ANNOUNCEMENT_BANNER_CTA_LABEL;
  const ctaHref = process.env.NEXT_PUBLIC_ANNOUNCEMENT_BANNER_CTA_HREF;
  const bannerId = process.env.NEXT_PUBLIC_ANNOUNCEMENT_BANNER_ID || 'default';
  const dismissKey = `announcementBannerDismissed:${bannerId}`;

  useEffect(() => {
    setIsMounted(true);
    if (localStorage.getItem(dismissKey) === 'true') {
      setIsVisible(false);
    }
  }, [dismissKey]);

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem(dismissKey, 'true');
  };

  if (!isMounted || !enabled || !message) return null;

  return (
    <AnimatePresence mode="wait">
      {isVisible && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className={`relative overflow-y-clip ${className}`}
        >
          <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-coral-500 shadow-lg">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-center py-2 gap-3">
                <p className="text-sm md:text-base font-semibold text-white text-center">
                  {message}
                </p>

                {ctaLabel && ctaHref && (
                  <Link
                    href={ctaHref}
                    className="px-4 py-1.5 text-sm font-bold text-purple-600 bg-white rounded-full hover:bg-white/90 transition-colors shadow-md hover:shadow-lg whitespace-nowrap"
                  >
                    {ctaLabel}
                  </Link>
                )}

                <button
                  onClick={handleDismiss}
                  className="flex-shrink-0 p-2 rounded-full hover:bg-white/20 transition-colors"
                  aria-label="Dismiss banner"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
