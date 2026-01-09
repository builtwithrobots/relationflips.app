// File: app/rfadmin/link-health/components/QuickVerifyMode.tsx
// Created: 2026-01-08
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Quick Verify Mode Full-Screen Interface

'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  ExternalLink,
  ChevronRight,
  Edit2
} from 'lucide-react';
import { AsinEditor } from './AsinEditor';
import type { Book, LinkStatus } from '../types';

interface QuickVerifyModeProps {
  queue: Book[];
  onExit: () => void;
  onMarkStatus: (bookId: string, status: LinkStatus) => Promise<void>;
  onUpdateAsins: (bookId: string, asin: string, audibleAsin: string) => Promise<void>;
  isUpdating: boolean;
}

export function QuickVerifyMode({
  queue,
  onExit,
  onMarkStatus,
  onUpdateAsins,
  isUpdating
}: QuickVerifyModeProps) {
  const [currentBookIndex, setCurrentBookIndex] = useState(0);
  const [verifiedCount, setVerifiedCount] = useState(0);
  const [editingAsin, setEditingAsin] = useState(false);

  const currentBook = queue[currentBookIndex];
  const progress = ((currentBookIndex + 1) / queue.length) * 100;
  const remaining = queue.length - currentBookIndex - 1;

  // Auto-open links when book changes
  useEffect(() => {
    if (currentBook && !editingAsin) {
      openBookLinks(currentBook);
    }
  }, [currentBookIndex, editingAsin]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Prevent if typing in input
      if ((e.target as HTMLElement).tagName === 'INPUT' || 
          (e.target as HTMLElement).tagName === 'SELECT') return;

      if (!currentBook) return;

      switch(e.key.toLowerCase()) {
        case ' ': // Space = Active
        case 'a': // A = Active
          e.preventDefault();
          handleMarkStatus('active');
          break;
        case 'x': // X = Broken
        case 'b': // B = Broken
          e.preventDefault();
          handleMarkStatus('broken');
          break;
        case 'u': // U = Unavailable
          e.preventDefault();
          handleMarkStatus('unavailable');
          break;
        case 'e': // E = Edit ASIN
          e.preventDefault();
          if (!editingAsin) {
            setEditingAsin(true);
          }
          break;
        case 'escape': // ESC = Exit or cancel edit
          if (editingAsin) {
            setEditingAsin(false);
          } else {
            onExit();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentBook, editingAsin]);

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

  const handleMarkStatus = async (status: LinkStatus) => {
    if (isUpdating || !currentBook) return;

    await onMarkStatus(currentBook.id, status);
    setVerifiedCount(prev => prev + 1);
    advanceToNext();
  };

  const handleSaveAsins = async (bookId: string, asin: string, audibleAsin: string) => {
    await onUpdateAsins(bookId, asin, audibleAsin);
    setEditingAsin(false);
  };

  const advanceToNext = () => {
    const nextIndex = currentBookIndex + 1;
    if (nextIndex < queue.length) {
      setCurrentBookIndex(nextIndex);
    } else {
      // Queue complete
      alert(`✅ Verification complete!\n\nVerified ${verifiedCount + 1} books.`);
      onExit();
    }
  };

  const skipCurrentBook = () => {
    advanceToNext();
  };

  const capitalizeFoundation = (foundation: string) => {
    return foundation
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  if (!currentBook) {
    return null;
  }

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
            onClick={onExit}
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
              Book {currentBookIndex + 1} of {queue.length}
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

          {/* ASIN Editing or Status Marking */}
          {editingAsin ? (
            <AsinEditor
              book={currentBook}
              onSave={handleSaveAsins}
              onCancel={() => setEditingAsin(false)}
              mode="modal"
              isUpdating={isUpdating}
            />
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
                  onClick={() => handleMarkStatus('active')}
                  disabled={isUpdating}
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
                  onClick={() => handleMarkStatus('broken')}
                  disabled={isUpdating}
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
                  onClick={() => handleMarkStatus('unavailable')}
                  disabled={isUpdating}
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
              {!editingAsin && (
                <button
                  onClick={() => setEditingAsin(true)}
                  className="text-sm text-coral-600 hover:text-coral-700 flex items-center gap-1"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit ASIN (E)
                </button>
              )}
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
