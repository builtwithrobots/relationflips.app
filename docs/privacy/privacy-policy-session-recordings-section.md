// File: docs/privacy-policy-session-recordings-section.md
// Created: 2026-01-09
// Version: 1.0.0
// RelationFlips™ - Session Recordings & Analytics Privacy Disclosure
// Add this section to your existing /app/privacy/page.tsx

// ================================================================
// INSERT THIS AS NEW SECTION 6 (renumber existing sections)
// Place after "5. How We Use Your Information"
// ================================================================

<h2 id="cookies">6. Cookies, Analytics & Session Recordings</h2>

<h3>What Are Cookies?</h3>
<p>
  Cookies are small text files stored on your device that help us improve your experience.
  We use cookies for essential functions (authentication), analytics (understanding usage patterns),
  and session recordings (watching how users interact with our interface to improve UX).
</p>

<h3>Types of Cookies We Use</h3>

<table className="min-w-full border-collapse border border-gray-300 text-sm my-4">
  <thead className="bg-gray-100">
    <tr>
      <th className="border border-gray-300 px-3 py-2 text-left">Cookie Type</th>
      <th className="border border-gray-300 px-3 py-2 text-left">Purpose</th>
      <th className="border border-gray-300 px-3 py-2 text-left">Duration</th>
      <th className="border border-gray-300 px-3 py-2 text-left">Required?</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td className="border border-gray-300 px-3 py-2 font-semibold">Essential</td>
      <td className="border border-gray-300 px-3 py-2">Authentication, security, session management</td>
      <td className="border border-gray-300 px-3 py-2">Session/30 days</td>
      <td className="border border-gray-300 px-3 py-2 text-center">✓ Yes</td>
    </tr>
    <tr>
      <td className="border border-gray-300 px-3 py-2 font-semibold">Analytics</td>
      <td className="border border-gray-300 px-3 py-2">Usage patterns, feature adoption, conversion tracking</td>
      <td className="border border-gray-300 px-3 py-2">1 year</td>
      <td className="border border-gray-300 px-3 py-2 text-center">Optional</td>
    </tr>
    <tr>
      <td className="border border-gray-300 px-3 py-2 font-semibold">Session Recording</td>
      <td className="border border-gray-300 px-3 py-2">Watch user interactions to improve UX</td>
      <td className="border border-gray-300 px-3 py-2">90 days</td>
      <td className="border border-gray-300 px-3 py-2 text-center">Optional</td>
    </tr>
  </tbody>
</table>

<h3>Session Recordings: What We Capture</h3>

<div className="bg-yellow-50 border-2 border-yellow-300 rounded-xl p-6 my-4">
  <div className="flex items-start gap-3">
    <Eye className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
    <div>
      <h4 className="text-lg font-bold text-gray-900 mt-0 mb-2">Session Recording Technology</h4>
      <p className="text-sm text-gray-700 mb-2">
        We use PostHog (a privacy-focused analytics platform) to record how users interact with 
        RelationFlips. These recordings help us identify UX issues, fix bugs, and improve the product.
      </p>
    </div>
  </div>
</div>

<h4>What Session Recordings DO capture:</h4>
<ul className="text-sm">
  <li>✓ Mouse movements and click patterns</li>
  <li>✓ Page navigation and scrolling behavior</li>
  <li>✓ Button clicks and feature usage</li>
  <li>✓ Page load performance</li>
  <li>✓ Screen resolution and device type</li>
  <li>✓ Which questions you view (but not your answers)</li>
</ul>

<h4>What Session Recordings DO NOT capture:</h4>
<ul className="text-sm font-semibold text-red-700">
  <li>✗ Your typed answers to questions</li>
  <li>✗ Voice transcription content</li>
  <li>✗ Partner names or relationship details</li>
  <li>✗ Any conversation content</li>
  <li>✗ Payment information (handled by Stripe)</li>
  <li>✗ Passwords or sensitive authentication data</li>
</ul>

<h4>Privacy Safeguards:</h4>
<p className="text-sm text-gray-700">
  We use "balanced masking" technology that automatically hides:
</p>
<ul className="text-sm">
  <li>All text input fields (your typed answers appear as "***")</li>
  <li>All text areas (conversation content is masked)</li>
  <li>Voice transcription text (only "recording started/stopped" events captured)</li>
  <li>Partner information and relationship details</li>
  <li>Any element marked as "sensitive" in our code</li>
</ul>

<h4>Data Retention:</h4>
<p className="text-sm text-gray-700">
  Session recordings are automatically deleted after <strong>90 days</strong>. You can request 
  immediate deletion by contacting{' '}
  <a href="mailto:privacy@relationflips.com" className="text-[#ff6f61] hover:underline">
    privacy@relationflips.com
  </a>.
</p>

<h3>Analytics Data We Collect</h3>
<p>Through PostHog and other analytics tools, we collect:</p>
<ul className="text-sm">
  <li><strong>Usage metrics:</strong> Which features you use, how often, session duration</li>
  <li><strong>Technical data:</strong> Browser type, device type, operating system, screen size</li>
  <li><strong>Performance data:</strong> Page load times, API response times, error rates</li>
  <li><strong>Conversion data:</strong> Trial starts, purchases, subscription events</li>
  <li><strong>Feature adoption:</strong> Which Foundations you explore, Vibe preferences, voice vs text usage</li>
