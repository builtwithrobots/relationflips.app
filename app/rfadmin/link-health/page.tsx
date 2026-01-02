// File: app/rfadmin/link-health/page.tsx
// Created: 2026-01-02
// Version: 1.2.0
// Last Version: 1.1.0
// RelationFlips™ - Link Health Monitoring Dashboard
// CHANGES v1.2.0: Display separate Amazon/Audible link status

'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { 
  RefreshCw, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  ExternalLink,
  Calendar,
  TrendingUp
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
  const [isChecking, setIsChecking] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');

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

  const runLinkCheck = async () => {
    setIsChecking(true);
    try {
      const response = await fetch('/api/admin/books/trigger-link-check', {
        method: 'POST'
      });
      
      if (response.ok) {
        await fetchLinkHealth();
        alert('Link check completed successfully!');
      } else {
        const error = await response.json();
        alert(`Failed to run link check: ${error.message || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Failed to run link check:', error);
      alert('Failed to run link check. Please try again.');
    } finally {
      setIsChecking(false);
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

  const getStatusIcon = (status: string) => {
    if (status === 'active') return <CheckCircle className="w-4 h-4 text-green-600" />;
    if (status === 'broken') return <XCircle className="w-4 h-4 text-red-600" />;
    if (status === 'unavailable') return <AlertCircle className="w-4 h-4 text-orange-600" />;
    return null;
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
            Track Amazon and Audible link status for all books
          </p>
        </div>
        <Button
          onClick={runLinkCheck}
          disabled={isChecking}
          className="flex items-center gap-2"
        >
          <RefreshCw className={`w-4 h-4 ${isChecking ? 'animate-spin' : ''}`} />
          {isChecking ? 'Checking Links...' : 'Run Link Check'}
        </Button>
      </div>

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
              <p className="text-sm text-gray-600">Last Checked</p>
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
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-gray-900">{book.title}</h3>
                      <span className={`px-2 py-0.5 text-xs font-medium rounded ${getStatusBadge(book.link_status)}`}>
                        {book.link_status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">by {book.author}</p>
                    
                    {/* Link Status Indicators */}
                    <div className="flex items-center gap-4 mb-3">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(book.amazon_link_status)}
                        <span className="text-sm text-gray-700">
                          Amazon: <span className={`font-medium ${
                            book.amazon_link_status === 'active' ? 'text-green-700' :
                            book.amazon_link_status === 'broken' ? 'text-red-700' :
                            'text-orange-700'
                          }`}>{book.amazon_link_status}</span>
                        </span>
                      </div>
                      {book.audible_available && book.audible_asin && (
                        <div className="flex items-center gap-2">
                          {getStatusIcon(book.audible_link_status)}
                          <span className="text-sm text-gray-700">
                            Audible: <span className={`font-medium ${
                              book.audible_link_status === 'active' ? 'text-green-700' :
                              book.audible_link_status === 'broken' ? 'text-red-700' :
                              book.audible_link_status === 'unavailable' ? 'text-orange-700' :
                              'text-gray-500'
                            }`}>{book.audible_link_status}</span>
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2 text-xs text-gray-500">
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
                  <div className="flex items-center gap-2 ml-4">
                    <a
                      href={`https://www.amazon.com/dp/${book.asin}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Amazon
                    </a>
                    {book.audible_available && book.audible_asin && (
                      <a
                        href={`https://www.audible.com/pd/${book.audible_asin}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Audible
                      </a>
                    )}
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
