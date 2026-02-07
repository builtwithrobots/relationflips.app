// File: lib/analytics/google-analytics.ts
// Created: 2026-02-07
// Version: 1.0.0
// RelationFlips™ - Google Analytics 4 Integration
// Purpose: Core utilities for GA4 tracking and conversion events

// Get GA4 Measurement ID from environment variables
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

// Extend Window interface to include gtag
declare global {
  interface Window {
    gtag: (
      command: string,
      targetId: string,
      config?: Record<string, any>
    ) => void;
  }
}

/**
 * Track page views in Google Analytics
 * Call this when the route changes
 */
export const pageview = (url: string) => {
  if (!GA_MEASUREMENT_ID || typeof window === 'undefined') return;

  window.gtag('config', GA_MEASUREMENT_ID, {
    page_path: url,
  });
};

/**
 * Track custom events in Google Analytics
 * @param action - Event action name
 * @param category - Event category
 * @param label - Event label (optional)
 * @param value - Event value (optional, numeric)
 */
export const event = ({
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
  if (!GA_MEASUREMENT_ID || typeof window === 'undefined') return;

  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value: value,
  });
};

/**
 * Track conversion events
 * @param eventName - Name of the conversion event
 * @param data - Additional event data
 */
export const trackConversion = (
  eventName: string,
  data?: Record<string, any>
) => {
  if (!GA_MEASUREMENT_ID || typeof window === 'undefined') return;

  window.gtag('event', eventName, data);
};

// ============================================================================
// RELATIONFLIPS SPECIFIC CONVERSION EVENTS
// ============================================================================

/**
 * Track waitlist signup conversion
 * This is a key conversion event for pre-launch
 */
export const trackWaitlistSignup = (email: string) => {
  trackConversion('waitlist_signup', {
    event_category: 'engagement',
    event_label: 'early_adopter',
    value: 1,
    user_email: email,
  });

  // Also track as generic signup
  event({
    action: 'sign_up',
    category: 'engagement',
    label: 'waitlist',
    value: 1,
  });
};

/**
 * Track purchase conversion
 * Call this when a user completes a purchase
 */
export const trackPurchase = ({
  value,
  transactionId,
  currency = 'USD',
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
  trackConversion('purchase', {
    transaction_id: transactionId,
    value: value,
    currency: currency,
    items: items,
  });
};

/**
 * Track when user initiates checkout
 */
export const trackBeginCheckout = ({
  value,
  currency = 'USD',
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
  trackConversion('begin_checkout', {
    value: value,
    currency: currency,
    items: items,
  });
};

/**
 * Track newsletter subscription
 */
export const trackNewsletterSignup = (email: string) => {
  event({
    action: 'newsletter_signup',
    category: 'engagement',
    label: 'footer_signup',
    value: 1,
  });
};

/**
 * Track FlipSession start
 * RelationFlips specific - when user starts a conversation session
 */
export const trackFlipSessionStart = ({
  deckId,
  deckName,
  sessionType,
}: {
  deckId: string;
  deckName: string;
  sessionType: string;
}) => {
  event({
    action: 'flip_session_start',
    category: 'engagement',
    label: deckName,
  });

  trackConversion('flip_session_start', {
    deck_id: deckId,
    deck_name: deckName,
    session_type: sessionType,
  });
};

/**
 * Track FlipSession completion
 */
export const trackFlipSessionComplete = ({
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
  trackConversion('flip_session_complete', {
    deck_id: deckId,
    deck_name: deckName,
    cards_completed: cardsCompleted,
    duration_minutes: durationMinutes,
  });
};

/**
 * Track when user views pricing page
 */
export const trackViewPricing = () => {
  event({
    action: 'view_pricing',
    category: 'engagement',
    label: 'pricing_page',
  });
};

/**
 * Track when user adds item to cart
 */
export const trackAddToCart = ({
  itemId,
  itemName,
  price,
}: {
  itemId: string;
  itemName: string;
  price: number;
}) => {
  trackConversion('add_to_cart', {
    currency: 'USD',
    value: price,
    items: [
      {
        item_id: itemId,
        item_name: itemName,
        price: price,
      },
    ],
  });
};

/**
 * Track outbound link clicks
 */
export const trackOutboundLink = (url: string, label?: string) => {
  event({
    action: 'outbound_link',
    category: 'engagement',
    label: label || url,
  });
};
