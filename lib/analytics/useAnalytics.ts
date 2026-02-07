// File: lib/analytics/useAnalytics.ts
// Created: 2026-02-07
// Version: 1.0.0
// RelationFlips™ - Analytics React Hook
// Purpose: Convenient hook for using analytics in React components

'use client';

import { useCallback } from 'react';
import {
  event,
  trackWaitlistSignup,
  trackPurchase,
  trackBeginCheckout,
  trackNewsletterSignup,
  trackFlipSessionStart,
  trackFlipSessionComplete,
  trackViewPricing,
  trackAddToCart,
  trackOutboundLink,
} from './google-analytics';

/**
 * useAnalytics Hook
 *
 * Provides analytics tracking functions for use in React components
 * Wraps Google Analytics functions with useCallback for performance
 *
 * @example
 * ```tsx
 * const analytics = useAnalytics();
 *
 * const handleSignup = (email: string) => {
 *   analytics.trackWaitlistSignup(email);
 * };
 * ```
 */
export function useAnalytics() {
  const trackEvent = useCallback(
    ({
      action,
      category,
      label,
      value,
    }: {
      action: string;
      category: string;
      label?: string;
      value?: number;
    }) => {
      event({ action, category, label, value });
    },
    []
  );

  const waitlistSignup = useCallback((email: string) => {
    trackWaitlistSignup(email);
  }, []);

  const purchase = useCallback(
    ({
      value,
      transactionId,
      currency,
      items,
    }: {
      value: number;
      transactionId: string;
      currency?: string;
      items?: Array<{
        item_id: string;
        item_name: string;
        price: number;
        quantity: number;
      }>;
    }) => {
      trackPurchase({ value, transactionId, currency, items });
    },
    []
  );

  const beginCheckout = useCallback(
    ({
      value,
      currency,
      items,
    }: {
      value: number;
      currency?: string;
      items?: Array<{
        item_id: string;
        item_name: string;
        price: number;
      }>;
    }) => {
      trackBeginCheckout({ value, currency, items });
    },
    []
  );

  const newsletterSignup = useCallback((email: string) => {
    trackNewsletterSignup(email);
  }, []);

  const flipSessionStart = useCallback(
    ({
      deckId,
      deckName,
      sessionType,
    }: {
      deckId: string;
      deckName: string;
      sessionType: string;
    }) => {
      trackFlipSessionStart({ deckId, deckName, sessionType });
    },
    []
  );

  const flipSessionComplete = useCallback(
    ({
      deckId,
      deckName,
      cardsCompleted,
      durationMinutes,
    }: {
      deckId: string;
      deckName: string;
      cardsCompleted: number;
      durationMinutes: number;
    }) => {
      trackFlipSessionComplete({
        deckId,
        deckName,
        cardsCompleted,
        durationMinutes,
      });
    },
    []
  );

  const viewPricing = useCallback(() => {
    trackViewPricing();
  }, []);

  const addToCart = useCallback(
    ({
      itemId,
      itemName,
      price,
    }: {
      itemId: string;
      itemName: string;
      price: number;
    }) => {
      trackAddToCart({ itemId, itemName, price });
    },
    []
  );

  const outboundLink = useCallback((url: string, label?: string) => {
    trackOutboundLink(url, label);
  }, []);

  return {
    trackEvent,
    waitlistSignup,
    purchase,
    beginCheckout,
    newsletterSignup,
    flipSessionStart,
    flipSessionComplete,
    viewPricing,
    addToCart,
    outboundLink,
  };
}