</ul>

<h3>How We Use This Data</h3>
<p>We use cookies, analytics, and session recordings to:</p>
<ul className="text-sm">
  <li>Identify and fix UX issues (e.g., confusing navigation, broken buttons)</li>
  <li>Optimize performance (e.g., reduce page load times)</li>
  <li>Understand feature adoption (e.g., which Foundations are most popular)</li>
  <li>Improve conversion flows (e.g., make checkout smoother)</li>
  <li>Prioritize product development (e.g., build features users actually want)</li>
  <li>Provide customer support (e.g., reproduce bugs users report)</li>
</ul>

<h3>Your Choices: Opting Out</h3>

<h4>Opt-Out of Session Recordings:</h4>
<p className="text-sm text-gray-700">
  You can disable session recordings at any time:
</p>
<ol className="text-sm">
  <li><strong>Via Settings:</strong> Dashboard → Settings → Privacy → Disable Session Recordings</li>
  <li><strong>Via Browser:</strong> Clear cookies for relationflips.com (disables all optional cookies)</li>
  <li><strong>Via Email:</strong> Contact{' '}
    <a href="mailto:privacy@relationflips.com" className="text-[#ff6f61] hover:underline">
      privacy@relationflips.com
    </a>{' '}
    with "Opt-Out Session Recordings" in subject line
  </li>
</ol>

<h4>Opt-Out of Analytics:</h4>
<p className="text-sm text-gray-700">
  You can disable analytics tracking:
</p>
<ul className="text-sm">
  <li>Use browser "Do Not Track" setting (we respect DNT)</li>
  <li>Clear cookies for relationflips.com</li>
  <li>Use privacy browser extensions (e.g., Privacy Badger, uBlock Origin)</li>
  <li>Contact us at{' '}
    <a href="mailto:privacy@relationflips.com" className="text-[#ff6f61] hover:underline">
      privacy@relationflips.com
    </a>
  </li>
</ul>

<div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-6 my-4">
  <p className="text-sm text-gray-700 mb-2">
    <strong>Important:</strong> Essential cookies (authentication, security) cannot be disabled 
    as they're required for the Service to function. Opting out only affects optional analytics 
    and session recordings.
  </p>
</div>

<h3>Third-Party Analytics Providers</h3>
<p>We use the following third-party analytics services:</p>

<table className="min-w-full border-collapse border border-gray-300 text-sm my-4">
  <thead className="bg-gray-100">
    <tr>
      <th className="border border-gray-300 px-3 py-2 text-left">Provider</th>
      <th className="border border-gray-300 px-3 py-2 text-left">Purpose</th>
      <th className="border border-gray-300 px-3 py-2 text-left">Privacy Policy</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td className="border border-gray-300 px-3 py-2">
        <strong>PostHog</strong>
      </td>
      <td className="border border-gray-300 px-3 py-2">
        Product analytics, session recordings, feature flags
      </td>
      <td className="border border-gray-300 px-3 py-2">
        <a href="https://posthog.com/privacy" target="_blank" rel="noopener" className="text-[#ff6f61] hover:underline">
          PostHog Privacy
        </a>
      </td>
    </tr>
    <tr>
      <td className="border border-gray-300 px-3 py-2">
        <strong>Vercel Analytics</strong>
      </td>
      <td className="border border-gray-300 px-3 py-2">
        Performance monitoring, Web Vitals tracking
      </td>
      <td className="border border-gray-300 px-3 py-2">
        <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener" className="text-[#ff6f61] hover:underline">
          Vercel Privacy
        </a>
      </td>
    </tr>
  </tbody>
</table>

<p className="text-xs text-gray-600 mt-4">
  All analytics providers are GDPR-compliant and process data according to their own privacy policies.
  We have Data Processing Agreements (DPAs) with all providers handling European user data.
</p>

<h3>Do Not Track Signals</h3>
<p className="text-sm text-gray-700">
  We respect browser "Do Not Track" (DNT) signals. If your browser sends a DNT signal, we will:
</p>
<ul className="text-sm">
  <li>Disable session recordings automatically</li>
  <li>Disable non-essential analytics tracking</li>
  <li>Continue to collect only essential data required for Service functionality</li>
</ul>
<p className="text-sm text-gray-600 mt-2">
  To enable Do Not Track:
</p>
<ul className="text-sm text-gray-600">
  <li><strong>Chrome:</strong> Settings → Privacy and Security → Send "Do Not Track" request</li>
  <li><strong>Firefox:</strong> Settings → Privacy & Security → Send websites "Do Not Track" signal</li>
  <li><strong>Safari:</strong> Preferences → Privacy → Website tracking: Prevent cross-site tracking</li>
  <li><strong>Edge:</strong> Settings → Privacy, search, and services → Send "Do Not Track" requests</li>
</ul>

// ================================================================
// END OF NEW SECTION
// Remember to renumber all following sections (old 6 becomes 7, etc.)
// ================================================================
