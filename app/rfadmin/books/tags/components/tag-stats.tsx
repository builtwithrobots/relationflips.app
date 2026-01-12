// File: app/rfadmin/books/tags/components/tag-stats.tsx
// Created: 2026-01-11
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Tag Analytics Component
// CHANGES: Initial creation - usage statistics and foundation breakdown

'use client';

import { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, AlertCircle } from 'lucide-react';

interface Tag {
  id: string;
  tag_name: string;
  foundation: string;
  usage_count: number;
  is_custom: boolean;
  is_universal: boolean;
}

interface FoundationStats {
  foundation: string;
  total: number;
  custom: number;
  universal: number;
  unused: number;
  totalUsage: number;
}

interface TagStatsProps {
  refreshTrigger: number;
}

export function TagStats({ refreshTrigger }: TagStatsProps) {
  const [tags, setTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTags();
  }, [refreshTrigger]);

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

  // Calculate foundation stats
  const foundationStats: FoundationStats[] = [
    'trust', 'communication', 'intimacy', 'safety', 'boundaries',
    'respect', 'playfulness', 'vision', 'honesty', 'humor',
    'emotional_intelligence', 'integrity'
  ].map(foundation => {
    const foundationTags = tags.filter(t => t.foundation === foundation);
    return {
      foundation,
      total: foundationTags.length,
      custom: foundationTags.filter(t => t.is_custom).length,
      universal: foundationTags.filter(t => t.is_universal).length,
      unused: foundationTags.filter(t => t.usage_count === 0).length,
      totalUsage: foundationTags.reduce((sum, t) => sum + t.usage_count, 0)
    };
  });

  // Most used tags
  const mostUsedTags = [...tags]
    .filter(t => t.usage_count > 0)
    .sort((a, b) => b.usage_count - a.usage_count)
    .slice(0, 10);

  // Unused custom tags
  const unusedCustomTags = tags.filter(t => t.is_custom && t.usage_count === 0);

  if (loading) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-coral-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading analytics...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-coral-100 rounded-lg">
              <BarChart3 className="w-6 h-6 text-coral-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Tags</p>
              <p className="text-2xl font-bold text-gray-900">{tags.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-teal-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-teal-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Usage</p>
              <p className="text-2xl font-bold text-gray-900">
                {tags.reduce((sum, t) => sum + t.usage_count, 0)}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <AlertCircle className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Unused Custom</p>
              <p className="text-2xl font-bold text-gray-900">{unusedCustomTags.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Most Used Tags */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Most Used Tags</h3>
            <p className="text-sm text-gray-600">Top 10 by book count</p>
          </div>
          <div className="p-4">
            {mostUsedTags.length === 0 ? (
              <p className="text-center text-gray-500 py-8">No tags in use yet</p>
            ) : (
              <div className="space-y-3">
                {mostUsedTags.map((tag, index) => (
                  <div key={tag.id} className="flex items-center gap-3">
                    <div className="w-6 h-6 flex items-center justify-center bg-coral-100 text-coral-700 rounded-full text-xs font-bold">
                      {index + 1}
                    </div>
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
                      <p className="text-xs text-gray-500 capitalize">
                        {tag.foundation.replace('_', ' ')}
                      </p>
                    </div>
                    <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                      {tag.usage_count}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Foundation Breakdown */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Foundation Breakdown</h3>
            <p className="text-sm text-gray-600">Tags per foundation</p>
          </div>
          <div className="p-4 max-h-[400px] overflow-y-auto">
            <div className="space-y-2">
              {foundationStats.map(stat => (
                <div key={stat.foundation} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900 capitalize">
                      {stat.foundation.replace('_', ' ')}
                    </span>
                    <span className="text-sm font-semibold text-gray-700">
                      {stat.total} tags
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-gray-600">
                    <span>Custom: {stat.custom}</span>
                    <span>Universal: {stat.universal}</span>
                    <span>Unused: {stat.unused}</span>
                    <span className="ml-auto text-teal-600 font-medium">
                      {stat.totalUsage} uses
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Unused Custom Tags Warning */}
      {unusedCustomTags.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
            <div>
              <h4 className="font-semibold text-yellow-900">
                {unusedCustomTags.length} Unused Custom Tag{unusedCustomTags.length !== 1 ? 's' : ''}
              </h4>
              <p className="text-sm text-yellow-800 mt-1">
                Consider deleting these tags or using them in book curation:
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {unusedCustomTags.slice(0, 10).map(tag => (
                  <span
                    key={tag.id}
                    className="px-3 py-1 bg-white border border-yellow-300 text-yellow-900 rounded-full text-sm"
                  >
                    {tag.tag_name}
                  </span>
                ))}
                {unusedCustomTags.length > 10 && (
                  <span className="px-3 py-1 text-yellow-700 text-sm">
                    +{unusedCustomTags.length - 10} more
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
