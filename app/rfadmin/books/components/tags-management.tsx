// File: app/rfadmin/books/components/tags-management.tsx
// Created: 2026-01-11
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Tags Management Tab Component
// CHANGES: Initial creation - wrapper for tag management within books page

'use client';

import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Tags as TagsIcon, BarChart3, GitMerge } from 'lucide-react';
import { TagsTable } from '../tags/components/tags-table';
import { TagStats } from '../tags/components/tag-stats';
import { TagMergeModal } from '../tags/components/tag-merge-modal';

export function TagsManagement() {
  const [activeSubTab, setActiveSubTab] = useState('browse');
  const [stats, setStats] = useState({
    total: 0,
    custom: 0,
    universal: 0,
    unused: 0
  });
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Load stats
  useEffect(() => {
    loadStats();
  }, [refreshTrigger]);

  const loadStats = async () => {
    try {
      const response = await fetch('/api/admin/tags/list');
      if (response.ok) {
        const data = await response.json();
        const tags = data.tags || [];
        
        setStats({
          total: tags.length,
          custom: tags.filter((t: any) => t.is_custom).length,
          universal: tags.filter((t: any) => t.is_universal).length,
          unused: tags.filter((t: any) => t.usage_count === 0).length
        });
      }
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  const handleRefresh = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="px-4 py-3 bg-coral-50 border border-coral-200 rounded-lg">
          <div className="text-xs font-medium text-coral-600 uppercase tracking-wide">
            Total Tags
          </div>
          <div className="text-2xl font-bold text-coral-700">
            {stats.total}
          </div>
        </div>
        
        <div className="px-4 py-3 bg-purple-50 border border-purple-200 rounded-lg">
          <div className="text-xs font-medium text-purple-600 uppercase tracking-wide">
            Custom
          </div>
          <div className="text-2xl font-bold text-purple-700">
            {stats.custom}
          </div>
        </div>

        <div className="px-4 py-3 bg-teal-50 border border-teal-200 rounded-lg">
          <div className="text-xs font-medium text-teal-600 uppercase tracking-wide">
            Universal
          </div>
          <div className="text-2xl font-bold text-teal-700">
            {stats.universal}
          </div>
        </div>

        <div className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg">
          <div className="text-xs font-medium text-gray-600 uppercase tracking-wide">
            Unused
          </div>
          <div className="text-2xl font-bold text-gray-700">
            {stats.unused}
          </div>
        </div>
      </div>

      {/* Sub-tabs */}
      <Tabs value={activeSubTab} onValueChange={setActiveSubTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="browse" className="flex items-center gap-2">
            <TagsIcon className="w-4 h-4" />
            <span>Browse</span>
          </TabsTrigger>
          
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            <span>Analytics</span>
          </TabsTrigger>
          
          <TabsTrigger value="merge" className="flex items-center gap-2">
            <GitMerge className="w-4 h-4" />
            <span>Merge</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="browse" className="mt-6">
          <TagsTable refreshTrigger={refreshTrigger} onRefresh={handleRefresh} />
        </TabsContent>

        <TabsContent value="analytics" className="mt-6">
          <TagStats refreshTrigger={refreshTrigger} />
        </TabsContent>

        <TabsContent value="merge" className="mt-6">
          <TagMergeModal onMergeComplete={handleRefresh} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
