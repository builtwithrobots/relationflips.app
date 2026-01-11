// File: app/rfadmin/books/tags/components/tag-merge-modal.tsx
// Created: 2026-01-11
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Tag Merge Component
// CHANGES: Initial creation - merge duplicate or similar tags

'use client';

import { useState, useEffect } from 'react';
import { GitMerge, AlertTriangle } from 'lucide-react';

interface Tag {
  id: string;
  tag_name: string;
  foundation: string;
  usage_count: number;
  is_custom: boolean;
  is_universal: boolean;
}

interface TagMergeModalProps {
  onMergeComplete: () => void;
}

export function TagMergeModal({ onMergeComplete }: TagMergeModalProps) {
  const [tags, setTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState(true);
  const [merging, setMerging] = useState(false);
  
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [targetTagId, setTargetTagId] = useState<string>('');
  const [foundationFilter, setFoundationFilter] = useState('all');

  useEffect(() => {
    loadTags();
  }, []);

  const loadTags = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/admin/tags/list');
      if (response.ok) {
        const data = await response.json();
        setTags(data.tags || []);
      }
    } catch (error) {
      console.error('Failed to load tags:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredTags = foundationFilter === 'all'
    ? tags
    : tags.filter(t => t.foundation === foundationFilter);

  const handleToggleTag = (tagId: string) => {
    setSelectedTags(prev =>
      prev.includes(tagId)
        ? prev.filter(id => id !== tagId)
        : [...prev, tagId]
    );
  };

  const handleMerge = async () => {
    if (selectedTags.length < 2) {
      alert('Select at least 2 tags to merge');
      return;
    }

    if (!targetTagId) {
      alert('Select a target tag to merge into');
      return;
    }

    if (!selectedTags.includes(targetTagId)) {
      alert('Target tag must be one of the selected tags');
      return;
    }

    const selectedTagsData = tags.filter(t => selectedTags.includes(t.id));
    const targetTag = tags.find(t => t.id === targetTagId);
    const tagsToMerge = selectedTagsData.filter(t => t.id !== targetTagId);

    const totalBooks = selectedTagsData.reduce((sum, t) => sum + t.usage_count, 0);
    const confirmMessage = `Merge ${tagsToMerge.length} tag(s) into "${targetTag?.tag_name}"?\n\n` +
      `Tags to merge: ${tagsToMerge.map(t => t.tag_name).join(', ')}\n` +
      `Total books affected: ${totalBooks}\n\n` +
      `This action cannot be undone.`;

    if (!confirm(confirmMessage)) {
      return;
    }

    setMerging(true);
    try {
      const response = await fetch('/api/admin/tags/merge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          target_tag_id: targetTagId,
          source_tag_ids: selectedTags.filter(id => id !== targetTagId)
        })
      });

      if (response.ok) {
        alert('Tags merged successfully!');
        setSelectedTags([]);
        setTargetTagId('');
        await loadTags();
        onMergeComplete();
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to merge tags');
      }
    } catch (error) {
      console.error('Merge error:', error);
      alert('Failed to merge tags');
    } finally {
      setMerging(false);
    }
  };

  const selectedTagsData = tags.filter(t => selectedTags.includes(t.id));
  const totalBooksAffected = selectedTagsData.reduce((sum, t) => sum + t.usage_count, 0);

  const foundations = [
    'trust', 'communication', 'intimacy', 'safety', 'boundaries',
    'respect', 'playfulness', 'vision', 'honesty', 'humor',
    'emotional_intelligence', 'integrity'
  ];

  if (loading) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-coral-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading tags...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Instructions */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-semibold text-blue-900 mb-2">How to Merge Tags</h3>
        <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
          <li>Select 2 or more tags to merge (use checkboxes)</li>
          <li>Choose which tag to keep (target tag)</li>
          <li>All books using other tags will be reassigned to target tag</li>
          <li>Source tags will be deleted, target tag usage count updated</li>
        </ol>
      </div>

      {/* Selection Summary */}
      {selectedTags.length > 0 && (
        <div className="bg-white rounded-lg border-2 border-coral-200 p-4">
          <div className="flex items-start gap-3">
            <GitMerge className="w-5 h-5 text-coral-600 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900">
                {selectedTags.length} Tag{selectedTags.length !== 1 ? 's' : ''} Selected
              </h4>
              <p className="text-sm text-gray-600 mt-1">
                {totalBooksAffected} book{totalBooksAffected !== 1 ? 's' : ''} will be affected
              </p>
              <div className="mt-3 space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Target Tag (keep this one):
                </label>
                <select
                  value={targetTagId}
                  onChange={(e) => setTargetTagId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500"
                >
                  <option value="">Select target tag...</option>
                  {selectedTagsData.map(tag => (
                    <option key={tag.id} value={tag.id}>
                      {tag.tag_name} ({tag.usage_count} books)
                    </option>
                  ))}
                </select>
              </div>
              <button
                onClick={handleMerge}
                disabled={merging || selectedTags.length < 2 || !targetTagId}
                className="mt-4 w-full px-4 py-2 bg-coral-600 text-white rounded-lg hover:bg-coral-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {merging ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Merging...
                  </>
                ) : (
                  <>
                    <GitMerge className="w-4 h-4" />
                    Merge Tags
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tag List */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-lg font-semibold text-gray-900">Available Tags</h3>
            <select
              value={foundationFilter}
              onChange={(e) => setFoundationFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500"
            >
              <option value="all">All Foundations</option>
              {foundations.map(f => (
                <option key={f} value={f}>
                  {f.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="p-4 max-h-[500px] overflow-y-auto">
          {filteredTags.length === 0 ? (
            <p className="text-center text-gray-500 py-8">No tags found</p>
          ) : (
            <div className="space-y-2">
              {filteredTags.map(tag => (
                <label
                  key={tag.id}
                  className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                    selectedTags.includes(tag.id)
                      ? 'bg-coral-50 border-coral-300'
                      : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selectedTags.includes(tag.id)}
                    onChange={() => handleToggleTag(tag.id)}
                    className="w-4 h-4 text-coral-600 border-gray-300 rounded focus:ring-coral-500"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">{tag.tag_name}</span>
                      {tag.is_custom && (
                        <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded-full">
                          Custom
                        </span>
                      )}
                      {tag.is_universal && (
                        <span className="px-2 py-0.5 bg-teal-100 text-teal-700 text-xs rounded-full">
                          Universal
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-600 capitalize">
                      {tag.foundation.replace('_', ' ')} • {tag.usage_count} book{tag.usage_count !== 1 ? 's' : ''}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Warning */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
          <div>
            <h4 className="font-semibold text-yellow-900">Important</h4>
            <p className="text-sm text-yellow-800 mt-1">
              Tag merging is permanent and cannot be undone. All books using source tags 
              will be reassigned to the target tag, and source tags will be deleted.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
