// File: app/rfadmin/page.tsx
// Created: 2024-12-22
// Version: 1.1.0
// Last Version: 1.0.1
// RelationFlips™ - Admin Dashboard Overview
// CHANGES v1.1.0: Simplified test version without Supabase queries to debug auth

import { AdminStatCard } from './components/admin-stat-card';
import { 
  Users, 
  MessageSquare, 
  DollarSign, 
  TrendingUp,
  Activity,
  Zap
} from 'lucide-react';

// Temporary mock data for testing
const mockStats = {
  totalUsers: 0,
  totalQuestions: 0,
  totalSessions: 0,
  activeSubscriptions: 0,
  plusUsers: 0,
  recentSessions: 0,
};

export default async function RFAdminDashboard() {
  console.log('✅ rfadmin page rendering');
  
  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="mt-2 text-sm text-gray-600">
          Real-time metrics and platform statistics (TEST MODE - Mock Data)
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AdminStatCard
          title="Total Users"
          value={mockStats.totalUsers.toLocaleString()}
          icon={Users}
          iconBgColor="bg-blue-100"
          iconColor="text-blue-600"
        />

        <AdminStatCard
          title="Total Questions"
          value={mockStats.totalQuestions.toLocaleString()}
          icon={MessageSquare}
          iconBgColor="bg-coral-100"
          iconColor="text-coral-600"
        />

        <AdminStatCard
          title="Total Sessions"
          value={mockStats.totalSessions.toLocaleString()}
          icon={Activity}
          iconBgColor="bg-purple-100"
          iconColor="text-purple-600"
        />

        <AdminStatCard
          title="Active Subscriptions"
          value={mockStats.activeSubscriptions.toLocaleString()}
          icon={DollarSign}
          iconBgColor="bg-green-100"
          iconColor="text-green-600"
        />

        <AdminStatCard
          title="Plus Users"
          value={mockStats.plusUsers.toLocaleString()}
          icon={Zap}
          iconBgColor="bg-amber-100"
          iconColor="text-amber-600"
        />

        <AdminStatCard
          title="Sessions (7 days)"
          value={mockStats.recentSessions.toLocaleString()}
          icon={TrendingUp}
          iconBgColor="bg-teal-100"
          iconColor="text-teal-600"
        />
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href="/rfadmin/question-mgmt"
            className="block p-4 bg-white rounded-lg border border-gray-200 hover:border-coral-300 hover:shadow-md transition-all"
          >
            <MessageSquare className="h-8 w-8 text-coral-600 mb-2" />
            <h3 className="font-medium text-gray-900">Manage Questions</h3>
            <p className="text-sm text-gray-500 mt-1">Browse, edit, and create questions</p>
          </a>

          <a
            href="/rfadmin/users"
            className="block p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all"
          >
            <Users className="h-8 w-8 text-blue-600 mb-2" />
            <h3 className="font-medium text-gray-900">User Management</h3>
            <p className="text-sm text-gray-500 mt-1">View and manage users</p>
          </a>

          <a
            href="/rfadmin/business"
            className="block p-4 bg-white rounded-lg border border-gray-200 hover:border-green-300 hover:shadow-md transition-all"
          >
            <DollarSign className="h-8 w-8 text-green-600 mb-2" />
            <h3 className="font-medium text-gray-900">Business Metrics</h3>
            <p className="text-sm text-gray-500 mt-1">Revenue and analytics</p>
          </a>

          <a
            href="/rfadmin/system"
            className="block p-4 bg-white rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all"
          >
            <Activity className="h-8 w-8 text-gray-600 mb-2" />
            <h3 className="font-medium text-gray-900">System Tools</h3>
            <p className="text-sm text-gray-500 mt-1">Maintenance and utilities</p>
          </a>
        </div>
      </div>
      
      {/* Debug Info */}
      <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <h3 className="font-semibold text-yellow-900">⚠️ Test Mode</h3>
        <p className="text-sm text-yellow-800 mt-1">
          Database queries disabled for testing. Auth working if you can see this page.
        </p>
      </div>
    </div>
  );
}
