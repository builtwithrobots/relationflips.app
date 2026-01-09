// File: app/rfadmin/link-health/page.tsx
// Created: 2026-01-02
// Version: 2.2.0
// Last Version: 2.1.0
// RelationFlips™ - Link Health Monitoring with Automated Checking
// CHANGES v2.2.0: Added "Check All Links" button with progress tracking and automated verification

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { 
  RefreshCw, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  ExternalLink,
  Calendar,
  TrendingUp,
  Zap
} from 'lucide-react';

interface Book {
  id: string;
  title: string;
  author: string;
  asin: string;
  audible_asin?: string;
  audible_available: boolean;
  foundation: string;
  vibe_level: string;
  link_status: 'active' | 'broken' | 'unavailable';
  amazon_link_status: 'active' | 'broken' | 'unavailable';
  audible_link_status: 'active' | 'broken' | 'unavailable' | 'not_applicable';
  last_checked: string;
}

interface Stats {
  total: number;
  active: number;
  broken: number;
  unavailable: number;
  lastCheckDate: string | null;
}

type FilterTab = 'all' | 'active' | 'broken' | 'unavailable';

export default function LinkHealthPage() {
  const [stats, setStats] = useState<Stats>({
    total: 0,
    active: 0,
    broken: 0,
    unavailable: 0,
    lastCheckDate: null
  });
  const [allBooks, setAllBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const [updatingBook, setUpdatingBook] = useState<string | null>(null);
  const [isCheckingLinks, setIsCheckingLinks] = useState(false);
  const [checkProgress, setCheckProgress] = useState({ current: 0, total: 0 });

  useEffect(() => {
    fetchLinkHealth();
  }, []);

  const fetchLinkHealth = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/admin/books/link-health');
      const data = await response.json();
      setStats(data.stats);
      setAllBooks(data.allBooks || []);
    } catch (error) {
      console.error('Failed to fetch link health:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const checkAllLinks = async () => {
    if (isCheckingLinks) return;
    
    const confirmed = confirm(
      `This will check ${stats.total} books and may take ${Math.ceil(stats.total * 2 / 60)} minutes. ` +
      `Amazon may rate-limit requests. Continue?`
    );
    
    if (!confirmed) return;

    setIsCheckingLinks(true);
    setCheckProgress({ current: 0, total: stats.total });

    try {
      const response = await fetch('/api/admin/books/check-links', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}) // Empty body = check all books
      });

      const data = await response.json();

      if (data.success) {
        alert(
          `Link check complete!\n\n` +
          `✅ Active: ${data.summary.active}\n` +
          `❌ Broken: ${data.summary.broken}\n` +
          `⚠️ Unavailable: ${data.summary.unavailable}\n` +
          `${data.summary.errors > 0 ? `⚠️ Errors: ${data.summary.errors}` : ''}`
        );
        await fetchLinkHealth(); // Refresh data
      } else {
        alert('Failed to check links. Please try again.');
      }
    } catch (error) {
      console.error('Failed to check links:', error);
      alert('Failed to check links. Please try again.');
    } finally {
      setIsCheckingLinks(false);
      setCheckProgress({ current: 0, total: 0 });
    }
  };

  const updateLinkStatus = async (bookId: string, linkType: 'amazon' | 'audible', status: string) => {
    setUpdatingBook(bookId);
    try {
      const response = await fetch('/api/admin/books/update-link-status', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookId, linkType, status })
      });

      if (response.ok) {
        await fetchLinkHealth();
      } else {
        alert('Failed to update status');
      }
    } catch (error) {
      console.error('Failed to update status:', error);
      alert('Failed to update status');
    } finally {
      setUpdatingBook(null);
    }
  };

  const filteredBooks = allBooks.filter(book => {
    if (activeFilter === 'all') return true;
    return book.link_status === activeFilter;
  });

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Never';
    return new Date(dateString).toLocaleString();
  };

  const capitalizeFoundation = (foundation: string) => {
    return foundation
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      active: 'bg-green-100 text-green-700',
      broken: 'bg-red-100 text-red-700',
      unavailable: 'bg-orange-100 text-orange-700',
      not_applicable: 'bg-gray-100 text-gray-500'
    };
    return styles[status as keyof typeof styles] || 'bg-gray-100 text-gray-700';
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <RefreshCw className="w-8 h-8 animate-spin text-coral-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Link Health Monitor</h1>
          <p className="text-sm text-gray-600 mt-1">
            Automated verification of Amazon and Audible link status
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={fetchLinkHealth}
            variant="outline"
            className="flex items-center gap-2"
            disabled={isCheckingLinks}
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </Button>
          <Button
            onClick={checkAllLinks}
            disabled={isCheckingLinks}
            className="flex items-center gap-2 bg-coral-500 hover:bg-coral-600 text-white"
          >
            {isCheckingLinks ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Checking... {checkProgress.current}/{checkProgress.total}
              </>
            ) : (
              <>
                <Zap className="w-4 h-4" />
                Check All Links
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Progress Bar (shown during checking) */}
      {isCheckingLinks && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              Checking links... This may take several minutes
            </span>
            <span className="text-sm text-gray-600">
              ~{Math.ceil((checkProgress.total * 2) / 60)} minutes remaining
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-coral-400 to-coral-500 rounded-full transition-all duration-500"
              style={{ width: `${(checkProgress.current / checkProgress.total) * 100}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">
            ⚠️ Rate limiting: 2 seconds delay between each check to avoid Amazon blocking
          </p>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Books</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{stats.total}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-gray-400" />
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Links</p>
              <p className="text-3xl font-bold text-green-600 mt-1">{stats.active}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Broken Links</p>
              <p className="text-3xl font-bold text-red-600 mt-1">{stats.broken}</p>
            </div>
            <XCircle className="w-8 h-8 text-red-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Unavailable</p>
              <p className="text-3xl font-bold text-orange-600 mt-1">{stats.unavailable}</p>
            </div>
            <AlertCircle className="w-8 h-8 text-orange-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Last Updated</p>
              <p className="text-xs font-medium text-gray-900 mt-1">
                {stats.lastCheckDate ? new Date(stats.lastCheckDate).toLocaleDateString() : 'Never'}
              </p>
              <p className="text-xs text-gray-500">
                {stats.lastCheckDate ? new Date(stats.lastCheckDate).toLocaleTimeString() : ''}
              </p>
            </div>
            <Calendar className="w-8 h-8 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="border-b border-gray-200">
          <div className="flex gap-1 p-2">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                activeFilter === 'all'
                  ? 'bg-coral-50 text-coral-700'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              All ({stats.total})
            </button>
            <button
              onClick={() => setActiveFilter('active')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                activeFilter === 'active'
                  ? 'bg-green-50 text-green-700'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Active ({stats.active})
            </button>
            <button
              onClick={() => setActiveFilter('broken')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                activeFilter === 'broken'
                  ? 'bg-red-50 text-red-700'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Broken ({stats.broken})
            </button>
            <button
              onClick={() => setActiveFilter('unavailable')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                activeFilter === 'unavailable'
                  ? 'bg-orange-50 text-orange-700'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Unavailable ({stats.unavailable})
            </button>
          </div>
        </div>

        {/* Books List */}
        <div className="divide-y divide-gray-200 max-h-[600px] overflow-y-auto">
          {filteredBooks.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              <p>No books found for this filter.</p>
            </div>
          ) : (
            filteredBooks.map((book) => (
              <div key={book.id} className="p-6 hover:bg-gray-50">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <Link
                        href={`/rfadmin/books?bookId=${book.id}&tab=browse`}
                        className="font-semibold text-gray-900 hover:text-coral-600 transition-colors"
                      >
                        {book.title}
                      </Link>
                      <span className={`px-2 py-0.5 text-xs font-medium rounded ${getStatusBadge(book.link_status)}`}>
                        {book.link_status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">by {book.author}</p>
                    
                    {/* Manual Status Controls */}
                    <div className="space-y-2">
                      {/* Amazon */}
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-gray-700 w-20">Amazon:</span>
                        <a
                          href={`https://www.amazon.com/dp/${book.asin}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 px-3 py-1 text-sm text-blue-600 hover:bg-blue-50 rounded transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Test Link
                        </a>
                        <select
                          value={book.amazon_link_status}
                          onChange={(e) => updateLinkStatus(book.id, 'amazon', e.target.value)}
                          disabled={updatingBook === book.id}
                          className="px-3 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-coral-500 disabled:opacity-50"
                        >
                          <option value="active">Active</option>
                          <option value="broken">Broken</option>
                          <option value="unavailable">Unavailable</option>
                        </select>
                      </div>

                      {/* Audible */}
                      {book.audible_available && book.audible_asin && (
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-medium text-gray-700 w-20">Audible:</span>
                          <a
                            href={`https://www.audible.com/pd/${book.audible_asin}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 px-3 py-1 text-sm text-blue-600 hover:bg-blue-50 rounded transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Test Link
                          </a>
                          <select
                            value={book.audible_link_status}
                            onChange={(e) => updateLinkStatus(book.id, 'audible', e.target.value)}
                            disabled={updatingBook === book.id}
                            className="px-3 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-coral-500 disabled:opacity-50"
                          >
                            <option value="active">Active</option>
                            <option value="broken">Broken</option>
                            <option value="unavailable">Unavailable</option>
                          </select>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2 text-xs text-gray-500 mt-3">
                      <span className="px-2 py-1 bg-gray-100 rounded">
                        {capitalizeFoundation(book.foundation)}
                      </span>
                      <span className="px-2 py-1 bg-gray-100 rounded capitalize">
                        {book.vibe_level}
                      </span>
                      <span className="px-2 py-1 bg-gray-100 rounded">
                        ASIN: {book.asin}
                      </span>
                      <span className="px-2 py-1 bg-gray-100 rounded">
                        Last checked: {formatDate(book.last_checked)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
