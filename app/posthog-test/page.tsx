// File: app/posthog-test/page.tsx
// Created: 2026-01-09
// Version: 1.0.1
// Last Version: 1.0.0
// RelationFlips™ - PostHog Debug Test Page
// PURPOSE: Verify PostHog is initializing and capturing events
// CHANGES v1.0.1: Fixed import to use correct provider (app/providers.tsx)

'use client';

import { useEffect, useState } from 'react';
import { posthog } from '../providers';

export default function PostHogTestPage() {
  const [debugInfo, setDebugInfo] = useState<any>({
    isInitialized: false,
    apiKey: '',
    apiHost: '',
    distinctId: '',
    sessionId: '',
    isOptedOut: false,
    cookieConsent: '',
  });

  useEffect(() => {
    // Get debug information
    const distinctId = posthog.get_distinct_id();
    const sessionId = posthog.get_session_id();
    
    const info = {
      isInitialized: !!(distinctId && sessionId), // If we have IDs, PostHog is initialized
      apiKey: process.env.NEXT_PUBLIC_POSTHOG_KEY?.substring(0, 20) + '...',
      apiHost: process.env.NEXT_PUBLIC_POSTHOG_HOST || 'not set',
      distinctId: distinctId || 'not set',
      sessionId: sessionId || 'not set',
      isOptedOut: posthog.has_opted_out_capturing(),
      cookieConsent: localStorage.getItem('rf-cookie-consent') || 'not set',
    };
    
    setDebugInfo(info);

    // Enable debug mode
    posthog.debug();
    
    console.log('PostHog Debug Info:', info);
  }, []);

  const testEvent = () => {
    console.log('🧪 Testing PostHog event capture...');
    posthog.capture('test_event', {
      test_property: 'test_value',
      timestamp: new Date().toISOString(),
    });
    console.log('✅ Test event sent!');
    alert('Test event sent! Check console and PostHog dashboard.');
  };

  const testPageview = () => {
    console.log('🧪 Testing pageview capture...');
    posthog.capture('$pageview', {
      $current_url: window.location.href,
    });
    console.log('✅ Pageview sent!');
    alert('Pageview sent! Check console and PostHog dashboard.');
  };

  const optIn = () => {
    posthog.opt_in_capturing();
    console.log('✅ Opted in to capturing');
    window.location.reload();
  };

  const optOut = () => {
    posthog.opt_out_capturing();
    console.log('❌ Opted out of capturing');
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            PostHog Debug Test Page
          </h1>

          {/* Environment Variables */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Environment Variables
            </h2>
            <div className="bg-gray-50 rounded-lg p-4 space-y-2 font-mono text-sm">
              <div>
                <span className="text-gray-600">NEXT_PUBLIC_POSTHOG_KEY:</span>{' '}
                <span className="text-gray-900">{debugInfo.apiKey}</span>
              </div>
              <div>
                <span className="text-gray-600">NEXT_PUBLIC_POSTHOG_HOST:</span>{' '}
                <span className="text-gray-900">{debugInfo.apiHost}</span>
              </div>
            </div>
          </div>

          {/* PostHog Status */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              PostHog Status
            </h2>
            <div className="bg-gray-50 rounded-lg p-4 space-y-2">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${debugInfo.isInitialized ? 'bg-green-500' : 'bg-red-500'}`} />
                <span className="text-gray-900">
                  Initialized: {debugInfo.isInitialized ? '✅ Yes' : '❌ No'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${debugInfo.isOptedOut ? 'bg-red-500' : 'bg-green-500'}`} />
                <span className="text-gray-900">
                  Opted Out: {debugInfo.isOptedOut ? '❌ Yes (BLOCKING EVENTS)' : '✅ No'}
                </span>
              </div>
              <div>
                <span className="text-gray-600">Distinct ID:</span>{' '}
                <span className="text-gray-900 font-mono text-sm">{debugInfo.distinctId}</span>
              </div>
              <div>
                <span className="text-gray-600">Session ID:</span>{' '}
                <span className="text-gray-900 font-mono text-sm">{debugInfo.sessionId}</span>
              </div>
              <div>
                <span className="text-gray-600">Cookie Consent:</span>{' '}
                <span className="text-gray-900 font-mono text-sm">{debugInfo.cookieConsent}</span>
              </div>
            </div>
          </div>

          {/* Test Actions */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Test Actions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={testEvent}
                className="bg-[#ff6f61] hover:bg-[#ff5548] text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                🧪 Send Test Event
              </button>
              <button
                onClick={testPageview}
                className="bg-[#2d7d7d] hover:bg-[#236363] text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                📊 Send Pageview
              </button>
              <button
                onClick={optIn}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                ✅ Opt In to Tracking
              </button>
              <button
                onClick={optOut}
                className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                ❌ Opt Out of Tracking
              </button>
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-3">
              Debug Instructions
            </h3>
            <ol className="list-decimal list-inside space-y-2 text-sm text-blue-800">
              <li>Open browser DevTools (F12) and go to Console tab</li>
              <li>Check if "PostHog Debug Info" appears in console</li>
              <li>Verify "Initialized" shows ✅ Yes above</li>
              <li>Click "Send Test Event" button</li>
              <li>Watch console for PostHog debug output</li>
              <li>Go to PostHog dashboard: <a href="https://us.posthog.com" target="_blank" className="text-blue-600 underline">us.posthog.com</a></li>
              <li>Navigate to: Live Events (should see test_event within 30 seconds)</li>
              <li>If no events appear, check console for errors</li>
            </ol>
          </div>

          {/* Console Output */}
          <div className="mt-6 bg-gray-900 text-green-400 rounded-lg p-4 font-mono text-sm">
            <div>💡 Check browser console for detailed PostHog logs</div>
            <div className="mt-2">Run: <span className="text-yellow-400">posthog.debug()</span> to enable verbose logging</div>
          </div>
        </div>
      </div>
    </div>
  );
}
