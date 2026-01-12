// File: app/rfadmin/posthog-test/page.tsx
// Created: 2026-01-09
// Version: 2.1.0
// Last Version: 2.0.0
// RelationFlips™ - PostHog Debug Test Page (Admin)
// PURPOSE: Verify PostHog is initializing and capturing events
// CHANGES v2.1.0: Moved to admin dashboard with admin styling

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
    <div className="p-6 max-w-4xl">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">PostHog Test</h1>
        <p className="text-gray-600 mt-1">Verify analytics tracking and event capture</p>
      </div>

      {/* Environment Check */}
      <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h2 className="font-semibold text-gray-900 mb-3">Environment Variables</h2>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <span className="font-medium text-gray-700">NEXT_PUBLIC_POSTHOG_KEY:</span>
            <span className={process.env.NEXT_PUBLIC_POSTHOG_KEY ? 'text-green-600' : 'text-red-600'}>
              {process.env.NEXT_PUBLIC_POSTHOG_KEY ? '✅ Set' : '❌ Missing'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-medium text-gray-700">NEXT_PUBLIC_POSTHOG_HOST:</span>
            <span className={process.env.NEXT_PUBLIC_POSTHOG_HOST ? 'text-green-600' : 'text-red-600'}>
              {process.env.NEXT_PUBLIC_POSTHOG_HOST || '❌ Missing'}
            </span>
          </div>
        </div>
      </div>

      {/* PostHog Status */}
      <div className="mb-6 bg-white border border-gray-200 rounded-lg p-4">
        <h2 className="font-semibold text-gray-900 mb-3">PostHog Status</h2>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <span className="font-medium text-gray-700">Initialized:</span>
            <span className={posthog ? 'text-green-600' : 'text-red-600'}>
              {posthog ? '✅ Yes' : '❌ No'}
            </span>
          </div>
          {posthog && (
            <>
              <div className="flex items-center gap-2">
                <span className="font-medium text-gray-700">Distinct ID:</span>
                <span className="text-gray-900 font-mono text-xs">{posthog.get_distinct_id()}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium text-gray-700">Session ID:</span>
                <span className="text-gray-900 font-mono text-xs">{posthog.get_session_id()}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium text-gray-700">Has Opted Out:</span>
                <span className={posthog.has_opted_out_capturing() ? 'text-red-600' : 'text-green-600'}>
                  {posthog.has_opted_out_capturing() ? '❌ Yes (BLOCKING)' : '✅ No'}
                </span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Test Actions */}
      <div className="mb-6">
        <h2 className="font-semibold text-gray-900 mb-3">Test Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={handleTestEvent}
            className="bg-coral-500 hover:bg-coral-600 text-white font-medium py-3 px-4 rounded-lg transition flex items-center justify-center gap-2"
          >
            <span>🧪</span>
            <span>Send Test Event</span>
          </button>

          <button
            onClick={handlePageview}
            className="bg-teal-500 hover:bg-teal-600 text-white font-medium py-3 px-4 rounded-lg transition flex items-center justify-center gap-2"
          >
            <span>📊</span>
            <span>Send Manual Pageview</span>
          </button>
        </div>
      </div>

      {/* Instructions */}
      <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <h3 className="font-semibold text-gray-900 mb-3">📋 Testing Instructions</h3>
        <ol className="space-y-2 text-sm text-gray-700 list-decimal list-inside">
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
      <div className="text-center">
        <a
          href="https://us.posthog.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 font-medium transition"
        >
          <span>Open PostHog Dashboard</span>
          <span>→</span>
        </a>
      </div>
    </div>
  );
}
