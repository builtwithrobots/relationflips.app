// File: components/cookie-consent.tsx
// Created: 2026-01-09
// Version: 1.0.0
// RelationFlips™ - Cookie Consent Banner (Toast Corner Style)
// Privacy-focused consent with easy opt-out

'use client';

import { useState, useEffect } from 'react';
import { X, Cookie, Shield } from 'lucide-react';
import Link from 'next/link';
import posthog from 'posthog-js';

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    // Check if user has already made a choice
    const consent = localStorage.getItem('rf-cookie-consent');
    
    if (!consent) {
      // Show banner after 2 second delay (let page load first)
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 2000);
      
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('rf-cookie-consent', 'accepted');
    
    // Enable PostHog session recordings
    posthog.opt_in_capturing();
    
    // Track consent acceptance
    posthog.capture('cookie_consent_accepted', {
      timestamp: new Date().toISOString(),
    });
    
    closeWithAnimation();
  };

  const handleDecline = () => {
    localStorage.setItem('rf-cookie-consent', 'declined');
    
    // Disable PostHog session recordings
    posthog.opt_out_capturing();
    
    // Track consent decline (if they opt out, this won't be captured)
    posthog.capture('cookie_consent_declined', {
      timestamp: new Date().toISOString(),
    });
    
    closeWithAnimation();
  };

  const closeWithAnimation = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsVisible(false);
    }, 300);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 w-full max-w-md px-4 sm:px-0">
      <div 
        className={`
          bg-white rounded-2xl shadow-2xl border-2 border-coral-200 
          p-6 relative overflow-hidden
          transition-all duration-300 ease-out
          ${isClosing ? 'opacity-0 translate-y-4 scale-95' : 'opacity-100 translate-y-0 scale-100'}
        `}
        role="dialog"
        aria-label="Cookie consent notice"
        aria-live="polite"
      >
        {/* Accent bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-coral-500 to-peach-400" />
        
        {/* Close button */}
        <button
          onClick={handleDecline}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Decline cookies"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Icon */}
        <div className="flex items-start gap-4 mb-4">
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-coral-100 flex items-center justify-center">
            <Shield className="w-5 h-5 text-coral-600" />
          </div>
          
          <div className="flex-1 pt-1">
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              🤝 We value your privacy
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              We use cookies and session recordings to understand how to make your experience better.{' '}
              <strong className="text-gray-900">Your conversations stay private.</strong>
            </p>
          </div>
        </div>

        {/* What we collect */}
        <div className="mb-4 pl-14">
          <p className="text-xs text-gray-600 mb-2">
            <strong>What we collect:</strong>
          </p>
          <ul className="text-xs text-gray-600 space-y-1">
            <li>• How you navigate and use features</li>
            <li>• Which buttons you click</li>
            <li>• Page load performance</li>
          </ul>
          <p className="text-xs text-gray-600 mt-2">
            <strong>What we DON'T collect:</strong> Your conversation answers, partner details, or personal relationship content.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pl-14">
          <button
            onClick={handleAccept}
            className="flex-1 bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-600 hover:to-coral-700 text-white font-semibold rounded-xl py-3 px-6 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Accept
          </button>
          
          <button
            onClick={handleDecline}
            className="flex-1 bg-white border-2 border-gray-200 hover:border-coral-300 hover:bg-coral-50 text-gray-700 font-medium rounded-xl py-3 px-6 transition-all duration-200"
          >
            Decline
          </button>
        </div>

        {/* Learn more link */}
        <div className="mt-4 pl-14">
          <Link 
            href="/privacy#cookies" 
            className="text-xs text-coral-600 hover:text-coral-700 hover:underline font-medium inline-flex items-center gap-1"
          >
            Learn more about our privacy practices
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Settings link */}
        <p className="text-xs text-gray-500 mt-3 pl-14">
          You can change your preferences anytime in{' '}
          <Link href="/dashboard/settings#privacy" className="text-coral-600 hover:underline font-medium">
            Settings
          </Link>
        </p>
      </div>
    </div>
  );
}

// Hook to check consent status
export function useCookieConsent() {
  const [hasConsent, setHasConsent] = useState<boolean | null>(null);

  useEffect(() => {
    const consent = localStorage.getItem('rf-cookie-consent');
    setHasConsent(consent === 'accepted');
  }, []);

  return hasConsent;
}
