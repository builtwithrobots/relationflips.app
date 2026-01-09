// File: app/rfadmin/link-health/page.tsx
// Created: 2026-01-02
// Version: 2.3.0
// Last Version: 2.2.0
// RelationFlips™ - Client-Side Link Health Checking
// CHANGES v2.3.0: Moved link checking to browser (client-side) to bypass Amazon bot detection using admin's legitimate session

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
  Zap,
  Pause,
  Play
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

interface CheckResult {
  bookId: string;
  title: string;
  amazonStatus: 'active' | 'broken' | 'unavailable';
  audibleStatus: 'active' | 'broken' | 'unavailable' | 'not_applicable';
  overallStatus: 'active' | 'broken' | 'unavailable';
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
  const [isPaused, setIsPaused] = useState(false);
  const [checkProgress, setCheckProgress] = useState({ current: 0, total: 0 });
  const [checkResults, setCheckResults] = useState<CheckResult[]>([]);
  const [currentBookTitle, setCurrentBookTitle] = useState('');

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

  // Client-side link checker - runs in browser
  const checkUrlInBrowser = async (url: string): Promise<'active' | 'broken' | 'unavailable'> => {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000); // 15 second timeout

      // Use fetch with no-cors mode to avoid CORS issues
      // We can't read the response, but we can detect network errors
      const response = await fetch(url, {
        method: 'HEAD',
        mode: 'no-cors', // Bypass CORS restrictions
        signal: controller.signal,
        credentials: 'include', // Use browser's cookies
        cache: 'no-cache'
      });

      clearTimeout(timeoutId);

