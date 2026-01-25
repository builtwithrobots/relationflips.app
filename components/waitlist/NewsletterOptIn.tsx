// File: components/waitlist/NewsletterOptIn.tsx
// Created: 2026-01-25
// Version: 1.0.0
// RelationFlips™ - Newsletter Opt-In Component
// Purpose: Allow waitlist members to opt-in to launch updates via Resend

'use client';

import { useState } from 'react';
import { useUser } from '@clerk/nextjs';
import { Mail, CheckCircle, Loader2, AlertCircle } from 'lucide-react';

export function NewsletterOptIn() {
  const { user } = useUser();
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleOptIn = async () => {
    if (!user?.primaryEmailAddress?.emailAddress) {
      setError('Email address not found');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: user.primaryEmailAddress.emailAddress,
          firstName: user.firstName || '',
          lastName: user.lastName || '',
          clerkUserId: user.id,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to subscribe');
      }

      setIsSubscribed(true);
    } catch (err) {
      console.error('Newsletter subscription error:', err);
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubscribed) {
    return (
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-6">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
            <CheckCircle className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              You're all set! 🎉
            </h3>
            <p className="text-gray-600 text-sm">
              You'll receive launch updates and exclusive founder news directly to your inbox.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl border-2 border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6">
        <h2 className="text-2xl font-bold text-white text-center flex items-center justify-center gap-3">
          <Mail className="w-7 h-7" />
          Get Launch Updates
        </h2>
      </div>

      <div className="p-8">
        <div className="text-center mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Stay in the Loop
          </h3>
          <p className="text-gray-600">
            Opt in to receive exclusive updates about the RelationFlips launch, new features, and founder news.
          </p>
        </div>

        <div className="space-y-4 mb-6">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-gray-700">
              Launch date announcements and early access invites
            </p>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-gray-700">
              Exclusive founder updates and behind-the-scenes content
            </p>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-gray-700">
              Special offers and founder-only perks
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <button
          onClick={handleOptIn}
          disabled={isLoading}
          className="w-full px-6 py-4 text-base font-semibold text-white bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl hover:from-purple-600 hover:to-pink-600 shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Subscribing...
            </>
          ) : (
            <>
              <Mail className="w-5 h-5" />
              Yes, Keep Me Updated!
            </>
          )}
        </button>

        <p className="text-xs text-gray-500 text-center mt-4">
          Unsubscribe anytime. We respect your privacy and won't spam you.
        </p>
      </div>
    </div>
  );
}
