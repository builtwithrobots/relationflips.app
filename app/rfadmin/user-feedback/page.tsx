// File: app/rfadmin/user-feedback/page.tsx
// Created: 2026-02-14
// Version: 1.0.0
// RelationFlips™ - Admin User Feedback Dashboard
// Displays all user feedback from the database with filtering and status management

'use client';

import { useState, useEffect } from 'react';
import {
  MessageSquareHeart,
  RefreshCw,
  Inbox,
  CheckCircle2,
  Eye,
  XCircle,
  Clock,
  Filter,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface FeedbackItem {
  id: string;
  user_id: string;
  user_email: string | null;
  user_name: string | null;
  message: string;
  category: string;
  status: string;
  created_at: string;
}

interface FeedbackCounts {
  total: number;
  new: number;
  reviewed: number;
  resolved: number;
  dismissed: number;
}

type StatusFilter = 'all' | 'new' | 'reviewed' | 'resolved' | 'dismissed';

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string; icon: React.ElementType }> = {
  new: { label: 'New', color: 'text-blue-700', bg: 'bg-blue-50 border-blue-200', icon: Inbox },
  reviewed: { label: 'Reviewed', color: 'text-yellow-700', bg: 'bg-yellow-50 border-yellow-200', icon: Eye },
  resolved: { label: 'Resolved', color: 'text-green-700', bg: 'bg-green-50 border-green-200', icon: CheckCircle2 },
  dismissed: { label: 'Dismissed', color: 'text-gray-500', bg: 'bg-gray-50 border-gray-200', icon: XCircle },
};

const CATEGORY_LABELS: Record<string, string> = {
  'general': 'General',
  'New Feature Idea': 'New Feature Idea',
  'Improve a Feature': 'Improve a Feature',
  'User Experience': 'User Experience',
  'Something I Love': 'Something I Love',
  'Something Confusing': 'Something Confusing',
};

