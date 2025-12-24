// File: app/rfadmin/page.tsx
// Created: 2024-12-22
// Version: 1.0.1
// Last Version: 1.0.0
// RelationFlips™ - Admin Dashboard Overview
// CHANGES v1.0.1: Fixed Supabase import - use createServerSupabaseClient

import { createServerSupabaseClient } from '@/lib/supabase/server';
import { AdminStatCard } from './components/admin-stat-card';
import { 
  Users, 
  MessageSquare, 
  DollarSign, 
  TrendingUp,
  Activity,
  Zap
} from 'lucide-react';

async function getAdminStats() {
  const supabase = await createServerSupabaseClient();

  // Get total users
  const { count: totalUsers } = await supabase
    .from('profiles')
    .select('*', { count: 'exact', head: true });

  // Get total questions
  const { count: totalQuestions } = await supabase
    .from('questions')
    .select('*', { count: 'exact', head: true });

  // Get total sessions (flip_sessions)
  const { count: totalSessions } = await supabase
    .from('flip_sessions')
    .select('*', { count: 'exact', head: true });

  // Get active subscriptions
  const { count: activeSubscriptions } = await supabase
    .from('subscriptions')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'active');

  // Get Plus users
  const { count: plusUsers } = await supabase
    .from('subscriptions')
    .select('*', { count: 'exact', head: true })
    .eq('plan', 'plus')
    .eq('status', 'active');

  // Get recent activity (last 7 days)
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  
  const { count: recentSessions } = await supabase
    .from('flip_sessions')
    .select('*', { count: 'exact', head: true })
    .gte('created_at', sevenDaysAgo.toISOString());

  return {
    totalUsers: totalUsers || 0,
    totalQuestions: totalQuestions || 0,
    totalSessions: totalSessions || 0,
    activeSubscriptions: activeSubscriptions || 0,
    plusUsers: plusUsers || 0,
    recentSessions: recentSessions || 0,
  };
}

export default async function RFAdminDashboard() {
  const stats = await getAdminStats();

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="mt-2 text-sm text-gray-600">
          Real-time metrics and platform statistics
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AdminStatCard
          title="Total Users"
          value={stats.totalUsers.toLocaleString()}
          icon={Users}
          iconBgColor="bg-blue-100"
          iconColor="text-blue-600"
        />

        <AdminStatCard
          title="Total Questions"
          value={stats.totalQuestions.toLocaleString()}
          icon={MessageSquare}
          iconBgColor="bg-coral-100"
          iconColor="text-coral-600"
        />

        <AdminStatCard
          title="Total Sessions"
          value={stats.totalSessions.toLocaleString()}
          icon={Activity}
          iconBgColor="bg-purple-100"
          iconColor="text-purple-600"
        />

        <AdminStatCard
          title="Active Subscriptions"
          value={stats.activeSubscriptions.toLocaleString()}
          icon={DollarSign}
          iconBgColor="bg-green-100"
          iconColor="text-green-600"
        />

        <AdminStatCard
          title="Plus Users"
          value={stats.plusUsers.toLocaleString()}
          icon={Zap}
          iconBgColor="bg-amber-100"
          iconColor="text-amber-600"
        />

        <AdminStatCard
          title="Sessions (7 days)"
          value={stats.recentSessions.toLocaleString()}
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
    </div>
  );
}