      // With no-cors, we can't read status codes
      // But if fetch succeeds without error, the URL is probably valid
      return 'active';

    } catch (error: any) {
      console.error(`Error checking ${url}:`, error);

      // Network error or timeout = unavailable (might be temporary)
      if (error.name === 'AbortError') {
        return 'unavailable';
      }

      // Other fetch errors = broken
      return 'broken';
    }
  };

  // Alternative: Try to load in hidden iframe (more reliable for Amazon)
  const checkUrlViaIframe = (url: string): Promise<'active' | 'broken' | 'unavailable'> => {
    return new Promise((resolve) => {
      const iframe = document.createElement('iframe');
      iframe.style.display = 'none';
      iframe.style.position = 'absolute';
      iframe.style.width = '0';
      iframe.style.height = '0';
      
      const timeout = setTimeout(() => {
        cleanup();
        resolve('unavailable'); // Timeout = unavailable
      }, 15000);

      const cleanup = () => {
        clearTimeout(timeout);
        if (iframe.parentNode) {
          document.body.removeChild(iframe);
        }
      };

      iframe.onload = () => {
        cleanup();
        resolve('active'); // Successfully loaded
      };

      iframe.onerror = () => {
        cleanup();
        resolve('broken'); // Failed to load
      };

      document.body.appendChild(iframe);
      iframe.src = url;
    });
  };

  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  const checkAllLinks = async () => {
    if (isCheckingLinks) {
      setIsPaused(!isPaused);
      return;
    }
    
    const confirmed = confirm(
      `This will check ${stats.total} books in your browser and may take ${Math.ceil(stats.total * 2 / 60)} minutes.\n\n` +
      `Keep this tab open and active. Continue?`
    );
    
    if (!confirmed) return;

    setIsCheckingLinks(true);
    setIsPaused(false);
    setCheckProgress({ current: 0, total: stats.total });
    setCheckResults([]);

    const results: CheckResult[] = [];

    for (let i = 0; i < allBooks.length; i++) {
      // Check if paused
      while (isPaused && isCheckingLinks) {
        await delay(500);
      }

      if (!isCheckingLinks) break; // User cancelled

      const book = allBooks[i];
      setCurrentBookTitle(book.title);
      setCheckProgress({ current: i + 1, total: stats.total });

      try {
        // Check Amazon link using iframe method (more reliable)
        const amazonUrl = `https://www.amazon.com/dp/${book.asin}`;
        const amazonStatus = await checkUrlViaIframe(amazonUrl);

        // Check Audible link (if applicable)
        let audibleStatus: 'active' | 'broken' | 'unavailable' | 'not_applicable' = 'not_applicable';
        if (book.audible_available && book.audible_asin) {
          const audibleUrl = `https://www.audible.com/pd/${book.audible_asin}`;
          audibleStatus = await checkUrlViaIframe(audibleUrl);
        }

        // Calculate overall status (worst case wins)
        let overallStatus: 'active' | 'broken' | 'unavailable' = 'active';
        if (amazonStatus === 'broken' || audibleStatus === 'broken') {
          overallStatus = 'broken';
        } else if (amazonStatus === 'unavailable' || audibleStatus === 'unavailable') {
          overallStatus = 'unavailable';
        }

        // Update database via API
        await fetch('/api/admin/books/update-link-status', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            bookId: book.id, 
            linkType: 'amazon', 
            status: amazonStatus 
          })
        });

        if (audibleStatus !== 'not_applicable') {
          await fetch('/api/admin/books/update-link-status', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
              bookId: book.id, 
              linkType: 'audible', 
              status: audibleStatus 
            })
          });
        }

        const result: CheckResult = {
          bookId: book.id,
          title: book.title,
          amazonStatus,
          audibleStatus,
          overallStatus
        };

        results.push(result);
        setCheckResults([...results]);

        // Delay between checks (2 seconds)
        if (i < allBooks.length - 1) {
          await delay(2000);
        }

      } catch (error) {
        console.error(`Error checking book ${book.id}:`, error);
        results.push({
          bookId: book.id,
          title: book.title,
          amazonStatus: 'unavailable',
          audibleStatus: 'not_applicable',
          overallStatus: 'unavailable'
        });
      }
    }

    // Calculate summary
    const summary = {
      totalChecked: results.length,
      active: results.filter(r => r.overallStatus === 'active').length,
      broken: results.filter(r => r.overallStatus === 'broken').length,
      unavailable: results.filter(r => r.overallStatus === 'unavailable').length
    };

    alert(
      `Link check complete!\n\n` +
      `✅ Active: ${summary.active}\n` +
      `❌ Broken: ${summary.broken}\n` +
      `⚠️ Unavailable: ${summary.unavailable}`
    );

    setIsCheckingLinks(false);
    setIsPaused(false);
    setCurrentBookTitle('');
    await fetchLinkHealth(); // Refresh data
  };

  const cancelCheck = () => {
    setIsCheckingLinks(false);
    setIsPaused(false);
    setCurrentBookTitle('');
    fetchLinkHealth();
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
            Client-side verification using your browser session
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
          {isCheckingLinks ? (
            <>
              <Button
                onClick={() => setIsPaused(!isPaused)}
                variant="outline"
                className="flex items-center gap-2"
              >
                {isPaused ? (
                  <>
                    <Play className="w-4 h-4" />
                    Resume
                  </>
                ) : (
                  <>
                    <Pause className="w-4 h-4" />
                    Pause
                  </>
                )}
              </Button>
              <Button
                onClick={cancelCheck}
                variant="outline"
                className="flex items-center gap-2 text-red-600 hover:text-red-700"
              >
                Cancel
              </Button>
            </>
          ) : (
            <Button
              onClick={checkAllLinks}
              className="flex items-center gap-2 bg-coral-500 hover:bg-coral-600 text-white"
            >
              <Zap className="w-4 h-4" />
              Check All Links
            </Button>
          )}
        </div>
      </div>

      {/* Progress Bar (shown during checking) */}
      {isCheckingLinks && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              {isPaused ? '⏸️ Paused' : `Checking: ${currentBookTitle}`}
            </span>
            <span className="text-sm text-gray-600">
              {checkProgress.current} / {checkProgress.total} books
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-coral-400 to-coral-500 rounded-full transition-all duration-500"
              style={{ width: `${(checkProgress.current / checkProgress.total) * 100}%` }}
            />
          </div>
          <div className="flex items-center justify-between mt-2">
            <p className="text-xs text-gray-500">
              ⚠️ Keep this tab open and active • 2 second delay between checks
            </p>
            <p className="text-xs text-gray-600">
              ~{Math.ceil(((checkProgress.total - checkProgress.current) * 2) / 60)} min remaining
            </p>
          </div>
          
          {/* Live Results Summary */}
          {checkResults.length > 0 && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-green-600">
                    {checkResults.filter(r => r.overallStatus === 'active').length}
                  </p>
                  <p className="text-xs text-gray-600">Active</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-red-600">
                    {checkResults.filter(r => r.overallStatus === 'broken').length}
                  </p>
                  <p className="text-xs text-gray-600">Broken</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-orange-600">
                    {checkResults.filter(r => r.overallStatus === 'unavailable').length}
                  </p>
                  <p className="text-xs text-gray-600">Unavailable</p>
                </div>
              </div>
            </div>
          )}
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
