// File: app/rfadmin/link-health/components/AsinEditor.tsx
// Created: 2026-01-08
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Inline ASIN Editor Component

'use client';

import React, { useState, useEffect } from 'react';
import { ExternalLink, Save, RotateCcw } from 'lucide-react';
import type { Book } from '../types';

interface AsinEditorProps {
  book: Book;
  onSave: (bookId: string, asin: string, audibleAsin: string) => Promise<void>;
  onCancel: () => void;
  mode?: 'inline' | 'modal';
  isUpdating?: boolean;
}

export function AsinEditor({ 
  book, 
  onSave, 
  onCancel, 
  mode = 'inline',
  isUpdating = false 
}: AsinEditorProps) {
  const [editedAsin, setEditedAsin] = useState(book.asin);
  const [editedAudibleAsin, setEditedAudibleAsin] = useState(book.audible_asin || '');

  useEffect(() => {
    setEditedAsin(book.asin);
    setEditedAudibleAsin(book.audible_asin || '');
  }, [book.asin, book.audible_asin]);

  const handleSave = async () => {
    if (!editedAsin.trim()) {
      alert('Amazon ASIN cannot be empty');
      return;
    }
    await onSave(book.id, editedAsin.trim(), editedAudibleAsin.trim());
  };

  const handleTestLinks = () => {
    const amazonUrl = `https://www.amazon.com/dp/${editedAsin.trim()}`;
    window.open(amazonUrl, '_blank');

    if (editedAudibleAsin.trim()) {
      const audibleUrl = `https://www.audible.com/pd/${editedAudibleAsin.trim()}`;
      setTimeout(() => {
        window.open(audibleUrl, '_blank');
      }, 500);
    }
  };

  // Modal mode for Quick Verify
  if (mode === 'modal') {
    return (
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
              disabled={isUpdating}
            />
          </div>

          {/* Audible ASIN */}
          {book.audible_available && (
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
                disabled={isUpdating}
              />
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <button
              onClick={handleTestLinks}
              disabled={isUpdating}
              className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
            >
              <ExternalLink className="w-4 h-4" />
              Test New Links
            </button>
            <button
              onClick={handleSave}
              disabled={isUpdating}
              className="flex items-center gap-2 px-4 py-2 text-sm bg-green-500 hover:bg-green-600 text-white rounded-lg disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {isUpdating ? 'Saving...' : 'Save & Continue'}
            </button>
            <button
              onClick={onCancel}
              disabled={isUpdating}
              className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
            >
              <RotateCcw className="w-4 h-4" />
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Inline mode for list view
  return (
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
            disabled={isUpdating}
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
              disabled={isUpdating}
            />
          </div>
        )}
        <div className="flex gap-2">
          <button
            onClick={handleTestLinks}
            disabled={isUpdating}
            className="px-3 py-1.5 text-xs bg-white border border-gray-300 rounded hover:bg-gray-50 flex items-center gap-1 disabled:opacity-50"
          >
            <ExternalLink className="w-3 h-3" />
            Test
          </button>
          <button
            onClick={handleSave}
            disabled={isUpdating}
            className="px-3 py-1.5 text-xs bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50 flex items-center gap-1"
          >
            <Save className="w-3 h-3" />
            {isUpdating ? 'Saving...' : 'Save'}
          </button>
          <button
            onClick={onCancel}
            disabled={isUpdating}
            className="px-3 py-1.5 text-xs bg-white border border-gray-300 rounded hover:bg-gray-50 flex items-center gap-1 disabled:opacity-50"
          >
            <RotateCcw className="w-3 h-3" />
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
