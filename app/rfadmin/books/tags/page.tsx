// File: app/rfadmin/books/tags/page.tsx
// Created: 2026-01-11
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Tag Management Hub
// CHANGES: Initial creation - centralized micro-journey tag administration

'use client';

import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Tags, BarChart3, GitMerge } from 'lucide-react';
import { TagsTable } from './components/tags-table';
import { TagStats } from './components/tag-stats';
import { TagMergeModal } from './components/tag-merge-modal';

export default function TagManagementPage() {
  const [activeTab, setActiveTab] = useState('browse');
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
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Left: Title */}
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Tag Management
              </h1>
              <p className="mt-1 text-sm text-gray-600">
                Manage micro-journey tags across all foundations
              </p>
            </div>

            {/* Right: Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="px-4 py-2 bg-coral-50 border border-coral-200 rounded-lg">
                <div className="text-xs font-medium text-coral-600 uppercase tracking-wide">
                  Total
                </div>
                <div className="text-2xl font-bold text-coral-700">
                  {stats.total}
                </div>
              </div>
              
              <div className="px-4 py-2 bg-purple-50 border border-purple-200 rounded-lg">
                <div className="text-xs font-medium text-purple-600 uppercase tracking-wide">
                  Custom
                </div>
                <div className="text-2xl font-bold text-purple-700">
                  {stats.custom}
                </div>
              </div>

              <div className="px-4 py-2 bg-teal-50 border border-teal-200 rounded-lg">
                <div className="text-xs font-medium text-teal-600 uppercase tracking-wide">
                  Universal
                </div>
                <div className="text-2xl font-bold text-teal-700">
                  {stats.universal}
                </div>
              </div>

              <div className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg">
                <div className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                  Unused
                </div>
                <div className="text-2xl font-bold text-gray-700">
                  {stats.unused}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="browse" className="flex items-center gap-2">
              <Tags className="w-4 h-4" />
              <span>Browse Tags</span>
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

          <TabsContent value="browse" className="mt-0">
            <TagsTable refreshTrigger={refreshTrigger} onRefresh={handleRefresh} />
          </TabsContent>

          <TabsContent value="analytics" className="mt-0">
            <TagStats refreshTrigger={refreshTrigger} />
          </TabsContent>

          <TabsContent value="merge" className="mt-0">
            <TagMergeModal onMergeComplete={handleRefresh} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
