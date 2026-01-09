// File: app/rfadmin/link-health/page.tsx
// Created: 2026-01-02
// Version: 3.0.0
// Last Version: 2.5.0
// RelationFlips™ - Link Health Monitor (Refactored)
// CHANGES v3.0.0: Major refactor - extracted components, improved maintainability, reduced file size from 900+ to ~300 lines

'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { RefreshCw, Zap, AlertTriangle } from 'lucide-react';
import { LinkHealthStats } from './components/LinkHealthStats';
import { QuickVerifyMode } from './components/QuickVerifyMode';
import { BookListItem } from './components/BookListItem';
import type { Book, Stats, FilterTab, LinkStatus } from './types';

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
  
  // Quick Verify mode
  const [isQuickVerifyMode, setIsQuickVerifyMode] = useState(false);
  const [verifyQueue, setVerifyQueue] = useState<Book[]>([]);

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

  const updateAsins = async (bookId: string, asin: string, audibleAsin: string) => {
    setUpdatingBook(bookId);
    try {
      const response = await fetch('/api/admin/books/update-asins', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          bookId, 
          asin: asin.trim(),
          audibleAsin: audibleAsin.trim() || null
        })
      });

      if (response.ok) {
        await fetchLinkHealth();
      } else {
        const data = await response.json();
        alert(data.error || 'Failed to update ASINs');
      }
    } catch (error) {
      console.error('Failed to update ASINs:', error);
      alert('Failed to update ASINs');
    } finally {
      setUpdatingBook(null);
    }
  };

  const startQuickVerify = () => {
    // Create prioritized queue: never checked first, then oldest checked
    const queue = [...allBooks].sort((a, b) => {
      const aChecked = a.last_checked ? new Date(a.last_checked).getTime() : 0;
      const bChecked = b.last_checked ? new Date(b.last_checked).getTime() : 0;
      
      if (aChecked === 0 && bChecked > 0) return -1;
      if (bChecked === 0 && aChecked > 0) return 1;
      
      return aChecked - bChecked;
    });

    setVerifyQueue(queue);
    setIsQuickVerifyMode(true);
  };

  const exitQuickVerify = async () => {
    setIsQuickVerifyMode(false);
    setVerifyQueue([]);
    await fetchLinkHealth();
  };

  const handleQuickVerifyMarkStatus = async (bookId: string, status: LinkStatus) => {
    const book = verifyQueue.find(b => b.id === bookId);
    if (!book) return;

    setUpdatingBook(bookId);

    try {
      // Update Amazon status
      await fetch('/api/admin/books/update-link-status', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookId, linkType: 'amazon', status })
      });

      // Update Audible status (if applicable)
      if (book.audible_available && book.audible_asin) {
        await fetch('/api/admin/books/update-link-status', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ bookId, linkType: 'audible', status })
        });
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
    if (activeFilter === 'never_checked') return !book.last_checked;
    return book.link_status === activeFilter;
  });

  const neverCheckedCount = allBooks.filter(b => !b.last_checked).length;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <RefreshCw className="w-8 h-8 animate-spin text-coral-500" />
      </div>
    );
  }

  // Quick Verify Mode
  if (isQuickVerifyMode && verifyQueue.length > 0) {
    return (
      <QuickVerifyMode
        queue={verifyQueue}
        onExit={exitQuickVerify}
        onMarkStatus={handleQuickVerifyMarkStatus}
        onUpdateAsins={updateAsins}
        isUpdating={updatingBook !== null}
      />
    );
  }

  // Normal List View
  return (
    <div className="min-h-screen flex flex-col space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Link Health Monitor</h1>
          <p className="text-sm text-gray-600 mt-1">
            Manual verification with inline ASIN editing
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={fetchLinkHealth}
            variant="outline"
            className="flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </Button>
          <Button
            onClick={startQuickVerify}
            className="flex items-center gap-2 bg-coral-500 hover:bg-coral-600 text-white"
          >
            <Zap className="w-4 h-4" />
            Quick Verify ({allBooks.length})
          </Button>
        </div>
      </div>

      {/* Never Checked Alert */}
      {neverCheckedCount > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex items-start gap-3 flex-shrink-0">
          <AlertTriangle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-orange-900">
              {neverCheckedCount} books have never been verified
            </p>
            <p className="text-xs text-orange-700 mt-1">
              Use Quick Verify mode to efficiently check all books. Fix broken links with inline ASIN editing.
            </p>
          </div>
          <button
            onClick={() => setActiveFilter('never_checked')}
            className="text-sm text-orange-600 hover:text-orange-700 font-medium underline"
          >
            View
          </button>
        </div>
      )}

      {/* Stats Grid */}
      <LinkHealthStats stats={stats} neverCheckedCount={neverCheckedCount} />

      {/* Filter Tabs */}
      <div className="bg-white rounded-lg border border-gray-200 flex-1 flex flex-col min-h-0">
        <div className="border-b border-gray-200 flex-shrink-0">
          <div className="flex gap-1 p-2 overflow-x-auto">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                activeFilter === 'all'
                  ? 'bg-coral-50 text-coral-700'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              All ({stats.total})
            </button>
            <button
              onClick={() => setActiveFilter('never_checked')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                activeFilter === 'never_checked'
                  ? 'bg-orange-50 text-orange-700'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Never Checked ({neverCheckedCount})
            </button>
            <button
              onClick={() => setActiveFilter('active')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                activeFilter === 'active'
                  ? 'bg-green-50 text-green-700'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Active ({stats.active})
            </button>
            <button
              onClick={() => setActiveFilter('broken')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                activeFilter === 'broken'
                  ? 'bg-red-50 text-red-700'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Broken ({stats.broken})
            </button>
            <button
              onClick={() => setActiveFilter('unavailable')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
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
        <div className="divide-y divide-gray-200 flex-1 overflow-y-auto">
          {filteredBooks.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              <p>No books found for this filter.</p>
            </div>
          ) : (
            filteredBooks.map((book) => (
              <BookListItem
                key={book.id}
                book={book}
                onUpdateStatus={updateLinkStatus}
                onUpdateAsins={updateAsins}
                isUpdating={updatingBook === book.id}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
