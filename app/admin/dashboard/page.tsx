// File: app/admin/dashboard/page.tsx
// Created: 2024-12-09
// Version: 1.0.0
// RelationFlips™ - Admin Dashboard (Example)
// Demonstrates secure admin-only page using privateMetadata

import { redirect } from 'next/navigation';
import { checkIsAdmin } from '@/lib/auth-helpers';

export default async function AdminDashboard() {
  // Check if user is admin (server-side, secure)
  const isAdmin = await checkIsAdmin();
  
  // Redirect if not admin
  if (!isAdmin) {
    redirect('/');
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="mt-2 text-gray-600">
            Welcome to the RelationFlips administration panel
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
              Total Users
            </h3>
            <p className="mt-2 text-3xl font-bold text-gray-900">1,234</p>
            <p className="mt-2 text-sm text-green-600">↑ 12% from last month</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
              Active Sessions
            </h3>
            <p className="mt-2 text-3xl font-bold text-gray-900">567</p>
            <p className="mt-2 text-sm text-green-600">↑ 8% from last month</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
              Plus Subscribers
            </h3>
            <p className="mt-2 text-3xl font-bold text-gray-900">89</p>
            <p className="mt-2 text-sm text-green-600">↑ 23% from last month</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a
              href="/admin/decktesting"
              className="flex items-center justify-between p-4 rounded-lg border-2 border-gray-200 hover:border-coral-500 transition-colors duration-200"
            >
              <div>
                <h3 className="font-semibold text-gray-900">Deck Testing</h3>
                <p className="text-sm text-gray-600">Test card animations</p>
              </div>
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>

            <button
              disabled
              className="flex items-center justify-between p-4 rounded-lg border-2 border-gray-200 opacity-50 cursor-not-allowed"
            >
              <div>
                <h3 className="font-semibold text-gray-900">User Management</h3>
                <p className="text-sm text-gray-600">Coming soon</p>
              </div>
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
