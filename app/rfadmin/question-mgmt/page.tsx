// File: app/rfadmin/question-mgmt/page.tsx
// Created: 2024-12-23
// Version: 1.0.1
// Last Version: 1.0.0
// RelationFlips™ - Question Management Hub
// CHANGES: Fixed DuplicatesTab - added missing onDuplicateCountChange prop

'use client';

import { useState, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Upload, Search, Download, AlertTriangle, Sparkles } from 'lucide-react';
import { BrowseTab } from './components/browse-tab';
import { DuplicatesTab } from './components/duplicates-tab';
import { ExportTab } from './components/export-tab';
import { BuildTab } from './components/build-tab';

const MOTIVATIONAL_MESSAGES = [
  "Hey {username}, you're building something incredible today.",
  "{username}, every question you craft brings couples closer.",
  "Hey {username}, you're the architect of meaningful conversations.",
  "{username}, your dedication to relationships shows in every detail.",
  "Hey {username}, remember: quality content changes lives.",
  "{username}, you're not just managing questions—you're shaping connections.",
  "Hey {username}, the work you do here matters more than you know.",
  "{username}, building relationship intelligence one question at a time.",
  "Hey {username}, today's edits are tomorrow's breakthrough moments.",
  "{username}, you're creating the Tesla of relationship tools—stay focused.",
];

function MotivationalCarousel({ username }: { username: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  const currentMessage = MOTIVATIONAL_MESSAGES[currentIndex].replace('{username}', username);

  // Typewriter effect
  useEffect(() => {
    setDisplayedText('');
    setIsTyping(true);
    let charIndex = 0;

    const typeInterval = setInterval(() => {
      if (charIndex < currentMessage.length) {
        setDisplayedText(currentMessage.slice(0, charIndex + 1));
        charIndex++;
      } else {
        setIsTyping(false);
        clearInterval(typeInterval);
      }
    }, 100);

    return () => clearInterval(typeInterval);
  }, [currentMessage]);

  // Rotate to next message
  useEffect(() => {
    const rotateInterval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % MOTIVATIONAL_MESSAGES.length);
    }, 15000);

    return () => clearInterval(rotateInterval);
  }, []);

  // Bold the username in displayed text
  const renderMessageWithBoldUsername = (text: string) => {
    const parts = text.split(username);
    return parts.map((part, index) => (
      <span key={index}>
        {part}
        {index < parts.length - 1 && <strong className="font-bold">{username}</strong>}
      </span>
    ));
  };

  return (
    <div className="relative px-6 py-3 bg-gradient-to-r from-coral-50 via-peach-50 to-coral-50 rounded-xl min-w-[400px] shadow-sm border border-coral-100">
      <div className="absolute inset-0 bg-gradient-to-r from-coral-100/0 via-coral-100/20 to-coral-100/0 rounded-xl animate-pulse opacity-50"></div>
      
      <p className="relative text-base font-medium text-gray-800 text-center min-h-[24px]">
        {renderMessageWithBoldUsername(displayedText)}
        {isTyping && (
          <span className="inline-block w-0.5 h-5 bg-coral-500 ml-0.5 animate-pulse"></span>
        )}
      </p>
      
      <div className="flex justify-center gap-1 mt-2">
        {MOTIVATIONAL_MESSAGES.map((_, idx) => (
          <div
            key={idx}
            className={`h-1 rounded-full transition-all duration-500 ${
              idx === currentIndex 
                ? 'w-6 bg-coral-500' 
                : 'w-1 bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function QuestionManagementPage() {
  const { user } = useUser();
  const [activeTab, setActiveTab] = useState('browse');
  const [duplicateCount, setDuplicateCount] = useState(0);

  const username = user?.firstName || user?.username || 'Admin';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Left: Title Section */}
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Question Management
              </h1>
              <p className="mt-1 text-sm text-gray-600">
                Browse, build with AI, and manage conversation questions
              </p>
            </div>

            {/* Right: Motivational Carousel (hidden on mobile) */}
            <div className="hidden lg:block">
              <MotivationalCarousel username={username} />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-5 mb-8">
            <TabsTrigger value="browse" className="flex items-center gap-2">
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline">Browse</span>
            </TabsTrigger>
            
            <TabsTrigger value="build" className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span className="hidden sm:inline">Build</span>
            </TabsTrigger>
            
            <TabsTrigger value="duplicates" className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              <span className="hidden sm:inline">Duplicates</span>
              {duplicateCount > 0 && (
                <span className="ml-1 px-2 py-0.5 text-xs bg-red-100 text-red-700 rounded-full">
                  {duplicateCount}
                </span>
              )}
            </TabsTrigger>
            
            <TabsTrigger value="upload" className="flex items-center gap-2">
              <Upload className="w-4 h-4" />
              <span className="hidden sm:inline">Upload</span>
            </TabsTrigger>
            
            <TabsTrigger value="export" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="browse" className="mt-0">
            <BrowseTab />
          </TabsContent>

          <TabsContent value="build" className="mt-0">
            <BuildTab />
          </TabsContent>

          <TabsContent value="duplicates" className="mt-0">
            <DuplicatesTab onDuplicateCountChange={setDuplicateCount} />
          </TabsContent>

          <TabsContent value="upload" className="mt-0">
            <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
              <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                CSV Upload - Coming Soon
              </h3>
              <p className="text-gray-600">
                Bulk question upload feature will be available in Phase 2B
              </p>
            </div>
          </TabsContent>

          <TabsContent value="export" className="mt-0">
            <ExportTab />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
