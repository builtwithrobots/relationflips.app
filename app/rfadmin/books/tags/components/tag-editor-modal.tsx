// File: app/rfadmin/books/tags/components/tag-editor-modal.tsx
// Created: 2026-01-11
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Tag Editor Modal
// CHANGES: Initial creation - rename tags and toggle universal scope

'use client';

import { useState } from 'react';
import { X, Save } from 'lucide-react';

interface Tag {
  id: string;
  tag_name: string;
  foundation: string;
  usage_count: number;
  is_custom: boolean;
  is_universal: boolean;
}

interface TagEditorModalProps {
  tag: Tag;
  onClose: () => void;
  onSave: () => void;
}

export function TagEditorModal({ tag, onClose, onSave }: TagEditorModalProps) {
  const [tagName, setTagName] = useState(tag.tag_name);
  const [isUniversal, setIsUniversal] = useState(tag.is_universal);
  const [saving, setSaving] = useState(false);

  const validateTagName = (name: string): string | null => {
    const trimmed = name.trim();
    if (!trimmed) return 'Tag name cannot be empty';
    
    const words = trimmed.split(/\s+/);
    if (words.length > 2) return 'Tags must be 2 words or less';
    
    return null;
  };

  const capitalizeTag = (name: string): string => {
    return name
      .trim()
      .split(/\s+/)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

  const handleSave = async () => {
    const error = validateTagName(tagName);
    if (error) {
      alert(error);
      return;
    }

    const capitalizedName = capitalizeTag(tagName);

    setSaving(true);
    try {
      const response = await fetch('/api/admin/tags/update', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: tag.id,
          tag_name: capitalizedName,
          is_universal: isUniversal
        })
      });

      if (response.ok) {
        onSave();
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to update tag');
      }
    } catch (error) {
      console.error('Update error:', error);
      alert('Failed to update tag');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Edit Tag</h2>
            <p className="text-sm text-gray-600 mt-1">
              {tag.is_custom ? 'Custom tag' : 'Predefined tag'} • {tag.usage_count} books
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Tag Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tag Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={tagName}
              onChange={(e) => setTagName(e.target.value)}
              placeholder="e.g., Beginner Friendly"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent"
              maxLength={50}
            />
            <p className="mt-1 text-xs text-gray-500">
              Maximum 2 words, automatically capitalized
            </p>
          </div>

          {/* Foundation Display */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Foundation
            </label>
            <input
              type="text"
              value={tag.foundation.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              disabled
              className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-600 cursor-not-allowed"
            />
            <p className="mt-1 text-xs text-gray-500">
              Foundation assignment cannot be changed
            </p>
          </div>

          {/* Universal Toggle */}
          <div className="flex items-start gap-3 p-4 bg-teal-50 border border-teal-200 rounded-lg">
            <input
              type="checkbox"
              id="universal"
              checked={isUniversal}
              onChange={(e) => setIsUniversal(e.target.checked)}
              className="mt-1 w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
            />
            <div className="flex-1">
              <label htmlFor="universal" className="block text-sm font-medium text-gray-900 cursor-pointer">
                Universal Tag
              </label>
              <p className="text-xs text-gray-600 mt-1">
                Available across all foundations (not just {tag.foundation.replace('_', ' ')})
              </p>
            </div>
          </div>

          {/* Warning for in-use tags */}
          {tag.usage_count > 0 && (
            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-800">
                ⚠️ This tag is used by {tag.usage_count} book{tag.usage_count !== 1 ? 's' : ''}. 
                Renaming will update all references.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            disabled={saving}
            className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-4 py-2 bg-coral-600 text-white rounded-lg hover:bg-coral-700 transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {saving ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                Save Changes
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
