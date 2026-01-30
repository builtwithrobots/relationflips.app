// File: components/cookie-consent.tsx
// Created: 2026-01-09
// Version: 3.0.0
// Last Version: 2.1.0
// RelationFlips™ - Cookie Consent Banner (Elite Sticky Bottom Banner)
// CHANGES v3.0.0: Elite sticky bottom banner - horizontal on desktop, vertical on mobile, non-blocking, thumb-friendly

'use client';

import { useState, useEffect } from 'react';
import { Shield } from 'lucide-react';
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
    <div 
      className={`
        fixed 
        bottom-0 left-0 right-0
        md:bottom-4 md:left-1/2 md:-translate-x-1/2 md:max-w-6xl md:mx-4
        z-50 
        transition-transform duration-300 ease-out
        ${isClosing ? 'translate-y-full' : 'translate-y-0'}
      `}
    >
      {/* Mobile: Card with margins and rounded corners */}
      {/* Desktop: Full-width banner with top border */}
      <div 
        className={`
          bg-white 
          shadow-2xl
          
          mx-4 mb-4 rounded-2xl p-4
          md:mx-0 md:mb-0 md:rounded-none md:rounded-t-lg md:border-t-2 md:border-coral-500 md:px-6 md:py-4
          
          relative
        `}
      >
        {/* Desktop Layout: Horizontal - Icon + Text + Buttons in one row */}
        <div className="hidden md:flex md:items-center md:gap-6">
          {/* Icon + Text */}
          <div className="flex items-center gap-3 flex-1">
            <div className="flex-shrink-0 p-2 bg-coral-100 rounded-lg">
              <Shield className="w-5 h-5 text-coral-600" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">
                We use cookies
              </h3>
              <p className="text-xs text-gray-600">
                To improve your experience and analyze usage.{' '}
                <span className="font-semibold text-gray-900">Your conversations stay private.</span>
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleDecline}
              className="px-6 py-2 text-sm font-medium text-gray-700 bg-white border-2 border-gray-200 hover:border-coral-300 hover:bg-coral-50 rounded-lg transition-all duration-200"
            >
              Decline
            </button>
            <button
              onClick={handleAccept}
              className="px-6 py-2 text-sm font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-600 hover:to-coral-700 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Accept
            </button>
          </div>
        </div>

        {/* Mobile Layout: Vertical - Icon + Text stacked, Buttons below */}
        <div className="md:hidden">
          {/* Icon + Text */}
          <div className="flex items-start gap-3 mb-4">
            <div className="flex-shrink-0 p-2 bg-coral-100 rounded-lg">
              <Shield className="w-5 h-5 text-coral-600" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900 mb-1">
                We use cookies
              </h3>
              <p className="text-xs text-gray-600">
                To improve your experience and analyze usage.{' '}
                <span className="font-semibold text-gray-900">Your conversations stay private.</span>
              </p>
            </div>
          </div>

          {/* Buttons - Full width, stacked */}
          <div className="flex flex-col gap-2">
            <button
              onClick={handleAccept}
              className="w-full py-3 text-sm font-semibold text-white bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-600 hover:to-coral-700 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Accept
            </button>
            <button
              onClick={handleDecline}
              className="w-full py-3 text-sm font-medium text-gray-700 bg-white border-2 border-gray-200 hover:border-coral-300 hover:bg-coral-50 rounded-lg transition-all duration-200"
            >
              Decline
            </button>
          </div>
        </div>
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