export default function UserFeedbackPage() {
  const [feedback, setFeedback] = useState<FeedbackItem[]>([]);
  const [counts, setCounts] = useState<FeedbackCounts>({ total: 0, new: 0, reviewed: 0, resolved: 0, dismissed: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<StatusFilter>('all');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    fetchFeedback();
  }, [activeFilter]);

  const fetchFeedback = async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (activeFilter !== 'all') {
        params.set('status', activeFilter);
      }
      const response = await fetch(`/api/admin/feedback?${params.toString()}`);
      const data = await response.json();
      setFeedback(data.feedback || []);
      setCounts(data.counts || { total: 0, new: 0, reviewed: 0, resolved: 0, dismissed: 0 });
    } catch (error) {
      console.error('Failed to fetch feedback:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateStatus = async (feedbackId: string, newStatus: string) => {
    setUpdatingId(feedbackId);
    try {
      const response = await fetch('/api/admin/feedback', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ feedbackId, status: newStatus }),
      });

      if (response.ok) {
        setFeedback(prev =>
          prev.map(item =>
            item.id === feedbackId ? { ...item, status: newStatus } : item
          )
        );
        // Update counts locally
        setCounts(prev => {
          const old = feedback.find(f => f.id === feedbackId);
          if (!old) return prev;
          return {
            ...prev,
            [old.status]: Math.max(0, prev[old.status as keyof FeedbackCounts] as number - 1),
            [newStatus]: (prev[newStatus as keyof FeedbackCounts] as number) + 1,
          };
        });
      }
    } catch (error) {
      console.error('Failed to update feedback status:', error);
    } finally {
      setUpdatingId(null);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  const filterTabs: { key: StatusFilter; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: counts.total },
    { key: 'new', label: 'New', count: counts.new },
    { key: 'reviewed', label: 'Reviewed', count: counts.reviewed },
    { key: 'resolved', label: 'Resolved', count: counts.resolved },
    { key: 'dismissed', label: 'Dismissed', count: counts.dismissed },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-coral-100 rounded-lg flex items-center justify-center">
            <MessageSquareHeart className="w-5 h-5 text-coral-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">User Feedback</h1>
            <p className="text-sm text-gray-500">{counts.total} total submissions</p>
          </div>
        </div>
        <button
          onClick={() => fetchFeedback()}
          disabled={isLoading}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
        >
          <RefreshCw className={cn('w-4 h-4', isLoading && 'animate-spin')} />
          Refresh
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <Inbox className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-medium text-blue-600 uppercase">New</span>
          </div>
          <p className="text-2xl font-bold text-blue-900">{counts.new}</p>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <Eye className="w-4 h-4 text-yellow-600" />
            <span className="text-xs font-medium text-yellow-600 uppercase">Reviewed</span>
          </div>
          <p className="text-2xl font-bold text-yellow-900">{counts.reviewed}</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <CheckCircle2 className="w-4 h-4 text-green-600" />
            <span className="text-xs font-medium text-green-600 uppercase">Resolved</span>
          </div>
          <p className="text-2xl font-bold text-green-900">{counts.resolved}</p>
        </div>
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <XCircle className="w-4 h-4 text-gray-500" />
            <span className="text-xs font-medium text-gray-500 uppercase">Dismissed</span>
          </div>
          <p className="text-2xl font-bold text-gray-700">{counts.dismissed}</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
        <Filter className="w-4 h-4 text-gray-400 ml-2 mr-1" />
        {filterTabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveFilter(tab.key)}
            className={cn(
              'px-3 py-1.5 text-sm font-medium rounded-md transition-colors',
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

      {/* Feedback Table */}
      {isLoading ? (
        <div className="flex items-center justify-center py-16">
          <RefreshCw className="w-6 h-6 text-gray-400 animate-spin" />
          <span className="ml-3 text-gray-500">Loading feedback...</span>
        </div>
      ) : feedback.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
          <MessageSquareHeart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">No feedback found</p>
          <p className="text-gray-400 text-sm mt-1">
            {activeFilter !== 'all' ? 'Try a different filter' : 'Feedback will appear here once users submit it'}
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Status</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">User</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Category</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Message</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Date</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {feedback.map(item => {
                  const statusConfig = STATUS_CONFIG[item.status] || STATUS_CONFIG.new;
                  const StatusIcon = statusConfig.icon;

                  return (
                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                      {/* Status */}
                      <td className="px-4 py-3">
                        <span className={cn(
                          'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border',
                          statusConfig.bg,
                          statusConfig.color,
                        )}>
                          <StatusIcon className="w-3 h-3" />
                          {statusConfig.label}
                        </span>
                      </td>

                      {/* User */}
                      <td className="px-4 py-3">
                        <div className="min-w-[120px]">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {item.user_name || 'Anonymous'}
                          </p>
                          <p className="text-xs text-gray-400 truncate">
                            {item.user_email || item.user_id}
                          </p>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="px-4 py-3">
                        <span className="text-xs font-medium text-gray-600 bg-gray-100 px-2 py-1 rounded-md whitespace-nowrap">
                          {CATEGORY_LABELS[item.category] || item.category}
                        </span>
                      </td>

                      {/* Message */}
                      <td className="px-4 py-3">
                        <p className="text-sm text-gray-700 max-w-md">
                          {item.message}
                        </p>
                      </td>

                      {/* Date */}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5 text-xs text-gray-500 whitespace-nowrap">
                          <Clock className="w-3 h-3" />
                          {formatDate(item.created_at)}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          {item.status !== 'reviewed' && (
                            <button
                              onClick={() => updateStatus(item.id, 'reviewed')}
                              disabled={updatingId === item.id}
                              className="p-1.5 text-yellow-600 hover:bg-yellow-50 rounded-md transition-colors disabled:opacity-50"
                              title="Mark as Reviewed"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                          )}
                          {item.status !== 'resolved' && (
                            <button
                              onClick={() => updateStatus(item.id, 'resolved')}
                              disabled={updatingId === item.id}
                              className="p-1.5 text-green-600 hover:bg-green-50 rounded-md transition-colors disabled:opacity-50"
                              title="Mark as Resolved"
                            >
                              <CheckCircle2 className="w-4 h-4" />
                            </button>
                          )}
                          {item.status !== 'dismissed' && (
                            <button
                              onClick={() => updateStatus(item.id, 'dismissed')}
                              disabled={updatingId === item.id}
                              className="p-1.5 text-gray-400 hover:bg-gray-100 rounded-md transition-colors disabled:opacity-50"
                              title="Dismiss"
                            >
                              <XCircle className="w-4 h-4" />
                            </button>
                          )}
                          {item.status !== 'new' && (
                            <button
                              onClick={() => updateStatus(item.id, 'new')}
                              disabled={updatingId === item.id}
                              className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-md transition-colors disabled:opacity-50"
                              title="Reset to New"
                            >
                              <Inbox className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
