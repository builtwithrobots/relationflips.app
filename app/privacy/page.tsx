// File: app/privacy/page.tsx
// Created: 2025-11-12
// Version: 3.0.0
// Last Version: 2.1.0
// RelationFlips™ - Privacy Policy Page with Session Recordings Disclosure
// CHANGES v3.0.0: Added Section 6 for Cookies, Analytics & Session Recordings, renumbered all following sections

import Link from 'next/link';
import { ArrowLeft, Shield, Eye, Lock, AlertCircle, CreditCard, Cookie } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy | RelationFlips',
  description: 'Privacy Policy including session recordings disclosure for RelationFlips relationship conversation platform'
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-[#ff6f61] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
          <p className="text-sm text-gray-500 mb-8">Last Updated: January 9, 2026 | Version 3.0</p>

          <div className="prose prose-lg max-w-none">
            
            {/* Overview */}
            <div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-6 mb-8">
              <div className="flex items-start gap-3">
                <Shield className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mt-0 mb-2">Your Privacy Matters</h2>
                  <p className="text-sm text-gray-700 mb-2">
                    RelationFlips is committed to protecting your privacy. This policy explains what data we 
                    collect, why we collect it, how we use it, and your rights to control your information.
                  </p>
                  <p className="text-sm text-gray-700 font-semibold">
                    Key principle: We never sell your personal data. Your relationship conversations belong to you.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 1: Information We Collect */}
            <h2>1. Information We Collect</h2>
            
            <h3>Personal Information You Provide</h3>
            <ul>
              <li><strong>Account Information:</strong> Email address, name (optional), profile photo (optional)</li>
              <li><strong>Payment Information:</strong> Processed by Stripe (we never store full credit card numbers)</li>
              <li><strong>Conversation Data:</strong> Your responses to questions, session notes, favorites</li>
              <li><strong>Voice Recordings:</strong> Audio files (Plus tier only, temporarily stored for transcription)</li>
              <li><strong>Communications:</strong> Support emails, feedback, survey responses</li>
            </ul>

            <h3>Automatically Collected Information</h3>
            <ul>
              <li><strong>Usage Data:</strong> Questions viewed, sessions completed, features used, time spent</li>
              <li><strong>Device Information:</strong> Device type, operating system, browser type/version</li>
              <li><strong>Technical Data:</strong> IP address, unique device identifiers, crash reports</li>
              <li><strong>Analytics Data:</strong> Page views, clicks, navigation patterns, performance metrics</li>
              <li><strong>Cookies:</strong> Authentication, preferences, analytics (see Section 6)</li>
            </ul>

            <h3>Sensitive Personal Information</h3>
            <div className="bg-amber-50 border-2 border-amber-400 rounded-lg p-4 my-4">
              <p className="font-bold text-gray-900 mb-2">IMPORTANT - Sensitive Data Notice:</p>
              <p className="text-sm text-gray-700 mb-2">
                RelationFlips conversations may involve sensitive topics including:
              </p>
              <ul className="text-sm space-y-1">
                <li>• Mental health discussions</li>
                <li>• Relationship conflicts or trauma</li>
                <li>• Sexual intimacy topics</li>
                <li>• Financial stress or concerns</li>
                <li>• Family dynamics or abuse history</li>
              </ul>
              <p className="text-sm text-gray-700 mt-2 font-semibold">
                We process this data ONLY with your explicit consent for AI analysis (Plus tier). You control 
                what you share, and you can delete this data anytime.
              </p>
            </div>

            {/* Payment Processing Notice */}
            <div className="bg-green-50 border-2 border-green-300 rounded-xl p-6 my-6">
              <div className="flex items-start gap-3">
                <CreditCard className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mt-0 mb-2">Secure Payment Processing</h3>
                  <p className="text-sm text-gray-700 mb-2">
                    <strong>All payment transactions are processed by Stripe</strong>, a PCI-DSS Level 1 
                    certified payment processor. We never store, process, or have access to your complete 
                    payment card information.
                  </p>
                  <p className="text-sm text-gray-600">
                    For more information: {' '}
                    <a href="https://stripe.com/privacy" target="_blank" rel="noopener" className="text-[#ff6f61] hover:underline">
                      Stripe Privacy Policy
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Section 2: Legal Basis (GDPR) */}
            <h2>2. Legal Basis for Processing (GDPR)</h2>
            <p>We process your personal data based on the following legal grounds under GDPR Article 6:</p>

            <div className="overflow-x-auto my-4">
              <table className="min-w-full border-collapse border border-gray-300 text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left">Data Type</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">Legal Basis</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Account Information</td>
                    <td className="border border-gray-300 px-4 py-2"><strong>Contract</strong></td>
                    <td className="border border-gray-300 px-4 py-2">Necessary to provide Service</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Payment Processing</td>
                    <td className="border border-gray-300 px-4 py-2"><strong>Contract</strong></td>
                    <td className="border border-gray-300 px-4 py-2">Process purchases/subscriptions</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Conversation Data</td>
                    <td className="border border-gray-300 px-4 py-2"><strong>Contract</strong></td>
                    <td className="border border-gray-300 px-4 py-2">Store your session progress</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">AI Analysis (Plus)</td>
                    <td className="border border-gray-300 px-4 py-2"><strong>Consent</strong></td>
                    <td className="border border-gray-300 px-4 py-2">Optional AI-powered insights</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Analytics</td>
                    <td className="border border-gray-300 px-4 py-2"><strong>Legitimate Interest</strong></td>
                    <td className="border border-gray-300 px-4 py-2">Improve product, fix bugs</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Marketing Emails</td>
                    <td className="border border-gray-300 px-4 py-2"><strong>Consent</strong></td>
                    <td className="border border-gray-300 px-4 py-2">Product updates (opt-in only)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Section 3: How We Use Your Information */}
            <h2>3. How We Use Your Information</h2>
            
            <h3>Primary Uses</h3>
            <ul className="text-sm">
              <li><strong>Provide the Service:</strong> Create accounts, save progress, deliver features</li>
              <li><strong>Process Transactions:</strong> Handle purchases, manage subscriptions</li>
              <li><strong>AI Analysis (Plus):</strong> Generate relationship insights via Claude AI</li>
              <li><strong>Voice Transcription (Plus):</strong> Convert audio to text via AssemblyAI</li>
              <li><strong>Customer Support:</strong> Respond to inquiries, troubleshoot issues</li>
              <li><strong>Product Improvement:</strong> Analyze usage patterns, fix bugs, add features</li>
              <li><strong>Security:</strong> Detect fraud, prevent abuse, enforce Terms</li>
              <li><strong>Legal Compliance:</strong> Meet legal obligations, respond to legal requests</li>
            </ul>

            <h3>We Do NOT Use Your Data For:</h3>
            <ul className="text-sm text-red-700 font-semibold">
              <li>✗ Selling to third parties</li>
              <li>✗ Targeted advertising (we don't run ads)</li>
              <li>✗ Training AI models (your conversations are not used for AI training)</li>
              <li>✗ Sharing with data brokers</li>
              <li>✗ Creating user profiles for external use</li>
            </ul>

            {/* Section 4: Data Sharing & Third Parties */}
            <h2>4. Data Sharing & Third-Party Services</h2>
            
            <p>We share limited data with trusted service providers who help us operate RelationFlips:</p>

            <div className="overflow-x-auto my-4">
              <table className="min-w-full border-collapse border border-gray-300 text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="border border-gray-300 px-3 py-2 text-left">Service Provider</th>
                    <th className="border border-gray-300 px-3 py-2 text-left">Purpose</th>
                    <th className="border border-gray-300 px-3 py-2 text-left">Data Shared</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-3 py-2"><strong>Clerk</strong></td>
                    <td className="border border-gray-300 px-3 py-2">Authentication</td>
                    <td className="border border-gray-300 px-3 py-2">Email, name, user ID</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-3 py-2"><strong>Stripe</strong></td>
                    <td className="border border-gray-300 px-3 py-2">Payment Processing</td>
                    <td className="border border-gray-300 px-3 py-2">Email, payment info, transaction details</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-3 py-2"><strong>Supabase</strong></td>
                    <td className="border border-gray-300 px-3 py-2">Data Storage</td>
                    <td className="border border-gray-300 px-3 py-2">All user data (encrypted at rest)</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-3 py-2"><strong>Anthropic (Claude AI)</strong></td>
                    <td className="border border-gray-300 px-3 py-2">AI Analysis (Plus)</td>
                    <td className="border border-gray-300 px-3 py-2">Session transcripts (temporary, not stored by Anthropic)</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-3 py-2"><strong>AssemblyAI</strong></td>
                    <td className="border border-gray-300 px-3 py-2">Voice Transcription (Plus)</td>
                    <td className="border border-gray-300 px-3 py-2">Audio files (temporary, deleted after transcription)</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-3 py-2"><strong>PostHog</strong></td>
                    <td className="border border-gray-300 px-3 py-2">Analytics & Session Recordings</td>
                    <td className="border border-gray-300 px-3 py-2">Usage data, device info (conversation content masked)</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-3 py-2"><strong>Vercel</strong></td>
                    <td className="border border-gray-300 px-3 py-2">Hosting & CDN</td>
                    <td className="border border-gray-300 px-3 py-2">Technical data (IP, device type)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-sm text-gray-600 mt-4">
              All service providers are bound by Data Processing Agreements (DPAs) and must comply with 
              GDPR and CCPA. We do not share your data with any parties not listed above without your 
              explicit consent.
            </p>

            {/* Section 5: Data Security */}
            <h2>5. Data Security</h2>
            
            <div className="bg-gray-100 rounded-lg p-6 my-4">
              <h3 className="font-bold text-gray-900 mt-0 mb-3">Security Measures We Implement:</h3>
              
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Technical Safeguards</h4>
                  <ul className="space-y-1 text-gray-700">
                    <li>• End-to-end encryption (TLS 1.3)</li>
                    <li>• Encrypted data storage (AES-256)</li>
                    <li>• Secure authentication (Clerk)</li>
                    <li>• Regular security audits</li>
                    <li>• DDoS protection (Vercel)</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Access Controls</h4>
                  <ul className="space-y-1 text-gray-700">
                    <li>• Role-based access control (RBAC)</li>
                    <li>• Multi-factor authentication (2FA)</li>
                    <li>• Limited employee access</li>
                    <li>• Audit logging</li>
                    <li>• Regular access reviews</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-red-50 border-2 border-red-300 rounded-lg p-4 my-4">
              <p className="text-sm text-gray-700 mb-2">
                <strong>Important Security Notice:</strong> No method of transmission over the internet is 100% 
                secure. While we use industry-standard security measures, we cannot guarantee absolute security.
              </p>
              <p className="text-sm text-gray-700">
                <strong>If you suspect a security breach:</strong> Immediately contact{' '}
                <a href="mailto:security@relationflips.com" className="text-[#ff6f61] hover:underline font-semibold">
                  security@relationflips.com
                </a>
              </p>
            </div>

            {/* ========== NEW SECTION 6: COOKIES, ANALYTICS & SESSION RECORDINGS ========== */}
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
            {/* ========== END OF NEW SECTION 6 ========== */}

            {/* Section 7: Your Privacy Rights (formerly Section 6) */}
            <h2>7. Your Privacy Rights</h2>
            
            <p>You have the following rights regarding your personal data:</p>

            <div className="bg-gray-50 rounded-lg p-6 my-4">
              <h3 className="font-bold text-gray-900 mt-0 mb-4">Universal Rights (All Users)</h3>
              
              <ul className="space-y-3 text-sm">
                <li>
                  <strong>Access:</strong> Request a copy of all personal data we have about you
                  <br />
                  <span className="text-gray-600">Dashboard → Settings → Download My Data</span>
                </li>
                <li>
                  <strong>Rectification:</strong> Correct inaccurate or incomplete information
                  <br />
                  <span className="text-gray-600">Dashboard → Settings → Profile</span>
                </li>
                <li>
                  <strong>Deletion:</strong> Request deletion of your account and all associated data
                  <br />
                  <span className="text-gray-600">Dashboard → Settings → Delete Account (permanent, cannot be undone)</span>
                </li>
                <li>
                  <strong>Portability:</strong> Export your data in machine-readable format (JSON)
                  <br />
                  <span className="text-gray-600">Dashboard → Settings → Export Data</span>
                </li>
                <li>
                  <strong>Objection:</strong> Object to processing for marketing purposes
                  <br />
                  <span className="text-gray-600">Dashboard → Settings → Communication Preferences → Unsubscribe</span>
                </li>
                <li>
                  <strong>Restriction:</strong> Request temporary suspension of data processing
                  <br />
                  <span className="text-gray-600">Email privacy@relationflips.com</span>
                </li>
                <li>
                  <strong>Withdraw Consent:</strong> Revoke consent for AI analysis or marketing
                  <br />
                  <span className="text-gray-600">Dashboard → Settings → Privacy Preferences</span>
                </li>
              </ul>
            </div>

            <p className="text-sm text-gray-600">
              To exercise any of these rights, visit your Dashboard Settings or contact{' '}
              <a href="mailto:privacy@relationflips.com" className="text-[#ff6f61] hover:underline">
                privacy@relationflips.com
              </a>. 
              We will respond within 30 days (GDPR) or 45 days (CCPA).
            </p>

            {/* Section 8: California Privacy Rights (CCPA) - formerly Section 7 */}
            <h2>8. California Privacy Rights (CCPA)</h2>
            
            <p>California residents have specific rights under the California Consumer Privacy Act (CCPA):</p>

            <h3>Categories of Personal Information Collected</h3>
            
            <table className="min-w-full border-collapse border border-gray-300 text-sm my-4">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border border-gray-300 px-3 py-2 text-left">CCPA Category</th>
                  <th className="border border-gray-300 px-3 py-2 text-left">Examples</th>
                  <th className="border border-gray-300 px-3 py-2 text-left">Collected?</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-3 py-2">A. Identifiers</td>
                  <td className="border border-gray-300 px-3 py-2">Email, name, IP address, device ID</td>
                  <td className="border border-gray-300 px-3 py-2 text-center">✓</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-3 py-2">B. Personal info (CA Civil Code § 1798.80)</td>
                  <td className="border border-gray-300 px-3 py-2">Name, payment information</td>
                  <td className="border border-gray-300 px-3 py-2 text-center">✓</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-3 py-2">C. Protected classifications</td>
                  <td className="border border-gray-300 px-3 py-2">Age (18+ verification only)</td>
                  <td className="border border-gray-300 px-3 py-2 text-center">✓</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-3 py-2">D. Commercial information</td>
                  <td className="border border-gray-300 px-3 py-2">Purchase history, subscription tier</td>
                  <td className="border border-gray-300 px-3 py-2 text-center">✓</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-3 py-2">E. Biometric information</td>
                  <td className="border border-gray-300 px-3 py-2">Voice recordings (Plus tier)</td>
                  <td className="border border-gray-300 px-3 py-2 text-center">✓</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-3 py-2">F. Internet/network activity</td>
                  <td className="border border-gray-300 px-3 py-2">Browsing history, usage data</td>
                  <td className="border border-gray-300 px-3 py-2 text-center">✓</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-3 py-2">G. Geolocation data</td>
                  <td className="border border-gray-300 px-3 py-2">IP-based location (city/state)</td>
                  <td className="border border-gray-300 px-3 py-2 text-center">✓</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-3 py-2">H. Sensory information</td>
                  <td className="border border-gray-300 px-3 py-2">Voice recordings (Plus tier)</td>
                  <td className="border border-gray-300 px-3 py-2 text-center">✓</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-3 py-2">I. Professional/employment info</td>
                  <td className="border border-gray-300 px-3 py-2">N/A</td>
                  <td className="border border-gray-300 px-3 py-2 text-center">✗</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-3 py-2">J. Education information</td>
                  <td className="border border-gray-300 px-3 py-2">N/A</td>
                  <td className="border border-gray-300 px-3 py-2 text-center">✗</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-3 py-2">K. Inferences</td>
                  <td className="border border-gray-300 px-3 py-2">Relationship insights (Plus tier, with consent)</td>
                  <td className="border border-gray-300 px-3 py-2 text-center">✓</td>
                </tr>
              </tbody>
            </table>

            <h3>Sale or Sharing of Personal Information</h3>
            <div className="bg-green-50 border-2 border-green-300 rounded-lg p-4 my-4">
              <p className="text-sm text-gray-700 font-semibold mb-2">
                ✓ We do NOT sell your personal information.
              </p>
              <p className="text-sm text-gray-700 mb-2">
                ✓ We do NOT share your personal information for cross-context behavioral advertising.
              </p>
              <p className="text-sm text-gray-700">
                We have NOT sold or shared personal information in the preceding 12 months and have no 
                plans to do so in the future.
              </p>
            </div>

            {/* Section 9: Other State Privacy Rights - formerly Section 8 */}
            <h2>9. Other State Privacy Rights</h2>
            
            <h3>Virginia (VCDPA), Colorado (CPA), Connecticut (CTDPA), Utah (UCPA)</h3>
            <p>Residents of these states have similar rights to California residents:</p>
            <ul>
              <li>Access personal data we've collected</li>
              <li>Correct inaccuracies in personal data</li>
              <li>Delete personal data</li>
              <li>Obtain copy of personal data (data portability)</li>
              <li>Opt-out of targeted advertising (we don't do targeted ads)</li>
              <li>Opt-out of sale of personal data (we don't sell data)</li>
            </ul>
            <p className="text-sm text-gray-600">
              Exercise rights by visiting Settings → Privacy or emailing{' '}
              <a href="mailto:privacy@relationflips.com" className="text-[#ff6f61] hover:underline">
                privacy@relationflips.com
              </a>
            </p>

            {/* Section 10: European Privacy Rights (GDPR) - formerly Section 9 */}
            <h2>10. European Privacy Rights (GDPR)</h2>
            
            <p>European Union, UK, and EEA residents have rights under GDPR:</p>

            <h3>GDPR-Specific Rights</h3>
            <ul className="text-sm">
              <li><strong>Right to be Forgotten:</strong> Request complete erasure of your data</li>
              <li><strong>Data Portability:</strong> Receive data in structured, machine-readable format</li>
              <li><strong>Restrict Processing:</strong> Limit how we use your data</li>
              <li><strong>Object to Processing:</strong> Stop processing for specific purposes</li>
              <li><strong>Automated Decision-Making:</strong> Opt-out of AI-only decisions (our AI is optional)</li>
              <li><strong>Lodge Complaint:</strong> File complaint with your local Data Protection Authority</li>
            </ul>

            <h3>Data Transfers Outside EEA</h3>
            <p className="text-sm text-gray-700">
              We store data primarily in the United States. For EU data transfers, we use:
            </p>
            <ul className="text-sm">
              <li>Standard Contractual Clauses (SCCs) approved by European Commission</li>
              <li>Data Processing Agreements (DPAs) with all service providers</li>
              <li>PostHog EU data hosting option (for EU users)</li>
            </ul>

            <p className="text-sm text-gray-600">
              To exercise GDPR rights or file complaints, contact{' '}
              <a href="mailto:privacy@relationflips.com" className="text-[#ff6f61] hover:underline">
                privacy@relationflips.com
              </a>
            </p>

            {/* Section 11: International Users - formerly Section 10 */}
            <h2>11. International Users</h2>
            
            <p>
              RelationFlips is based in the United States. If you access our Service from outside the US, 
              you consent to the transfer, storage, and processing of your information in the US and other 
              countries where our service providers operate.
            </p>

            <p className="text-sm text-gray-700">
              <strong>Data protection standards:</strong> We apply the same privacy protections globally, 
              regardless of where you're located. All users benefit from GDPR and CCPA-level privacy rights.
            </p>

            {/* Section 12: Data Retention - formerly Section 11 */}
            <h2>12. Data Retention</h2>

            <table className="min-w-full border-collapse border border-gray-300 text-sm my-4">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border border-gray-300 px-3 py-2 text-left">Data Type</th>
                  <th className="border border-gray-300 px-3 py-2 text-left">Retention Period</th>
                  <th className="border border-gray-300 px-3 py-2 text-left">Reason</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-3 py-2">Active Account Data</td>
                  <td className="border border-gray-300 px-3 py-2">While account active</td>
                  <td className="border border-gray-300 px-3 py-2">Service delivery</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-3 py-2">Deleted Account Data</td>
                  <td className="border border-gray-300 px-3 py-2">30 days (recovery period)</td>
                  <td className="border border-gray-300 px-3 py-2">Allow account recovery</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-3 py-2">Voice Recordings</td>
                  <td className="border border-gray-300 px-3 py-2">Deleted after transcription (&lt; 24 hours)</td>
                  <td className="border border-gray-300 px-3 py-2">Temporary processing only</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-3 py-2">Session Recordings</td>
                  <td className="border border-gray-300 px-3 py-2">90 days</td>
                  <td className="border border-gray-300 px-3 py-2">UX analysis and debugging</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-3 py-2">Payment Records</td>
                  <td className="border border-gray-300 px-3 py-2">7 years</td>
                  <td className="border border-gray-300 px-3 py-2">Tax compliance, fraud prevention</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-3 py-2">Support Communications</td>
                  <td className="border border-gray-300 px-3 py-2">3 years</td>
                  <td className="border border-gray-300 px-3 py-2">Customer service quality</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-3 py-2">Analytics/Logs</td>
                  <td className="border border-gray-300 px-3 py-2">1 year (anonymized after 90 days)</td>
                  <td className="border border-gray-300 px-3 py-2">Product improvement, security</td>
                </tr>
              </tbody>
            </table>

            <p className="text-sm text-gray-600">
              After retention periods expire, we securely delete or anonymize data so it cannot be 
              associated with you.
            </p>

            {/* Section 13: Children's Privacy - formerly Section 12 */}
            <h2>13. Children's Privacy</h2>
            
            <div className="bg-red-50 border-2 border-red-300 rounded-lg p-4 my-4">
              <p className="font-bold text-gray-900 mb-2">AGE RESTRICTION: 18+ ONLY</p>
              <p className="text-sm text-gray-700">
                RelationFlips is intended exclusively for users 18 years of age or older. We do not 
                knowingly collect, use, or disclose personal information from anyone under 18.
              </p>
            </div>

            <p>
              <strong>If you are under 18:</strong> If you are under 18, 
              do not use this Service or provide any information.
            </p>
            <p>
              <strong>If you are a parent or guardian</strong> and believe your child has provided us with 
              personal information, please contact us immediately at{' '}
              <a href="mailto:privacy@relationflips.com" className="text-[#ff6f61] hover:underline">
                privacy@relationflips.com
              </a>. We will delete such information within 30 days.
            </p>

            {/* Section 14: Changes to Privacy Policy - formerly Section 13 */}
            <h2>14. Changes to This Privacy Policy</h2>
            
            <p>
              We may update this Privacy Policy periodically to reflect changes in our practices, technology, 
              legal requirements, or business operations.
            </p>
            <p><strong>How we notify you:</strong></p>
            <ul>
              <li>Email notification to registered email address (30 days advance notice for material changes)</li>
              <li>Dashboard notification upon next login</li>
              <li>Updated "Last Updated" date at top of this page</li>
            </ul>
            <p>
              <strong>Material changes:</strong> Changes affecting how we use sensitive data, AI processing, 
              or sharing practices will require your renewed consent.
            </p>
            <p>
              Continued use after changes constitutes acceptance. If you disagree with changes, you must 
              stop using the Service and request account deletion within 30 days.
            </p>

            {/* Section 15: Contact & Questions - formerly Section 14 */}
            <h2>15. Contact Us</h2>
            
            <p>Questions, concerns, or requests about this Privacy Policy or your data?</p>
            
            <div className="bg-gray-100 rounded-lg p-6 my-4">
              <p className="mb-3">
                <strong>Privacy Inquiries:</strong>
                <br />
                <a href="mailto:privacy@relationflips.com" className="text-[#ff6f61] hover:underline text-lg">
                  privacy@relationflips.com
                </a>
              </p>
              <p className="mb-3">
                <strong>Security Concerns:</strong>
                <br />
                <a href="mailto:security@relationflips.com" className="text-[#ff6f61] hover:underline text-lg">
                  security@relationflips.com
                </a>
              </p>
              <p className="mb-3">
                <strong>General Support:</strong>
                <br />
                <a href="mailto:support@relationflips.com" className="text-[#ff6f61] hover:underline text-lg">
                  support@relationflips.com
                </a>
              </p>
              <p className="text-sm text-gray-600">
                <strong>Mailing Address:</strong>
                <br />
                RelationFlips, LLC
                <br />
                Attn: Privacy Team
                <br />
                [ADDRESS TO BE ADDED BEFORE LAUNCH]
              </p>
              <p className="text-sm text-gray-600 mt-3">
                We typically respond to privacy requests within 30 days (GDPR) or 45 days (CCPA).
              </p>
            </div>

            {/* Footer Acknowledgment */}
            <div className="mt-12 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-500 italic">
                By using RelationFlips, you acknowledge that you have read and understood this Privacy Policy 
                and agree to the collection, use, and disclosure of your information as described herein.
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
