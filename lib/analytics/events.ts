// File: lib/analytics/events.ts
// Created: 2026-01-09
// Version: 1.0.1
// Last Version: 1.0.0
// RelationFlips™ - PostHog Event Tracking Utilities
// Usage: Import trackEvent and call with event name + properties
// CHANGES v1.0.1: Fixed import to use correct provider (app/providers.tsx)

import { posthog } from '@/app/providers'

/**
 * Track a custom event in PostHog
 * @param eventName - Name of the event (use snake_case: 'session_started')
 * @param properties - Additional properties to track
 */
export function trackEvent(eventName: string, properties?: Record<string, any>) {
  if (typeof window !== 'undefined' && posthog) {
    posthog.capture(eventName, {
      ...properties,
      timestamp: new Date().toISOString(),
    })
  }
}

// ============================================
// USER JOURNEY EVENTS
// ============================================

export const trackSignup = () => {
  trackEvent('signup_completed')
}

export const trackTrialStarted = (trialType: 'standard' | 'plus') => {
  trackEvent('trial_started', { trial_type: trialType })
}

export const trackOnboardingCompleted = () => {
  trackEvent('onboarding_completed')
}

export const trackFirstSessionStarted = () => {
  trackEvent('first_session_started')
}

// ============================================
// CORE ENGAGEMENT EVENTS
// ============================================

export const trackSessionStarted = (data: {
  foundation: string
  vibe: 'chill' | 'spicy' | 'wild'
  isHost: boolean
  participantCount: number
}) => {
  trackEvent('session_started', data)
}

export const trackQuestionAnswered = (data: {
  foundation: string
  vibe: 'chill' | 'spicy' | 'wild'
  inputType: 'text' | 'voice'
  responseLength?: number
}) => {
  trackEvent('question_answered', data)
}

export const trackVibeAdjusted = (data: {
  fromVibe: number
  toVibe: number
  foundation: string
}) => {
  trackEvent('vibe_adjusted', data)
}

export const trackSessionCompleted = (data: {
  foundation: string
  vibe: 'chill' | 'spicy' | 'wild'
  questionsAnswered: number
  durationMinutes: number
}) => {
  trackEvent('session_completed', data)
}

// ============================================
// MONETIZATION EVENTS
// ============================================

export const trackStandardPurchaseClicked = () => {
  trackEvent('standard_purchase_clicked')
}

export const trackStandardPurchaseCompleted = (data: {
  amount: number
  currency: string
}) => {
  trackEvent('standard_purchase_completed', data)
}

export const trackPlusTrialStarted = () => {
  trackEvent('plus_trial_started')
}

export const trackPlusSubscriptionCreated = (data: {
  planType: string
  amount: number
}) => {
  trackEvent('plus_subscription_created', data)
}

export const trackPlusSessionStarted = () => {
  trackEvent('plus_session_started')
}

export const trackAIAnalysisViewed = (data: {
  foundation: string
  sessionDuration: number
}) => {
  trackEvent('ai_analysis_viewed', data)
}

export const trackUpgradePromptShown = (location: string) => {
  trackEvent('upgrade_prompt_shown', { location })
}

export const trackUpgradePromptClicked = (location: string) => {
  trackEvent('upgrade_prompt_clicked', { location })
}

// ============================================
// AFFILIATE & BOOK EVENTS
// ============================================

export const trackBookRecommendationViewed = (data: {
  bookTitle: string
  foundation: string
  vibe: string
}) => {
  trackEvent('book_recommendation_viewed', data)
}

export const trackBookRecommendationClicked = (data: {
  bookTitle: string
  foundation: string
  amazonUrl: string
}) => {
  trackEvent('book_recommendation_clicked', data)
}

export const trackAmazonLinkClicked = (data: {
  bookTitle: string
  foundation: string
}) => {
  trackEvent('amazon_link_clicked', data)
}

// ============================================
// FEATURE USAGE EVENTS
// ============================================

export const trackVoiceInputStarted = () => {
  trackEvent('voice_input_started')
}

export const trackVoiceInputCompleted = (data: {
  durationSeconds: number
  wordCount?: number
}) => {
  trackEvent('voice_input_completed', data)
}

export const trackFoundationSelected = (foundation: string) => {
  trackEvent('foundation_selected', { foundation })
}

export const trackFlipDeckBrowsed = (data: {
  foundation: string
  cardsViewed: number
}) => {
  trackEvent('flipdeck_browsed', data)
}

export const trackVibeCheckUsed = (data: {
  initialVibe: number
  adjustedVibe: number
}) => {
  trackEvent('vibecheck_used', data)
}

// ============================================
// NAVIGATION & ENGAGEMENT
// ============================================

export const trackPageView = (pageName: string) => {
  trackEvent('page_viewed', { page: pageName })
}

export const trackFeatureDiscovered = (featureName: string) => {
  trackEvent('feature_discovered', { feature: featureName })
}

export const trackHelpArticleViewed = (articleTitle: string) => {
  trackEvent('help_article_viewed', { article: articleTitle })
}

// ============================================
// RETENTION & ENGAGEMENT
// ============================================

export const trackDailyActiveUser = () => {
  trackEvent('daily_active_user')
}

export const trackWeeklyActiveUser = () => {
  trackEvent('weekly_active_user')
}

export const trackReturnVisit = (daysSinceLastVisit: number) => {
  trackEvent('return_visit', { days_since_last_visit: daysSinceLastVisit })
}

// ============================================
// ERROR & FEEDBACK EVENTS
// ============================================

export const trackError = (data: {
  errorType: string
  errorMessage: string
  location: string
}) => {
  trackEvent('error_occurred', data)
}

export const trackFeedbackSubmitted = (data: {
  rating: number
  category: string
  hasComment: boolean
}) => {
  trackEvent('feedback_submitted', data)
}

// ============================================
// ADMIN & INTERNAL EVENTS
// ============================================

export const trackAdminAction = (action: string) => {
  trackEvent('admin_action', { action })
}

/**
 * Track custom properties on the current user
 * Useful for segmentation and cohort analysis
 */
export function setUserProperties(properties: Record<string, any>) {
  if (typeof window !== 'undefined' && posthog) {
    posthog.setPersonProperties(properties)
  }
}

/**
 * Track when user opts out of analytics
 */
export function optOutOfAnalytics() {
  if (typeof window !== 'undefined' && posthog) {
    posthog.opt_out_capturing()
    trackEvent('analytics_opted_out')
  }
}

/**
 * Track when user opts back in to analytics
 */
export function optInToAnalytics() {
  if (typeof window !== 'undefined' && posthog) {
    posthog.opt_in_capturing()
    trackEvent('analytics_opted_in')
  }
}
