// File: app/rfadmin/books/page.tsx
// Created: 2024-12-29
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Book Management Hub
// CHANGES: Added Tags tab for tag management

'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, Sparkles, Settings, Tags } from 'lucide-react';
import { BrowseTab } from './components/browse-tab';
import { BuildAITab } from './components/build-ai-tab';
import { SettingsTab } from './components/settings-tab';
import { TagsManagement } from './components/tags-management';

export default function BooksManagementPage() {
  const [activeTab, setActiveTab] = useState('browse');
  const [bookCount, setBookCount] = useState(0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Left: Title Section */}
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Book Library Management
              </h1>
              <p className="mt-1 text-sm text-gray-600">
                Curate foundation books with AI research assistant
              </p>
            </div>
            {/* Right: Stats */}
            <div className="flex items-center gap-4">
              <div className="px-4 py-2 bg-coral-50 border border-coral-200 rounded-lg">
                <div className="text-xs font-medium text-coral-600 uppercase tracking-wide">
                  Total Books
                </div>
                <div className="text-2xl font-bold text-coral-700">
                  {bookCount}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 mb-8">
            <TabsTrigger value="browse" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span>Browse</span>
            </TabsTrigger>
            
            <TabsTrigger value="build" className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>Build AI</span>
            </TabsTrigger>

            <TabsTrigger value="tags" className="flex items-center gap-2">
              <Tags className="w-4 h-4" />
              <span>Tags</span>
            </TabsTrigger>
            
            <TabsTrigger value="settings" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="browse" className="mt-0">
            <BrowseTab onBookCountChange={setBookCount} />
          </TabsContent>

          <TabsContent value="build" className="mt-0">
            <BuildAITab />
          </TabsContent>

          <TabsContent value="tags" className="mt-0">
            <TagsManagement />
          </TabsContent>

          <TabsContent value="settings" className="mt-0">
            <SettingsTab />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
