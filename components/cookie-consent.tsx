// File: components/cookie-consent.tsx
// Created: 2026-01-09
// Version: 2.1.0
// Last Version: 2.0.1
// RelationFlips™ - Cookie Consent Banner
// CHANGES v2.1.0: Bottom bar on desktop/tablet, slide-up on mobile (matching InfoPopover pattern)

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
    <>
      {/* Backdrop - Only on mobile */}
      <div 
        className={`
          fixed inset-0 bg-black/30 backdrop-blur-sm z-40 sm:hidden
          transition-opacity duration-300
          ${isClosing ? 'opacity-0' : 'opacity-100'}
        `}
        onClick={closeWithAnimation}
      />

      {/* Modal - Slide-up on mobile, bottom bar on desktop */}
      <div 
        className={`
          fixed 
          inset-x-0 bottom-0 
          sm:bottom-4 sm:left-1/2 sm:-translate-x-1/2 sm:max-w-2xl
          z-50 
          bg-white 
          rounded-t-3xl sm:rounded-2xl 
          shadow-2xl 
          p-6 sm:p-8 
          mx-0 sm:mx-4
          relative overflow-hidden
          transition-all duration-300 ease-out
          ${isClosing 
            ? 'translate-y-full sm:translate-y-0 sm:scale-95 sm:opacity-0' 
            : 'translate-y-0 sm:scale-100 sm:opacity-100'
          }
        `}
      >
          {/* Gradient accent bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-coral-500 via-peach-400 to-teal-500" />

          {/* Icon & Title */}
          <div className="flex items-start gap-3 mb-4">
            <div className="flex-shrink-0 p-3 bg-coral-100 rounded-xl">
              <Shield className="w-6 h-6 text-coral-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">
                We value your privacy
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                We use cookies and session recordings to improve your experience.
              </p>
            </div>
          </div>

          {/* Key message */}
          <p className="text-sm font-semibold text-gray-900 mb-4 pl-14">
            Your conversations stay private.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pl-0 sm:pl-14">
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
      </div>
    </>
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
