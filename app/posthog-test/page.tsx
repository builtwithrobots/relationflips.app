// File: app/posthog-test/page.tsx
// Created: 2026-01-09
// Version: 2.0.0
// Last Version: 1.0.1
// RelationFlips™ - PostHog Debug Test Page
// PURPOSE: Verify PostHog is initializing and capturing events
// CHANGES v1.0.1: Fixed import to use correct provider (app/providers.tsx)

'use client';

import { usePostHog } from 'posthog-js/react';

export default function PostHogTest() {
  const posthog = usePostHog();

  const handleTestEvent = () => {
    posthog?.capture('test_event', {
      button_clicked: true,
      timestamp: new Date().toISOString(),
    });
    alert('✅ Test event sent! Check console and PostHog dashboard.');
  };

  const handlePageview = () => {
    posthog?.capture('$pageview', {
      $current_url: window.location.href,
    });
    alert('✅ Manual pageview sent! Check console and PostHog dashboard.');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-6">PostHog Test Page v2.0</h1>

        {/* Environment Check */}
        <div className="mb-8 p-4 bg-blue-50 rounded">
          <h2 className="font-bold mb-2">Environment Variables</h2>
          <div className="text-sm space-y-1">
            <p>
              <strong>NEXT_PUBLIC_POSTHOG_KEY:</strong>{' '}
              {process.env.NEXT_PUBLIC_POSTHOG_KEY ? '✅ Set' : '❌ Missing'}
            </p>
            <p>
              <strong>NEXT_PUBLIC_POSTHOG_HOST:</strong>{' '}
              {process.env.NEXT_PUBLIC_POSTHOG_HOST || '❌ Missing'}
            </p>
          </div>
        </div>

        {/* PostHog Status */}
        <div className="mb-8 p-4 bg-gray-50 rounded">
          <h2 className="font-bold mb-2">PostHog Status</h2>
          <div className="text-sm space-y-1">
            <p>
              <strong>Initialized:</strong>{' '}
              {posthog ? '✅ Yes' : '❌ No'}
            </p>
            {posthog && (
              <>
                <p>
                  <strong>Distinct ID:</strong> {posthog.get_distinct_id()}
                </p>
                <p>
                  <strong>Session ID:</strong> {posthog.get_session_id()}
                </p>
                <p>
                  <strong>Has Opted Out:</strong>{' '}
                  {posthog.has_opted_out_capturing() ? '❌ Yes (BLOCKING)' : '✅ No'}
                </p>
              </>
            )}
          </div>
        </div>

        {/* Test Actions */}
        <div className="space-y-4">
          <h2 className="font-bold text-xl mb-4">Test Actions</h2>
          
          <button
            onClick={handleTestEvent}
            className="w-full bg-coral-500 hover:bg-coral-600 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            🧪 Send Test Event
          </button>

          <button
            onClick={handlePageview}
            className="w-full bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            📊 Send Manual Pageview
          </button>
        </div>

        {/* Instructions */}
        <div className="mt-8 p-4 bg-yellow-50 rounded border border-yellow-200">
          <h3 className="font-bold mb-2">📋 Testing Instructions</h3>
          <ol className="text-sm space-y-2 list-decimal list-inside">
            <li>Open browser console (F12) to see debug logs</li>
            <li>Look for "✅ PostHog initialized successfully"</li>
            <li>Look for "📊 PostHog: Pageview captured" logs</li>
            <li>Click "Send Test Event" button</li>
            <li>Go to PostHog dashboard → Events → Live Events</li>
            <li>Should see test_event appear within 30 seconds</li>
            <li>Navigate between pages to test automatic pageview tracking</li>
          </ol>
        </div>

        {/* PostHog Dashboard Link */}
        <div className="mt-6 text-center">
          <a
            href="https://us.posthog.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-600 hover:text-teal-700 underline"
          >
            Open PostHog Dashboard →
          </a>
        </div>
      </div>
    </div>
  );
}
