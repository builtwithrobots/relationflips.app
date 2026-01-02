// File: app/rfadmin/books/components/build-ai-tab.tsx
// Created: 2025-12-29
// Version: 2.1.1
// Last Version: 2.1.0
// RelationFlips™ - AI Book Research Assistant (SESSION MANAGEMENT)
// CHANGES v2.1.1: Added delete button for sessions in dropdown

'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, Loader2, ChevronDown, ChevronRight, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { BookEditorModal } from './book-editor-modal';
import { ChatInterface } from './book-research/chat-interface';
import { PromptStartersManager } from './shared/prompt-starters-manager';
import { TemplateEditor } from './prompt-templates/template-editor';
import { useUser } from '@clerk/nextjs';
import { Message, BookResearchResult } from '../types';

type ActiveTab = 'research' | 'prompts';

interface Session {
  id: string;
  session_name: string;
  messages: Message[];
  metadata: {
    foundations_researched: string[];
    vibes_targeted: string[];
    books_found: any[];
    books_added_asins: string[];
    message_count: number;
    total_tokens_used: number;
  };
  last_message_at: string;
  created_at: string;
}

export function BuildAITab() {
  const { user } = useUser();
  const userName = user?.firstName || user?.username || 'there';

  // Tab state
  const [activeTab, setActiveTab] = useState<ActiveTab>('research');

  // Session state
  const [currentSession, setCurrentSession] = useState<Session | null>(null);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [isLoadingSessions, setIsLoadingSessions] = useState(true);
  const [deletingSessionId, setDeletingSessionId] = useState<string | null>(null);

  // Book Research state
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `**Hey, ${userName}! I'm your AI Book Research Assistant.**

I'll help you find the perfect books for your 12 Foundations × 3 Vibes learning library. Just tell me what you're looking for and I'll search Amazon and Audible for you.

**Try the quick prompts below or type your own request!**`
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [editingBook, setEditingBook] = useState<BookResearchResult | null>(null);
  const [expandedThinking, setExpandedThinking] = useState<number[]>([]);
  const [infoExpanded, setInfoExpanded] = useState(false);
  const [capabilitiesExpanded, setCapabilitiesExpanded] = useState(false);

  // Prompt Builder state
  const [selectedFoundation, setSelectedFoundation] = useState('trust');
  const [selectedVibe, setSelectedVibe] = useState<'chill' | 'bold' | 'wild'>('chill');
  const [isPromptBuilderActive, setIsPromptBuilderActive] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load sessions on mount
  useEffect(() => {
    loadSessions();
  }, []);

  // Auto-save messages when they change (after session is loaded)
  useEffect(() => {
    if (currentSession && messages.length > 1) {
      saveSessionMessages();
    }
  }, [messages]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [inputValue]);

  const loadSessions = async () => {
    setIsLoadingSessions(true);
    try {
      const response = await fetch('/api/admin/book-research/sessions/list?limit=10');
      const data = await response.json();
      
      if (data.sessions && data.sessions.length > 0) {
        setSessions(data.sessions);
        // Load most recent active session
        const activeSession = data.sessions[0];
        setCurrentSession(activeSession);
        setMessages(activeSession.messages || []);
      } else {
        // Create first session
        await createNewSession();
      }
    } catch (error) {
      console.error('Failed to load sessions:', error);
      await createNewSession();
    } finally {
      setIsLoadingSessions(false);
    }
  };

  const createNewSession = async () => {
    try {
      const response = await fetch('/api/admin/book-research/sessions/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionName: `Research ${new Date().toLocaleDateString()}`,
          initialMessage: {
            role: 'assistant',
            content: `**Hey, ${userName}! I'm your AI Book Research Assistant.**

I'll help you find the perfect books for your 12 Foundations × 3 Vibes learning library. Just tell me what you're looking for and I'll search Amazon and Audible for you.

**Try the quick prompts below or type your own request!**`
          }
        })
      });

      const data = await response.json();
      setCurrentSession(data.session);
      setMessages(data.session.messages);
      setSessions(prev => [data.session, ...prev]);
    } catch (error) {
      console.error('Failed to create session:', error);
    }
  };

  const saveSessionMessages = async () => {
    if (!currentSession) return;

    try {
      // Extract metadata from messages
      const foundations = new Set<string>();
      const vibes = new Set<string>();
      const asins = new Set<string>();

      messages.forEach(msg => {
        if (msg.bookData) {
          if (msg.bookData.suggestedFoundation) {
            foundations.add(msg.bookData.suggestedFoundation);
          }
          if (msg.bookData.suggestedVibe) {
            vibes.add(msg.bookData.suggestedVibe);
          }
          if (msg.bookData.asin) {
            asins.add(msg.bookData.asin);
          }
        }
      });

      await fetch('/api/admin/book-research/sessions/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: currentSession.id,
          messages: messages,
          metadata: {
            foundations_researched: Array.from(foundations),
            vibes_targeted: Array.from(vibes),
            books_added_asins: Array.from(asins),
            message_count: messages.length,
            total_tokens_used: currentSession.metadata?.total_tokens_used || 0
          }
        })
      });
    } catch (error) {
      console.error('Failed to save session:', error);
    }
  };

  const switchSession = async (sessionId: string) => {
    const session = sessions.find(s => s.id === sessionId);
    if (session) {
      setCurrentSession(session);
      setMessages(session.messages || []);
    }
  };

  const handleDeleteSession = async (sessionId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (!confirm('Delete this conversation? This cannot be undone.')) return;
    
    setDeletingSessionId(sessionId);
    
    try {
      const response = await fetch(`/api/admin/book-research/sessions/delete?id=${sessionId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        // Remove from list
        setSessions(prev => prev.filter(s => s.id !== sessionId));
        
        // If deleting current session, switch to another or create new
        if (currentSession?.id === sessionId) {
          const remainingSessions = sessions.filter(s => s.id !== sessionId);
          if (remainingSessions.length > 0) {
            await switchSession(remainingSessions[0].id);
          } else {
            await createNewSession();
          }
        }
      }
    } catch (error) {
      console.error('Failed to delete session:', error);
      alert('Failed to delete session');
    } finally {
      setDeletingSessionId(null);
    }
  };

  const handleNewConversation = async () => {
    // Mark current session as inactive
    if (currentSession) {
      await fetch('/api/admin/book-research/sessions/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: currentSession.id,
          isActive: false
        })
      });
    }

    await createNewSession();
  };

  const checkIfBookExists = async (asin: string) => {
    try {
      const response = await fetch('/api/admin/books/list');
      const data = await response.json();
      const existingBook = data.books?.find((book: any) => book.asin === asin);
      return existingBook || null;
    } catch (error) {
      console.error('Error checking for existing book:', error);
      return null;
    }
  };

  const toggleThinking = (index: number) => {
    setExpandedThinking(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const handleQuickPrompt = (prompt: string) => {
    setInputValue(prompt);
    textareaRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as any);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue.trim();
    setInputValue('');
    
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/admin/book-research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userMessage,
          conversationHistory: messages
            .filter(m => m.role !== 'assistant' || !m.content.includes('Hey,'))
            .map(m => ({ role: m.role, content: m.content })),
          sessionId: currentSession?.id
        })
      });

      if (!response.ok) throw new Error('Failed to get AI response');

      const data = await response.json();
      
      let bookDataWithExisting = data.bookData;
      if (data.bookData?.asin) {
        const existingBook = await checkIfBookExists(data.bookData.asin);
        if (existingBook) {
          bookDataWithExisting = {
            ...data.bookData,
            existingBook: {
              id: existingBook.id,
              foundation: existingBook.foundation,
              vibe_level: existingBook.vibe_level,
              priority_level: existingBook.priority_level,
              micro_journey_tags: existingBook.micro_journey_tags || []
            }
          };
        }
      }

      setMessages(prev => [...prev, {
        role: 'assistant',
        content: data.response,
        thinking: data.thinking,
        bookData: bookDataWithExisting
      }]);

    } catch (error) {
      console.error('AI research error:', error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: '❌ Sorry, I encountered an error. Please try again.'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToLibrary = (bookData: BookResearchResult) => {
    setEditingBook(bookData);
  };

  const handleUpdateExisting = (bookData: BookResearchResult) => {
    setEditingBook({
      ...bookData,
      suggestedFoundation: bookData.existingBook?.foundation,
      suggestedVibe: bookData.existingBook?.vibe_level,
      suggestedTags: [
        ...(bookData.existingBook?.micro_journey_tags || []),
        ...(bookData.suggestedTags || [])
      ].filter((tag, index, arr) => arr.indexOf(tag) === index)
    });
  };

  const handleSaveBook = async (bookData: any) => {
    try {
      const isUpdate = editingBook?.existingBook?.id;
      const endpoint = isUpdate ? '/api/admin/books/update' : '/api/admin/books/create';
      const method = isUpdate ? 'PUT' : 'POST';

      const payload = isUpdate 
        ? { id: editingBook!.existingBook!.id, ...bookData }
        : bookData;

      const response = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        setEditingBook(null);
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: isUpdate 
            ? `✅ **Successfully updated "${bookData.title}" in the library!**\n\nReady to research another book?`
            : `✅ **Successfully added "${bookData.title}" to the library!**\n\nReady to research another book?`
        }]);
      } else {
        throw new Error('Failed to save book');
      }
    } catch (error) {
      console.error('Save error:', error);
      alert('Failed to save book. Please try again.');
    }
  };

  const handlePromptComplete = (prompt: string) => {
    setActiveTab('research');
    setInputValue(prompt);
    setIsPromptBuilderActive(false);
    textareaRef.current?.focus();
  };

  const foundations = [
    'trust', 'communication', 'intimacy', 'safety', 'boundaries',
    'respect', 'playfulness', 'vision', 'honesty', 'humor',
    'emotional_intelligence', 'integrity'
  ];

  return (
    <div className="space-y-6">
      {/* Tab Selector + Session Controls */}
      <div className="flex items-center justify-between border-b border-gray-200">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('research')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'research'
                ? 'border-coral-500 text-coral-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Book Research
          </button>
          <button
            onClick={() => setActiveTab('prompts')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'prompts'
                ? 'border-coral-500 text-coral-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Build Search Prompts
          </button>
        </div>

        {/* Session Controls */}
        {activeTab === 'research' && !isLoadingSessions && (
          <div className="flex items-center gap-2 pb-2">
            <div className="relative">
              <select
                value={currentSession?.id || ''}
                onChange={(e) => switchSession(e.target.value)}
                className="pl-3 pr-10 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 appearance-none"
              >
                {sessions.map(session => (
                  <option key={session.id} value={session.id}>
                    {session.session_name} ({session.metadata?.message_count || 0} msgs)
                  </option>
                ))}
              </select>
              {currentSession && sessions.length > 1 && (
                <button
                  onClick={(e) => handleDeleteSession(currentSession.id, e)}
                  disabled={deletingSessionId === currentSession.id}
                  className="absolute right-8 top-1/2 -translate-y-1/2 p-1 text-red-600 hover:text-red-800 disabled:opacity-50"
                  title="Delete conversation"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleNewConversation}
              className="flex items-center gap-1"
            >
              <Plus className="w-4 h-4" />
              New
            </Button>
          </div>
        )}
      </div>

      {/* RESEARCH TAB */}
      {activeTab === 'research' && (
        <>
          {/* Info Box */}
          <div className="bg-gradient-to-r from-coral-50 to-peach-50 rounded-xl border border-coral-200">
            <button
              onClick={() => setInfoExpanded(!infoExpanded)}
              className="w-full p-6 flex items-center justify-between hover:bg-coral-100/30 transition-colors rounded-xl"
            >
              <div className="flex items-center gap-3">
                <h3 className="font-semibold text-gray-900">AI Book Research Assistant</h3>
                <span className="text-xs text-gray-500">(click to {infoExpanded ? 'collapse' : 'expand'})</span>
              </div>
              {infoExpanded ? (
                <ChevronDown className="w-5 h-5 text-gray-600" />
              ) : (
                <ChevronRight className="w-5 h-5 text-gray-600" />
              )}
            </button>

            {infoExpanded && (
              <div className="px-6 pb-6 space-y-4">
                <p className="text-sm text-gray-700">
                  I'll research books on Amazon and Audible, check ratings, verify audiobook availability, detect duplicates, suggest tags, and help you build your Foundation × Vibe learning library.
                </p>

                <div className="border-t border-coral-200 pt-4">
                  <button
                    onClick={() => setCapabilitiesExpanded(!capabilitiesExpanded)}
                    className="flex items-center gap-2 text-sm font-medium text-gray-900 hover:text-coral-600 transition-colors"
                  >
                    {capabilitiesExpanded ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                    What I can do:
                  </button>
                  
                  {capabilitiesExpanded && (
                    <ul className="mt-2 ml-6 space-y-1 text-sm text-gray-700">
                      <li>• Find books by topic, author, or ASIN</li>
                      <li>• Check Amazon ratings and reviews</li>
                      <li>• Verify Audible availability</li>
                      <li>• Suggest which Foundation × Vibe combination fits best</li>
                      <li>• Extract all the metadata you need</li>
                      <li>• Check if books already exist in your library</li>
                      <li>• Suggest micro-journey tags for categorization</li>
                    </ul>
                  )}
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-medium text-gray-900 mb-2">Give AI instructions to search:</p>
                    <div className="space-y-1 text-sm text-gray-600 ml-4">
                      <div className="flex items-start gap-2">
                        <span className="text-coral-600 font-bold">→</span>
                        <span>"Find a trust-building book for beginners"</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-coral-600 font-bold">→</span>
                        <span>"Books about attachment theory with 4.5+ stars"</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-900 mb-2">Or paste a link if you found one:</p>
                    <div className="space-y-1 text-sm text-gray-600 ml-4">
                      <div className="flex items-start gap-2">
                        <span className="text-coral-600 font-bold">→</span>
                        <span>Amazon: https://www.amazon.com/dp/ASIN</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-coral-600 font-bold">→</span>
                        <span>Audible: https://www.audible.com/pd/title/ASIN</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Chat Interface */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <ChatInterface
              messages={messages}
              isLoading={isLoading}
              expandedThinking={expandedThinking}
              onToggleThinking={toggleThinking}
              onAddToLibrary={handleAddToLibrary}
              onUpdateExisting={handleUpdateExisting}
            />

            {/* Prompt Starters */}
            <PromptStartersManager onSelectPrompt={handleQuickPrompt} />

            {/* Input Form */}
            <div className="border-t border-gray-200 p-4">
              <form onSubmit={handleSubmit} className="flex gap-2 items-end">
                <textarea
                  ref={textareaRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="What book are you looking for? (Shift+Enter for new line)"
                  disabled={isLoading}
                  rows={2}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed resize-none max-h-40 overflow-y-auto"
                />
                <Button 
                  type="submit" 
                  disabled={isLoading || !inputValue.trim()} 
                  className="flex items-center justify-center flex-shrink-0 h-11"
                >
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                </Button>
              </form>
              <p className="text-xs text-gray-500 mt-2">Press Enter to send, Shift+Enter for new line</p>
            </div>
          </div>
        </>
      )}

      {/* PROMPTS TAB */}
      {activeTab === 'prompts' && (
        <>
          {!isPromptBuilderActive && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Build Foundation × Vibe Search Prompt
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Select a Foundation and Vibe combination to create or edit expert-crafted book search prompts.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Foundation
                  </label>
                  <select
                    value={selectedFoundation}
                    onChange={(e) => setSelectedFoundation(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500"
                  >
                    {foundations.map(f => (
                      <option key={f} value={f} className="capitalize">
                        {f.replace(/_/g, ' ')}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Vibe Level
                  </label>
                  <select
                    value={selectedVibe}
                    onChange={(e) => setSelectedVibe(e.target.value as any)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500"
                  >
                    <option value="chill">Chill (Beginner)</option>
                    <option value="bold">Bold (Intermediate)</option>
                    <option value="wild">Wild (Advanced)</option>
                  </select>
                </div>
              </div>

              <Button
                onClick={() => setIsPromptBuilderActive(true)}
                size="lg"
                className="bg-coral-500 hover:bg-coral-600"
              >
                Build Prompt for {selectedFoundation.replace(/_/g, ' ')} × {selectedVibe}
              </Button>
            </div>
          )}

          {isPromptBuilderActive && (
            <div className="space-y-4">
              <Button
                variant="outline"
                onClick={() => setIsPromptBuilderActive(false)}
                size="sm"
              >
                ← Back to Selection
              </Button>
              
              <TemplateEditor
                foundation={selectedFoundation}
                vibeLevel={selectedVibe}
                onComplete={handlePromptComplete}
              />
            </div>
          )}
        </>
      )}

      {/* Book Editor Modal */}
      {editingBook && (
        <BookEditorModal
          initialData={editingBook}
          onClose={() => setEditingBook(null)}
          onSave={handleSaveBook}
          mode={editingBook.existingBook ? 'edit' : 'create'}
        />
      )}
    </div>
  );
}
