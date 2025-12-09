// File: app/debug-jwt/page.tsx
// Created: 2024-12-09
// Version: 1.0.0
// RelationFlips™ - JWT Debug Page (No Admin Protection)

import { auth } from '@clerk/nextjs/server';

export default async function DebugJWTPage() {
  const { userId, sessionClaims } = await auth();
  
  if (!userId) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6 max-w-md">
          <h2 className="text-xl font-bold text-red-800 mb-2">⚠️ Not Signed In</h2>
          <p className="text-red-700">Please sign in first.</p>
        </div>
      </div>
    );
  }

  const role = (sessionClaims as { role?: string })?.role;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border-2 border-gray-200 p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            🔍 JWT Claims Debug
          </h1>
          <p className="text-gray-600">
            This page shows what's in your Clerk JWT token
          </p>
        </div>

        {/* User ID */}
        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
          <h2 className="text-xl font-bold text-blue-900 mb-4">
            👤 User Information
          </h2>
          <div className="space-y-2 text-sm">
            <div className="flex items-start">
              <span className="font-semibold text-blue-800 w-32">User ID:</span>
              <code className="bg-white px-2 py-1 rounded text-xs flex-1">
                {userId}
              </code>
            </div>
            <div className="flex items-start">
              <span className="font-semibold text-blue-800 w-32">Role:</span>
              <code className="bg-white px-2 py-1 rounded text-xs">
                {role || '(not set)'}
              </code>
            </div>
          </div>
        </div>

        {/* Role Status */}
        <div className={`border-2 rounded-lg p-6 ${role === 'admin' ? 'bg-green-50 border-green-200' : 'bg-orange-50 border-orange-200'}`}>
          <h2 className="text-xl font-bold mb-4" style={{ color: role === 'admin' ? '#166534' : '#9a3412' }}>
            {role === 'admin' ? '✅ Admin Role Detected' : '⚠️ Admin Role Missing'}
          </h2>
          
          {role === 'admin' ? (
            <div>
              <p className="text-green-800 mb-4">
                Your JWT token contains the admin role. You should be able to access /admin routes.
              </p>
              <p className="text-sm text-green-700">
                Try visiting: <a href="/admin/test-db" className="underline font-semibold">/admin/test-db</a>
              </p>
            </div>
          ) : (
            <div>
              <p className="text-orange-800 mb-4 font-semibold">
                Your JWT token does NOT contain the admin role.
              </p>
              <div className="bg-white rounded p-4 space-y-3 text-sm">
                <p className="font-semibold text-gray-900">To fix this:</p>
                <ol className="list-decimal list-inside space-y-2 text-orange-900">
                  <li>Go to Clerk Dashboard → Users → Your User</li>
                  <li>Click "Metadata" tab</li>
                  <li>In "Private Metadata" section, add: <code className="bg-gray-100 px-1">{"{"}"role": "admin"{"}"}</code></li>
                  <li>Click "Save"</li>
                  <li><strong>Sign out and back in</strong> to refresh your JWT</li>
                  <li>Return to this page to verify</li>
                </ol>
              </div>
            </div>
          )}
        </div>

        {/* Full JWT Claims */}
        <details className="bg-gray-100 rounded-lg">
          <summary className="p-4 cursor-pointer font-semibold text-gray-900 hover:bg-gray-200 rounded-lg">
            🔍 Full JWT Session Claims (Click to expand)
          </summary>
          <div className="p-4 pt-0">
            <pre className="bg-white p-4 rounded text-xs overflow-x-auto border border-gray-300">
              {JSON.stringify(sessionClaims, null, 2)}
            </pre>
          </div>
        </details>

        {/* Instructions */}
        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
          <h2 className="text-xl font-bold text-blue-900 mb-4">
            📋 What to Look For
          </h2>
          <div className="space-y-3 text-sm text-blue-900">
            <div>
              <p className="font-semibold mb-1">In the JWT claims above, check for:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li><code className="bg-white px-1">"role": "admin"</code> should be present</li>
                <li><code className="bg-white px-1">"sub"</code> should match your User ID</li>
              </ul>
            </div>
            <div className="bg-white rounded p-3">
              <p className="font-semibold mb-2">If role is missing:</p>
              <p>The JWT template in Clerk might not be configured correctly, or you haven't signed out/in since setting the Private Metadata.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
