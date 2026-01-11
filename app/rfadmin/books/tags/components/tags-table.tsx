// File: app/rfadmin/books/tags/components/tags-table.tsx
// Created: 2026-01-11
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Tags Table Component
// CHANGES: Initial creation - filterable, sortable tag browser with inline editing

'use client';

import { useState, useEffect } from 'react';
import { Search, Trash2, Edit2, Check, X } from 'lucide-react';
import { TagEditorModal } from './tag-editor-modal';

interface Tag {
  id: string;
  tag_name: string;
  foundation: string;
  usage_count: number;
  is_custom: boolean;
  is_universal: boolean;
  created_at: string;
  created_by: string | null;
}

interface TagsTableProps {
  refreshTrigger: number;
  onRefresh: () => void;
}

export function TagsTable({ refreshTrigger, onRefresh }: TagsTableProps) {
  const [tags, setTags] = useState<Tag[]>([]);
  const [filteredTags, setFilteredTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [foundationFilter, setFoundationFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all'); // all, custom, predefined
  const [usageFilter, setUsageFilter] = useState('all'); // all, used, unused
  
  // Sorting
  const [sortField, setSortField] = useState<'tag_name' | 'foundation' | 'usage_count'>('tag_name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  
  // Editor
  const [editingTag, setEditingTag] = useState<Tag | null>(null);

  // Load tags
  useEffect(() => {
    loadTags();
  }, [refreshTrigger]);

  // Apply filters
  useEffect(() => {
    applyFilters();
  }, [tags, searchQuery, foundationFilter, typeFilter, usageFilter, sortField, sortDirection]);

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

  const applyFilters = () => {
    let filtered = [...tags];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(tag =>
        tag.tag_name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Foundation filter
    if (foundationFilter !== 'all') {
      filtered = filtered.filter(tag => tag.foundation === foundationFilter);
    }

    // Type filter
    if (typeFilter === 'custom') {
      filtered = filtered.filter(tag => tag.is_custom);
    } else if (typeFilter === 'predefined') {
      filtered = filtered.filter(tag => !tag.is_custom);
    }

    // Usage filter
    if (usageFilter === 'used') {
      filtered = filtered.filter(tag => tag.usage_count > 0);
    } else if (usageFilter === 'unused') {
      filtered = filtered.filter(tag => tag.usage_count === 0);
    }

    // Sort
    filtered.sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];
      
      if (typeof aVal === 'string') aVal = aVal.toLowerCase();
      if (typeof bVal === 'string') bVal = bVal.toLowerCase();
      
      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    setFilteredTags(filtered);
  };

  const handleSort = (field: 'tag_name' | 'foundation' | 'usage_count') => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleDelete = async (tag: Tag) => {
    if (tag.usage_count > 0) {
      alert('Cannot delete tag that is in use. Remove from all books first.');
      return;
    }

    if (!tag.is_custom) {
      alert('Cannot delete predefined tags.');
      return;
    }

    if (!confirm(`Delete tag "${tag.tag_name}"?`)) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/tags/delete?id=${tag.id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        onRefresh();
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to delete tag');
      }
    } catch (error) {
      console.error('Delete error:', error);
      alert('Failed to delete tag');
    }
  };

  const getUsageBadgeColor = (count: number) => {
    if (count === 0) return 'bg-red-100 text-red-700';
    if (count <= 5) return 'bg-yellow-100 text-yellow-700';
    return 'bg-green-100 text-green-700';
  };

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
    <>
      <div className="bg-white rounded-lg border border-gray-200">
        {/* Filters */}
        <div className="p-4 border-b border-gray-200 space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent"
            />
          </div>

          {/* Filter Row */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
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

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500"
            >
              <option value="all">All Types</option>
              <option value="custom">Custom Only</option>
              <option value="predefined">Predefined Only</option>
            </select>

            <select
              value={usageFilter}
              onChange={(e) => setUsageFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500"
            >
              <option value="all">All Usage</option>
              <option value="used">Used Only</option>
              <option value="unused">Unused Only</option>
            </select>

            <div className="text-sm text-gray-600 flex items-center justify-center sm:justify-start">
              {filteredTags.length} of {tags.length} tags
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th 
                  className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('tag_name')}
                >
                  Tag Name {sortField === 'tag_name' && (sortDirection === 'asc' ? '↑' : '↓')}
                </th>
                <th 
                  className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('foundation')}
                >
                  Foundation {sortField === 'foundation' && (sortDirection === 'asc' ? '↑' : '↓')}
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Scope
                </th>
                <th 
                  className="px-4 py-3 text-center text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('usage_count')}
                >
                  Usage {sortField === 'usage_count' && (sortDirection === 'asc' ? '↑' : '↓')}
                </th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredTags.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-gray-500">
                    No tags found matching filters
                  </td>
                </tr>
              ) : (
                filteredTags.map(tag => (
                  <tr 
                    key={tag.id}
                    className={tag.is_custom ? 'bg-purple-50/30' : ''}
                  >
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">
                      {tag.tag_name}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600 capitalize">
                      {tag.foundation.replace('_', ' ')}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        tag.is_custom 
                          ? 'bg-purple-100 text-purple-700' 
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {tag.is_custom ? 'Custom' : 'Predefined'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        tag.is_universal 
                          ? 'bg-teal-100 text-teal-700' 
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {tag.is_universal ? 'Universal' : 'Foundation'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getUsageBadgeColor(tag.usage_count)}`}>
                        {tag.usage_count}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => setEditingTag(tag)}
                          className="p-1 text-coral-600 hover:bg-coral-50 rounded transition-colors"
                          title="Edit tag"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        
                        {tag.is_custom && tag.usage_count === 0 && (
                          <button
                            onClick={() => handleDelete(tag)}
                            className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                            title="Delete unused custom tag"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Editor Modal */}
      {editingTag && (
        <TagEditorModal
          tag={editingTag}
          onClose={() => setEditingTag(null)}
          onSave={() => {
            setEditingTag(null);
            onRefresh();
          }}
        />
      )}
    </>
  );
}
