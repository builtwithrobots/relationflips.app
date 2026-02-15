// File: app/rfadmin/users/page.tsx
// Created: 2026-02-15
// Version: 1.0.0
// RelationFlips™ - Admin Users Dashboard
// Displays all users with newsletter status, subscription tier, and CSV export

'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Users,
  RefreshCw,
  Download,
  Search,
  Mail,
  Crown,
  Star,
  UserCheck,
  Clock,
  ChevronDown,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface UserItem {
  id: string;
  email: string | null;
  full_name: string | null;
  relationship_stage: string | null;
  subscription_status: string | null;
  signup_source: string | null;
  is_early_adopter: boolean;
  early_adopter_number: number | null;
  created_at: string;
  total_sessions: number | null;
  current_streak: number | null;
  stripe_customer_id: string | null;
  purchased_products: string[] | null;
  newsletter_subscribed: boolean;
  newsletter_subscribed_at: string | null;
}

interface UserCounts {
  total: number;
  newsletter_subscribed: number;
  early_adopters: number;
  free: number;
  standard: number;
  plus: number;
}

type FilterKey = 'all' | 'newsletter' | 'early_adopter' | 'paying';

export default function UsersPage() {
  const [users, setUsers] = useState<UserItem[]>([]);
  const [counts, setCounts] = useState<UserCounts>({ total: 0, newsletter_subscribed: 0, early_adopters: 0, free: 0, standard: 0, plus: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [exportOpen, setExportOpen] = useState(false);

  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      const response = await fetch(`/api/admin/users?${params.toString()}`);
      const data = await response.json();
      setUsers(data.users || []);
      setCounts(data.counts || { total: 0, newsletter_subscribed: 0, early_adopters: 0, free: 0, standard: 0, plus: 0 });
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setIsLoading(false);
    }
  }, [search]);

  useEffect(() => {
    const timeout = setTimeout(() => fetchUsers(), search ? 300 : 0);
    return () => clearTimeout(timeout);
  }, [fetchUsers, search]);

  const handleExport = (type: 'all' | 'newsletter' | 'resend') => {
    setExportOpen(false);
    window.open(`/api/admin/users/export?type=${type}`, '_blank');
  };

  const filteredUsers = users.filter(u => {
    if (activeFilter === 'newsletter') return u.newsletter_subscribed;
    if (activeFilter === 'early_adopter') return u.is_early_adopter;
    if (activeFilter === 'paying') return u.subscription_status === 'standard' || u.subscription_status === 'plus';
    return true;
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const tierBadge = (status: string | null) => {
    if (status === 'plus') return { label: 'Plus', className: 'bg-purple-50 text-purple-700 border-purple-200' };
    if (status === 'standard') return { label: 'Standard', className: 'bg-blue-50 text-blue-700 border-blue-200' };
    return { label: 'Free', className: 'bg-gray-50 text-gray-600 border-gray-200' };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-coral-100 rounded-lg flex items-center justify-center">
            <Users className="w-5 h-5 text-coral-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Users</h1>
            <p className="text-sm text-gray-500">{counts.total} registered users</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => fetchUsers()}
            disabled={isLoading}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={cn('w-4 h-4', isLoading && 'animate-spin')} />
            Refresh
          </button>

          {/* Export Dropdown */}
          <div className="relative">
            <button
              onClick={() => setExportOpen(!exportOpen)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-coral-600 rounded-lg hover:bg-coral-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              Export CSV
              <ChevronDown className="w-3 h-3" />
            </button>
            {exportOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setExportOpen(false)} />
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl border border-gray-200 shadow-lg z-20 overflow-hidden">
                  <button
                    onClick={() => handleExport('resend')}
                    className="w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100"
                  >
                    <p className="text-sm font-medium text-gray-900">Resend Upload</p>
                    <p className="text-xs text-gray-500 mt-0.5">email, first_name, last_name — ready to import</p>
                  </button>
                  <button
                    onClick={() => handleExport('newsletter')}
                    className="w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100"
                  >
                    <p className="text-sm font-medium text-gray-900">Newsletter Subscribers</p>
                    <p className="text-xs text-gray-500 mt-0.5">Subscribers with subscription tier and source</p>
                  </button>
                  <button
                    onClick={() => handleExport('all')}
                    className="w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors"
                  >
                    <p className="text-sm font-medium text-gray-900">All Users (Full Data)</p>
                    <p className="text-xs text-gray-500 mt-0.5">Everything — sessions, streaks, purchases, etc.</p>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <Users className="w-4 h-4 text-gray-500" />
            <span className="text-xs font-medium text-gray-500 uppercase">Total</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{counts.total}</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <Mail className="w-4 h-4 text-green-600" />
            <span className="text-xs font-medium text-green-600 uppercase">Newsletter</span>
          </div>
          <p className="text-2xl font-bold text-green-900">{counts.newsletter_subscribed}</p>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <Star className="w-4 h-4 text-amber-600" />
            <span className="text-xs font-medium text-amber-600 uppercase">Early Adopters</span>
          </div>
          <p className="text-2xl font-bold text-amber-900">{counts.early_adopters}</p>
        </div>
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <UserCheck className="w-4 h-4 text-gray-500" />
            <span className="text-xs font-medium text-gray-500 uppercase">Free</span>
          </div>
          <p className="text-2xl font-bold text-gray-700">{counts.free}</p>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <Crown className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-medium text-blue-600 uppercase">Standard</span>
          </div>
          <p className="text-2xl font-bold text-blue-900">{counts.standard}</p>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <Crown className="w-4 h-4 text-purple-600" />
            <span className="text-xs font-medium text-purple-600 uppercase">Plus</span>
          </div>
          <p className="text-2xl font-bold text-purple-900">{counts.plus}</p>
        </div>
      </div>

      {/* Search + Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, email, or user ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-coral-500 focus:border-coral-500"
          />
        </div>
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
          {([
            { key: 'all' as FilterKey, label: 'All', count: counts.total },
            { key: 'newsletter' as FilterKey, label: 'Newsletter', count: counts.newsletter_subscribed },
            { key: 'early_adopter' as FilterKey, label: 'Early Adopters', count: counts.early_adopters },
            { key: 'paying' as FilterKey, label: 'Paying', count: counts.standard + counts.plus },
          ]).map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key)}
              className={cn(
                'px-3 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap',
                activeFilter === tab.key
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              )}
            >
              {tab.label}
              <span className={cn(
                'ml-1.5 text-xs',
                activeFilter === tab.key ? 'text-coral-600' : 'text-gray-400'
              )}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Users Table */}
      {isLoading ? (
        <div className="flex items-center justify-center py-16">
          <RefreshCw className="w-6 h-6 text-gray-400 animate-spin" />
          <span className="ml-3 text-gray-500">Loading users...</span>
        </div>
      ) : filteredUsers.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
          <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">No users found</p>
          <p className="text-gray-400 text-sm mt-1">
            {search ? 'Try a different search term' : 'Users will appear here once they sign up'}
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">User</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Tier</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Newsletter</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Early Adopter</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Source</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Sessions</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredUsers.map(user => {
                  const tier = tierBadge(user.subscription_status);

                  return (
                    <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                      {/* User */}
                      <td className="px-4 py-3">
                        <div className="min-w-[180px]">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {user.full_name || 'No name'}
                          </p>
                          <p className="text-xs text-gray-400 truncate">
                            {user.email || 'No email'}
                          </p>
                        </div>
                      </td>

                      {/* Tier */}
                      <td className="px-4 py-3">
                        <span className={cn(
                          'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border',
                          tier.className,
                        )}>
                          {tier.label}
                        </span>
                      </td>

                      {/* Newsletter */}
                      <td className="px-4 py-3">
                        {user.newsletter_subscribed ? (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700">
                            <Mail className="w-3 h-3" />
                            Subscribed
                          </span>
                        ) : (
                          <span className="text-xs text-gray-400">No</span>
                        )}
                      </td>

                      {/* Early Adopter */}
                      <td className="px-4 py-3">
                        {user.is_early_adopter ? (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700">
                            <Star className="w-3 h-3" />
                            #{user.early_adopter_number}
                          </span>
                        ) : (
                          <span className="text-xs text-gray-400">—</span>
                        )}
                      </td>

                      {/* Source */}
                      <td className="px-4 py-3">
                        <span className="text-xs text-gray-600">
                          {user.signup_source || '—'}
                        </span>
                      </td>

                      {/* Sessions */}
                      <td className="px-4 py-3">
                        <span className="text-xs text-gray-600">
                          {user.total_sessions ?? 0}
                        </span>
                      </td>

                      {/* Joined */}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5 text-xs text-gray-500 whitespace-nowrap">
                          <Clock className="w-3 h-3" />
                          {formatDate(user.created_at)}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="px-4 py-3 border-t border-gray-200 bg-gray-50 text-xs text-gray-500">
            Showing {filteredUsers.length} of {counts.total} users
          </div>
        </div>
      )}
    </div>
  );
}
