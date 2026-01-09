// File: app/rfadmin/link-health/components/BookListItem.tsx
// Created: 2026-01-08
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Book List Item with Inline Editing

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ExternalLink, Edit2 } from 'lucide-react';
import { AsinEditor } from './AsinEditor';
import type { Book } from '../types';

interface BookListItemProps {
  book: Book;
  onUpdateStatus: (bookId: string, linkType: 'amazon' | 'audible', status: string) => Promise<void>;
  onUpdateAsins: (bookId: string, asin: string, audibleAsin: string) => Promise<void>;
  isUpdating: boolean;
}

export function BookListItem({ 
  book, 
  onUpdateStatus, 
  onUpdateAsins,
  isUpdating 
}: BookListItemProps) {
  const [isEditing, setIsEditing] = useState(false);

  const capitalizeFoundation = (foundation: string) => {
    return foundation
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Never';
    return new Date(dateString).toLocaleString();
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

  const handleSaveAsins = async (bookId: string, asin: string, audibleAsin: string) => {
    await onUpdateAsins(bookId, asin, audibleAsin);
    setIsEditing(false);
  };

  return (
    <div className="p-6 hover:bg-gray-50">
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
            <AsinEditor
              book={book}
              onSave={handleSaveAsins}
              onCancel={() => setIsEditing(false)}
              mode="inline"
              isUpdating={isUpdating}
            />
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
                  onChange={(e) => onUpdateStatus(book.id, 'amazon', e.target.value)}
                  disabled={isUpdating}
                  className="px-3 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-coral-500 disabled:opacity-50"
                >
                  <option value="active">Active</option>
                  <option value="broken">Broken</option>
                  <option value="unavailable">Unavailable</option>
                </select>
                <button
                  onClick={() => setIsEditing(true)}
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
                    onChange={(e) => onUpdateStatus(book.id, 'audible', e.target.value)}
                    disabled={isUpdating}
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
}
