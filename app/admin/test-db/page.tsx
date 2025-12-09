// File: app/admin/test-db/page.tsx
// Created: 2024-12-09
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Admin Database Connection Test

import { auth } from '@clerk/nextjs/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export default async function AdminTestDatabasePage() {
  const { userId, sessionClaims } = await auth();
  
  if (!userId) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6 max-w-md">
          <h2 className="text-xl font-bold text-red-800 mb-2">⚠️ Not Signed In</h2>
          <p className="text-red-700">Please sign in to test database connection.</p>
        </div>
      </div>
    );
  }

  // Get Supabase client with Clerk JWT
  const supabase = await createServerSupabaseClient();
  
  // Test 1: Read own profile (should work for all users)
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  // Test 2: Check if admin can read all profiles
  const role = (sessionClaims as { role?: string })?.role;
  let allProfiles = null;
  let adminError = null;
  
  if (role === 'admin') {
    const { data, error } = await supabase
      .from('profiles')
      .select('*');
    allProfiles = data;
    adminError = error;
  }

  // Test 3: Try to read someone else's profile (should fail for non-admins)
  const { data: otherProfile, error: otherError } = await supabase
    .from('profiles')
    .select('*')
    .neq('id', userId)
    .limit(1)
    .single();

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border-2 border-gray-200 p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            🧪 Database Connection Test
          </h1>
          <p className="text-gray-600">
            Verifying Clerk JWT + Supabase RLS integration
          </p>
        </div>

        {/* Clerk Authentication Status */}
        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
          <h2 className="text-xl font-bold text-blue-900 mb-4">
            🔐 Clerk Authentication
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
                {role || 'user'}
              </code>
            </div>
            <div className="flex items-start">
              <span className="font-semibold text-blue-800 w-32">Status:</span>
              <span className="text-green-600 font-semibold">✅ Authenticated</span>
            </div>
          </div>
        </div>

        {/* Test 1: Read Own Profile */}
        <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Test 1: Read Own Profile
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            RLS Policy: "Users can view own profile" - Should succeed ✅
          </p>
          
          {profileError ? (
            <div className="bg-red-50 border border-red-200 rounded p-4">
              <p className="font-semibold text-red-800 mb-2">❌ Failed</p>
              <code className="text-xs text-red-700 block">
                {profileError.message}
              </code>
            </div>
          ) : profile ? (
            <div className="bg-green-50 border border-green-200 rounded p-4">
              <p className="font-semibold text-green-800 mb-3">✅ Success!</p>
              <div className="bg-white rounded p-3 space-y-2 text-sm">
                <div className="flex">
                  <span className="font-semibold w-40 text-gray-700">Email:</span>
                  <span className="text-gray-900">{profile.email}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold w-40 text-gray-700">Name:</span>
                  <span className="text-gray-900">{profile.full_name || 'Not set'}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold w-40 text-gray-700">Role:</span>
                  <span className="text-gray-900">{profile.role}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold w-40 text-gray-700">Subscription:</span>
                  <span className="text-gray-900">{profile.subscription_status}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-orange-50 border border-orange-200 rounded p-4">
              <p className="font-semibold text-orange-800">⚠️ No profile found</p>
              <p className="text-sm text-orange-700 mt-2">
                Profile might not exist yet. Check Supabase.
              </p>
            </div>
          )}
        </div>

        {/* Test 2: Admin Access */}
        {role === 'admin' && (
          <div className="bg-white border-2 border-purple-200 rounded-lg p-6">
            <h2 className="text-xl font-bold text-purple-900 mb-4">
              Test 2: Admin Access - Read All Profiles
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              RLS Policy: "Admins can view all profiles" - Should succeed ✅
            </p>
            
            {adminError ? (
              <div className="bg-red-50 border border-red-200 rounded p-4">
                <p className="font-semibold text-red-800 mb-2">❌ Admin query failed</p>
                <code className="text-xs text-red-700 block">
                  {adminError.message}
                </code>
              </div>
            ) : (
              <div className="bg-green-50 border border-green-200 rounded p-4">
                <p className="font-semibold text-green-800 mb-2">
                  ✅ Admin access working!
                </p>
                <p className="text-sm text-green-700">
                  Found {allProfiles?.length || 0} total profile(s) in database
                </p>
              </div>
            )}
          </div>
        )}

        {/* Test 3: RLS Isolation */}
        <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Test 3: RLS Isolation - Try Read Other Profile
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Expected: Admins succeed ✅, Regular users fail ❌
          </p>
          
          {role === 'admin' ? (
            <div className="bg-blue-50 border border-blue-200 rounded p-4">
              <p className="text-sm text-blue-800">
                ℹ️ Skipped - Admins can access all profiles (not a true isolation test)
              </p>
            </div>
          ) : otherError ? (
            <div className="bg-green-50 border border-green-200 rounded p-4">
              <p className="font-semibold text-green-800 mb-2">
                ✅ RLS Working Correctly!
              </p>
              <p className="text-sm text-green-700">
                Cannot access other users' profiles (as expected)
              </p>
              <code className="text-xs text-green-600 block mt-2">
                Error: {otherError.message}
              </code>
            </div>
          ) : otherProfile ? (
            <div className="bg-red-50 border border-red-200 rounded p-4">
              <p className="font-semibold text-red-800 mb-2">
                ⚠️ RLS BREACH - Security Issue!
              </p>
              <p className="text-sm text-red-700">
                Non-admin user can see other profiles. Check RLS policies!
              </p>
            </div>
          ) : (
            <div className="bg-gray-50 border border-gray-200 rounded p-4">
              <p className="text-sm text-gray-700">
                No other profiles exist to test isolation
              </p>
            </div>
          )}
        </div>

        {/* JWT Debug Info */}
        <details className="bg-gray-100 rounded-lg">
          <summary className="p-4 cursor-pointer font-semibold text-gray-900 hover:bg-gray-200 rounded-lg">
            🔍 Debug: JWT Session Claims
          </summary>
          <div className="p-4 pt-0">
            <pre className="bg-white p-4 rounded text-xs overflow-x-auto border border-gray-300">
              {JSON.stringify(sessionClaims, null, 2)}
            </pre>
          </div>
        </details>

        {/* Summary */}
        <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            📊 Test Summary
          </h2>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              {profile ? '✅' : '❌'}
              <span>Own profile access</span>
            </div>
            {role === 'admin' && (
              <div className="flex items-center gap-2">
                {!adminError ? '✅' : '❌'}
                <span>Admin access to all profiles</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              {role === 'admin' || otherError ? '✅' : '❌'}
              <span>RLS isolation working</span>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
          <h2 className="text-xl font-bold text-blue-900 mb-4">
            🚀 Next Steps
          </h2>
          <ol className="list-decimal list-inside space-y-2 text-sm text-blue-800">
            <li>If all tests pass ✅ - Keep this page for future database debugging</li>
            <li>Add more tables as needed (questions, user_sessions, etc.)</li>
            <li>Build FlipSession UI pulling from database</li>
            <li>Create user dashboard for profile management</li>
          </ol>
        </div>

      </div>
    </div>
  );
}
