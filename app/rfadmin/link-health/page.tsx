// File: app/rfadmin/link-health/page.tsx
// Created: 2026-01-02
// Version: 2.5.0
// Last Version: 2.4.0
// RelationFlips™ - Link Health with Inline ASIN Editing
// CHANGES v2.5.0: Added ability to edit ASINs directly, fix broken links on the spot, test updated links

'use client';

import { useState, useEffect, useCallback } from 'react';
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
  Play,
  Check,
  X as XIcon,
  ChevronRight,
  AlertTriangle,
  Edit2,
  Save,
  RotateCcw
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

type FilterTab = 'all' | 'active' | 'broken' | 'unavailable' | 'never_checked';
type VerifyMode = 'off' | 'active';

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
  const [verifyMode, setVerifyMode] = useState<VerifyMode>('off');
  const [currentBookIndex, setCurrentBookIndex] = useState(0);
  const [verifiedCount, setVerifiedCount] = useState(0);
  const [verifyQueue, setVerifyQueue] = useState<Book[]>([]);

  // ASIN editing
  const [editingBook, setEditingBook] = useState<string | null>(null);
  const [editedAsin, setEditedAsin] = useState('');
  const [editedAudibleAsin, setEditedAudibleAsin] = useState('');

  useEffect(() => {
    fetchLinkHealth();
  }, []);

  // Keyboard shortcuts for Quick Verify mode
  useEffect(() => {
    if (verifyMode !== 'active' || verifyQueue.length === 0) return;

    const handleKeyPress = (e: KeyboardEvent) => {
      // Prevent if typing in an input
      if ((e.target as HTMLElement).tagName === 'INPUT' || 
          (e.target as HTMLElement).tagName === 'SELECT') return;

      const currentBook = verifyQueue[currentBookIndex];
      if (!currentBook) return;

      switch(e.key.toLowerCase()) {
        case ' ': // Space = Active
        case 'a': // A = Active
          e.preventDefault();
          markBookStatus(currentBook.id, 'active');
          break;
        case 'x': // X = Broken
        case 'b': // B = Broken
          e.preventDefault();
          markBookStatus(currentBook.id, 'broken');
          break;
        case 'u': // U = Unavailable
          e.preventDefault();
          markBookStatus(currentBook.id, 'unavailable');
          break;
        case 'e': // E = Edit ASIN
          e.preventDefault();
          startEditingAsin(currentBook);
          break;
        case 'escape': // ESC = Exit verify mode or cancel edit
          if (editingBook) {
            cancelEditingAsin();
          } else {
            exitVerifyMode();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [verifyMode, currentBookIndex, verifyQueue, editingBook]);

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

  // ASIN editing functions
  const startEditingAsin = (book: Book) => {
    setEditingBook(book.id);
    setEditedAsin(book.asin);
    setEditedAudibleAsin(book.audible_asin || '');
  };

  const cancelEditingAsin = () => {
    setEditingBook(null);
    setEditedAsin('');
    setEditedAudibleAsin('');
  };

  const saveAsinChanges = async (bookId: string) => {
    if (!editedAsin.trim()) {
      alert('Amazon ASIN cannot be empty');
      return;
    }

    setUpdatingBook(bookId);
    try {
      const response = await fetch('/api/admin/books/update-asins', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          bookId, 
          asin: editedAsin.trim(),
          audibleAsin: editedAudibleAsin.trim() || null
        })
      });

      if (response.ok) {
        await fetchLinkHealth();
        cancelEditingAsin();
        
        // If in verify mode, update the queue
        if (verifyMode === 'active') {
          const updatedQueue = [...verifyQueue];
          updatedQueue[currentBookIndex] = {
            ...updatedQueue[currentBookIndex],
            asin: editedAsin.trim(),
            audible_asin: editedAudibleAsin.trim() || undefined
          };
          setVerifyQueue(updatedQueue);
        }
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

  const testUpdatedLinks = (book: Book) => {
    const amazonUrl = `https://www.amazon.com/dp/${editedAsin.trim()}`;
    window.open(amazonUrl, '_blank');

    if (editedAudibleAsin.trim()) {
      const audibleUrl = `https://www.audible.com/pd/${editedAudibleAsin.trim()}`;
      setTimeout(() => {
        window.open(audibleUrl, '_blank');
      }, 500);
    }
  };

  // Quick Verify functions
  const startQuickVerify = () => {
    // Create prioritized queue
    const queue = [...allBooks].sort((a, b) => {
      // Never checked books first
      const aChecked = a.last_checked ? new Date(a.last_checked).getTime() : 0;
      const bChecked = b.last_checked ? new Date(b.last_checked).getTime() : 0;
      
      if (aChecked === 0 && bChecked > 0) return -1;
      if (bChecked === 0 && aChecked > 0) return 1;
      
      // Then by oldest checked
      return aChecked - bChecked;
    });

    setVerifyQueue(queue);
    setCurrentBookIndex(0);
    setVerifiedCount(0);
    setVerifyMode('active');

    // Auto-open first book links
    if (queue.length > 0) {
      openBookLinks(queue[0]);
    }
  };

  const openBookLinks = (book: Book) => {
    const amazonUrl = `https://www.amazon.com/dp/${book.asin}`;
    window.open(amazonUrl, '_blank');

    if (book.audible_available && book.audible_asin) {
      const audibleUrl = `https://www.audible.com/pd/${book.audible_asin}`;
      setTimeout(() => {
        window.open(audibleUrl, '_blank');
      }, 500);
    }
  };

  const markBookStatus = async (bookId: string, overallStatus: 'active' | 'broken' | 'unavailable') => {
    const book = verifyQueue[currentBookIndex];
    if (!book || book.id !== bookId) return;

    setUpdatingBook(bookId);

    try {
      // Update Amazon status
      await fetch('/api/admin/books/update-link-status', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          bookId, 
          linkType: 'amazon', 
          status: overallStatus 
        })
      });

      // Update Audible status (if applicable)
      if (book.audible_available && book.audible_asin) {
        await fetch('/api/admin/books/update-link-status', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            bookId, 
            linkType: 'audible', 
            status: overallStatus 
          })
        });
      }

      setVerifiedCount(prev => prev + 1);

      // Auto-advance to next book
      const nextIndex = currentBookIndex + 1;
      if (nextIndex < verifyQueue.length) {
        setCurrentBookIndex(nextIndex);
        // Auto-open next book links after short delay
        setTimeout(() => {
          openBookLinks(verifyQueue[nextIndex]);
        }, 800);
      } else {
        // Queue complete
        alert(`✅ Verification complete!\n\nVerified ${verifiedCount + 1} books.`);
        exitVerifyMode();
        await fetchLinkHealth();
      }

    } catch (error) {
      console.error('Failed to update status:', error);
      alert('Failed to update status');
    } finally {
      setUpdatingBook(null);
    }
  };

  const skipCurrentBook = () => {
    const nextIndex = currentBookIndex + 1;
    if (nextIndex < verifyQueue.length) {
      setCurrentBookIndex(nextIndex);
      openBookLinks(verifyQueue[nextIndex]);
    } else {
      exitVerifyMode();
    }
  };

  const exitVerifyMode = async () => {
    setVerifyMode('off');
    setVerifyQueue([]);
    setCurrentBookIndex(0);
    cancelEditingAsin();
    await fetchLinkHealth();
  };

  const filteredBooks = allBooks.filter(book => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'never_checked') return !book.last_checked;
    return book.link_status === activeFilter;
  });

  const neverCheckedCount = allBooks.filter(b => !b.last_checked).length;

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

  // Quick Verify Mode UI
  if (verifyMode === 'active' && verifyQueue.length > 0) {
    const currentBook = verifyQueue[currentBookIndex];
    const progress = ((currentBookIndex + 1) / verifyQueue.length) * 100;
    const remaining = verifyQueue.length - currentBookIndex - 1;
    const isEditing = editingBook === currentBook.id;

    return (
      <div className="min-h-screen bg-gradient-to-br from-coral-50 to-peach-50 p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Quick Verify Mode</h1>
              <p className="text-sm text-gray-600 mt-1">
                {verifiedCount} verified • {remaining} remaining
              </p>
            </div>
            <Button
              onClick={exitVerifyMode}
              variant="outline"
              className="text-red-600 hover:text-red-700"
            >
              Exit (ESC)
            </Button>
          </div>

          {/* Progress Bar */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                Book {currentBookIndex + 1} of {verifyQueue.length}
              </span>
              <span className="text-sm text-gray-600">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-coral-400 to-coral-500 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Current Book Card */}
          <div className="bg-white rounded-2xl shadow-lg border-2 border-coral-200 p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {currentBook.title}
              </h2>
              <p className="text-lg text-gray-600">by {currentBook.author}</p>
              <div className="flex items-center justify-center gap-2 mt-3">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                  {capitalizeFoundation(currentBook.foundation)}
                </span>
              </div>
            </div>

            {/* ASIN Editing Section */}
            {isEditing ? (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
                <h3 className="text-sm font-semibold text-blue-900 mb-4">Edit ASINs</h3>
                
                <div className="space-y-4">
                  {/* Amazon ASIN */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Amazon ASIN *
                    </label>
                    <input
                      type="text"
                      value={editedAsin}
                      onChange={(e) => setEditedAsin(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent"
                      placeholder="B07EXAMPLE"
                    />
                  </div>

                  {/* Audible ASIN */}
                  {currentBook.audible_available && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Audible ASIN (optional)
                      </label>
                      <input
                        type="text"
                        value={editedAudibleAsin}
                        onChange={(e) => setEditedAudibleAsin(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent"
                        placeholder="B07EXAMPLE"
                      />
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-2">
                    <Button
                      onClick={() => testUpdatedLinks(currentBook)}
                      variant="outline"
                      className="flex items-center gap-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Test New Links
                    </Button>
                    <Button
                      onClick={() => saveAsinChanges(currentBook.id)}
                      disabled={updatingBook === currentBook.id}
                      className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white"
                    >
                      <Save className="w-4 h-4" />
                      Save & Continue
                    </Button>
                    <Button
                      onClick={cancelEditingAsin}
                      variant="outline"
                      className="flex items-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Cancel
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <>
                {/* Links opened notification */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-center">
                  <p className="text-sm text-blue-800">
                    ✓ Links opened in new tabs. Check if they work, then mark status below.
                  </p>
                  {currentBook.audible_available && currentBook.audible_asin && (
                    <p className="text-xs text-blue-600 mt-1">
                      (Both Amazon and Audible opened)
                    </p>
                  )}
                  <div className="flex items-center justify-center gap-2 mt-3 text-xs text-gray-600">
                    <span>Amazon: {currentBook.asin}</span>
                    {currentBook.audible_asin && (
                      <span>• Audible: {currentBook.audible_asin}</span>
                    )}
                  </div>
                </div>

                {/* Action Buttons - Large and Clear */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <button
                    onClick={() => markBookStatus(currentBook.id, 'active')}
                    disabled={updatingBook === currentBook.id}
                    className="
                      flex flex-col items-center justify-center
                      p-6 rounded-xl
                      bg-green-500 hover:bg-green-600
                      text-white
                      transition-all
                      disabled:opacity-50
                      transform hover:scale-105
                    "
                  >
                    <CheckCircle className="w-12 h-12 mb-2" />
                    <span className="text-lg font-bold">Active</span>
                    <span className="text-xs opacity-90 mt-1">(Space or A)</span>
                  </button>

                  <button
                    onClick={() => markBookStatus(currentBook.id, 'broken')}
                    disabled={updatingBook === currentBook.id}
                    className="
                      flex flex-col items-center justify-center
                      p-6 rounded-xl
                      bg-red-500 hover:bg-red-600
                      text-white
                      transition-all
                      disabled:opacity-50
                      transform hover:scale-105
                    "
                  >
                    <XCircle className="w-12 h-12 mb-2" />
                    <span className="text-lg font-bold">Broken</span>
                    <span className="text-xs opacity-90 mt-1">(X or B)</span>
                  </button>

                  <button
                    onClick={() => markBookStatus(currentBook.id, 'unavailable')}
                    disabled={updatingBook === currentBook.id}
                    className="
                      flex flex-col items-center justify-center
                      p-6 rounded-xl
                      bg-orange-500 hover:bg-orange-600
                      text-white
                      transition-all
                      disabled:opacity-50
                      transform hover:scale-105
                    "
                  >
                    <AlertCircle className="w-12 h-12 mb-2" />
                    <span className="text-lg font-bold">Unavailable</span>
                    <span className="text-xs opacity-90 mt-1">(U)</span>
                  </button>
                </div>
              </>
            )}

            {/* Secondary Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <button
                onClick={() => openBookLinks(currentBook)}
                className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
              >
                <ExternalLink className="w-4 h-4" />
                Reopen Links
              </button>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => startEditingAsin(currentBook)}
                  className="text-sm text-coral-600 hover:text-coral-700 flex items-center gap-1"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit ASIN (E)
                </button>
                <button
                  onClick={skipCurrentBook}
                  className="text-sm text-gray-600 hover:text-gray-700 flex items-center gap-1"
                >
                  Skip
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Keyboard Shortcuts Help */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              💡 <strong>Shortcuts:</strong> Space = Active • X = Broken • U = Unavailable • E = Edit ASIN • ESC = Exit
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Normal List View
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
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
            Quick Verify ({verifyQueue.length || allBooks.length})
          </Button>
        </div>
      </div>

      {/* Never Checked Alert */}
      {neverCheckedCount > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex items-start gap-3">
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
              <p className="text-sm text-gray-600">Never Checked</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{neverCheckedCount}</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-orange-400" />
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="border-b border-gray-200">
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
        <div className="divide-y divide-gray-200 max-h-[600px] overflow-y-auto">
          {filteredBooks.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              <p>No books found for this filter.</p>
            </div>
          ) : (
            filteredBooks.map((book) => {
              const isEditing = editingBook === book.id;
              
              return (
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
                        {!book.last_checked && (
                          <span className="px-2 py-0.5 text-xs font-medium rounded bg-orange-100 text-orange-700">
                            Never Checked
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-3">by {book.author}</p>
                      
                      {/* ASIN Editing Mode */}
                      {isEditing ? (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-3">
                          <div className="space-y-3">
                            <div>
                              <label className="block text-xs font-medium text-gray-700 mb-1">
                                Amazon ASIN
                              </label>
                              <input
                                type="text"
                                value={editedAsin}
                                onChange={(e) => setEditedAsin(e.target.value)}
                                className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-coral-500 focus:border-transparent"
                              />
                            </div>
                            {book.audible_available && (
                              <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">
                                  Audible ASIN
                                </label>
                                <input
                                  type="text"
                                  value={editedAudibleAsin}
                                  onChange={(e) => setEditedAudibleAsin(e.target.value)}
                                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-coral-500 focus:border-transparent"
                                />
                              </div>
                            )}
                            <div className="flex gap-2">
                              <button
                                onClick={() => testUpdatedLinks(book)}
                                className="px-3 py-1.5 text-xs bg-white border border-gray-300 rounded hover:bg-gray-50 flex items-center gap-1"
                              >
                                <ExternalLink className="w-3 h-3" />
                                Test
                              </button>
                              <button
                                onClick={() => saveAsinChanges(book.id)}
                                disabled={updatingBook === book.id}
                                className="px-3 py-1.5 text-xs bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50 flex items-center gap-1"
                              >
                                <Save className="w-3 h-3" />
                                Save
                              </button>
                              <button
                                onClick={cancelEditingAsin}
                                className="px-3 py-1.5 text-xs bg-white border border-gray-300 rounded hover:bg-gray-50 flex items-center gap-1"
                              >
                                <RotateCcw className="w-3 h-3" />
                                Cancel
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : (
                        /* Normal View with Status Controls */
                        <div className="space-y-2">
                          {/* Amazon */}
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-medium text-gray-700 w-20">Amazon:</span>
                            <code className="text-xs bg-gray-100 px-2 py-1 rounded">{book.asin}</code>
                            <a
                              href={`https://www.amazon.com/dp/${book.asin}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1 px-3 py-1 text-sm text-blue-600 hover:bg-blue-50 rounded transition-colors"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              Test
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
                            <button
                              onClick={() => startEditingAsin(book)}
                              className="p-1 text-coral-600 hover:bg-coral-50 rounded transition-colors"
                              title="Edit ASIN"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                          </div>

                          {/* Audible */}
                          {book.audible_available && book.audible_asin && (
                            <div className="flex items-center gap-3">
                              <span className="text-sm font-medium text-gray-700 w-20">Audible:</span>
                              <code className="text-xs bg-gray-100 px-2 py-1 rounded">{book.audible_asin}</code>
                              <a
                                href={`https://www.audible.com/pd/${book.audible_asin}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 px-3 py-1 text-sm text-blue-600 hover:bg-blue-50 rounded transition-colors"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                Test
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
                      )}

                      <div className="flex flex-wrap gap-2 text-xs text-gray-500 mt-3">
                        <span className="px-2 py-1 bg-gray-100 rounded">
                          {capitalizeFoundation(book.foundation)}
                        </span>
                        <span className="px-2 py-1 bg-gray-100 rounded capitalize">
                          {book.vibe_level}
                        </span>
                        <span className="px-2 py-1 bg-gray-100 rounded">
                          Last checked: {formatDate(book.last_checked)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
