// File: app/rfadmin/books/components/build-ai-tab.tsx
// Created: 2025-12-29
// Version: 1.2.3
// Last Version: 1.2.2
// RelationFlips™ - AI Book Research Assistant
// CHANGES v1.2.3: Changed chat area to dynamic height (min 200px, max 600px) that grows with messages

'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, Loader2, BookOpen, Star, Headphones, ExternalLink, Plus, Sparkles, ChevronDown, ChevronRight, RefreshCw, Tag, X, Save } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { BookEditorModal } from './book-editor-modal';
import { useUser } from '@clerk/nextjs';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  thinking?: string;
  bookData?: BookResearchResult;
}

interface BookResearchResult {
  title: string;
  author: string;
  asin: string;
  coverImageUrl?: string;
  rating?: number;
  reviewCount?: number;
  summary?: string;
  audibleAvailable?: boolean;
  audibleAsin?: string;
  whyItMatters?: string;
  reviewSummary?: string;
  suggestedFoundation?: string;
  suggestedVibe?: string;
  suggestedTags?: string[];
  existingBook?: {
    id: string;
    foundation: string;
    vibe_level: string;
    priority_level: string;
    micro_journey_tags: string[];
  };
}

interface PromptStarter {
  id: string;
  category: 'Search' | 'Analyze' | 'Database';
  label: string;
  prompt: string;
  sort_order: number;
}

function formatMarkdown(text: string): React.ReactElement {
  const cleaned = text
    .replace(/\n\s*\.\s*\n/g, '.\n')
    .replace(/\n\s*,\s*\n/g, ',\n')
    .replace(/\s+\n/g, '\n')
    .trim();
  
  const lines = cleaned.split('\n');
  const elements: React.ReactElement[] = [];
  let inList = false;
  let listItems: string[] = [];

  const flushList = (index: number) => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={`list-${index}`} className="list-disc list-inside space-y-1 my-2">
          {listItems.map((item, i) => (
            <li key={i} dangerouslySetInnerHTML={{ __html: item }} />
          ))}
        </ul>
      );
      listItems = [];
    }
  };

  lines.forEach((line, index) => {
    if (line.startsWith('### ')) {
      if (inList) { flushList(index); inList = false; }
      elements.push(<h3 key={index} className="text-lg font-bold text-gray-900 mt-4 mb-2">{line.slice(4)}</h3>);
      return;
    }
    if (line.startsWith('## ')) {
      if (inList) { flushList(index); inList = false; }
      elements.push(<h2 key={index} className="text-xl font-bold text-gray-900 mt-4 mb-2">{line.slice(3)}</h2>);
      return;
    }
    if (line.startsWith('# ')) {
      if (inList) { flushList(index); inList = false; }
      elements.push(<h1 key={index} className="text-2xl font-bold text-gray-900 mt-4 mb-2">{line.slice(2)}</h1>);
      return;
    }

    let formattedLine = line
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>');

    if (line.trim().startsWith('- ')) {
      inList = true;
      listItems.push(formattedLine.slice(2));
      return;
    } else if (inList) {
      flushList(index);
      inList = false;
    }

    if (line.trim()) {
      elements.push(<p key={index} className="mb-2" dangerouslySetInnerHTML={{ __html: formattedLine }} />);
    }
  });

  if (inList) flushList(lines.length);

  return <div>{elements}</div>;
}

export function BuildAITab() {
  const { user } = useUser();
  const userName = user?.firstName || user?.username || 'there';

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
  const [promptsExpanded, setPromptsExpanded] = useState(false);
  const [prompts, setPrompts] = useState<PromptStarter[]>([]);
  const [showAddPrompt, setShowAddPrompt] = useState(false);
  const [newPrompt, setNewPrompt] = useState({ category: 'Search' as const, label: '', prompt: '' });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (messages.length > 1) {
      scrollToBottom();
    }
  }, [messages]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [inputValue]);

  useEffect(() => {
    loadPrompts();
  }, []);

  const loadPrompts = async () => {
    try {
      const response = await fetch('/api/admin/prompts/list');
      const data = await response.json();
      setPrompts(data.prompts || []);
    } catch (error) {
      console.error('Failed to load prompts:', error);
    }
  };

  const handleAddPrompt = async () => {
    if (!newPrompt.label.trim() || !newPrompt.prompt.trim()) {
      alert('Please fill in both label and prompt');
      return;
    }

    try {
      const response = await fetch('/api/admin/prompts/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPrompt)
      });

      if (response.ok) {
        await loadPrompts();
        setNewPrompt({ category: 'Search', label: '', prompt: '' });
        setShowAddPrompt(false);
      }
    } catch (error) {
      console.error('Failed to add prompt:', error);
      alert('Failed to add prompt');
    }
  };

  const handleDeletePrompt = async (id: string, label: string) => {
    if (!confirm(`Delete prompt "${label}"?`)) return;

    try {
      const response = await fetch(`/api/admin/prompts/delete?id=${id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        await loadPrompts();
      }
    } catch (error) {
      console.error('Failed to delete prompt:', error);
      alert('Failed to delete prompt');
    }
  };

  const toggleThinking = (index: number) => {
    setExpandedThinking(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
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
            .map(m => ({ role: m.role, content: m.content }))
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

  const searchPrompts = prompts.filter(p => p.category === 'Search');
  const analyzePrompts = prompts.filter(p => p.category === 'Analyze');
  const databasePrompts = prompts.filter(p => p.category === 'Database');

  return (
    <div className="space-y-6">
      {/* Info Box - Collapsible */}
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

            {/* What I can do - Collapsible */}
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

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="min-h-[200px] max-h-[600px] overflow-y-auto p-6 space-y-6">
          {messages.map((message, index) => (
            <div key={index} className={`flex gap-4 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {message.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-coral-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-semibold text-coral-600">AI</span>
                </div>
              )}
              
              <div className={`max-w-3xl ${message.role === 'user' ? 'order-first' : ''}`}>
                {message.thinking && (
                  <div className="mb-2">
                    <button
                      onClick={() => toggleThinking(index)}
                      className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700 transition-colors"
                    >
                      {expandedThinking.includes(index) ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                      <span className="italic">Research process...</span>
                    </button>
                    {expandedThinking.includes(index) && (
                      <div className="mt-1 ml-4 text-xs text-gray-600 italic bg-gray-50 rounded px-2 py-1">
                        {message.thinking}
                      </div>
                    )}
                  </div>
                )}

                <div className={`rounded-2xl px-4 py-3 ${message.role === 'user' ? 'bg-coral-500 text-white' : 'bg-gray-100 text-gray-900'}`}>
                  <div className="text-sm">
                    {message.role === 'user' ? <p className="whitespace-pre-wrap">{message.content}</p> : formatMarkdown(message.content)}
                  </div>
                </div>

                {message.bookData && (
                  <div className="mt-3 bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                    {message.bookData.existingBook && (
                      <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="flex items-start gap-2">
                          <BookOpen className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <div className="flex-1">
                            <p className="text-sm font-medium text-blue-900 mb-1">
                              This book already exists in your library
                            </p>
                            <div className="text-xs text-blue-700 space-y-1">
                              <p><strong>Foundation:</strong> {message.bookData.existingBook.foundation}</p>
                              <p><strong>Vibe:</strong> {message.bookData.existingBook.vibe_level}</p>
                              <p><strong>Priority:</strong> {message.bookData.existingBook.priority_level}</p>
                              {message.bookData.existingBook.micro_journey_tags.length > 0 && (
                                <div className="flex items-start gap-1 mt-2">
                                  <Tag className="w-3 h-3 mt-0.5" />
                                  <div className="flex flex-wrap gap-1">
                                    {message.bookData.existingBook.micro_journey_tags.map((tag) => (
                                      <span key={tag} className="px-1.5 py-0.5 bg-blue-100 text-blue-700 rounded text-xs">
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex gap-4">
                      {message.bookData.coverImageUrl && (
                        <img src={message.bookData.coverImageUrl} alt={message.bookData.title} className="w-24 h-32 object-cover rounded shadow-sm" />
                      )}
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 mb-1">{message.bookData.title}</h4>
                        <p className="text-sm text-gray-600 mb-2">by {message.bookData.author}</p>

                        {message.bookData.rating && (
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                              <span className="text-sm font-medium text-gray-900">{message.bookData.rating}</span>
                            </div>
                            {message.bookData.reviewCount && (
                              <span className="text-xs text-gray-500">({message.bookData.reviewCount.toLocaleString()} reviews)</span>
                            )}
                          </div>
                        )}

                        {message.bookData.audibleAvailable && (
                          <div className="flex items-center gap-1 mb-3">
                            <Headphones className="w-4 h-4 text-blue-600" />
                            <span className="text-xs font-medium text-blue-600">Audible Available</span>
                          </div>
                        )}

                        {message.bookData.suggestedTags && message.bookData.suggestedTags.length > 0 && (
                          <div className="mb-3">
                            <p className="text-xs font-medium text-gray-700 mb-1">Suggested Tags:</p>
                            <div className="flex flex-wrap gap-1">
                              {message.bookData.suggestedTags.map((tag) => (
                                <span key={tag} className="px-2 py-0.5 bg-coral-50 text-coral-700 rounded text-xs font-medium">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {message.bookData.summary && (
                          <p className="text-sm text-gray-700 mb-3 line-clamp-3">{message.bookData.summary}</p>
                        )}

                        <div className="flex gap-2 flex-wrap">
                          {message.bookData.existingBook ? (
                            <Button size="sm" onClick={() => handleUpdateExisting(message.bookData!)}>
                              <RefreshCw className="w-4 h-4 mr-1" />
                              Update Existing
                            </Button>
                          ) : (
                            <Button size="sm" onClick={() => handleAddToLibrary(message.bookData!)}>
                              <Plus className="w-4 h-4 mr-1" />
                              Add to Library
                            </Button>
                          )}
                          <Button size="sm" variant="outline" onClick={() => window.open(`https://www.amazon.com/dp/${message.bookData!.asin}`, '_blank')}>
                            <ExternalLink className="w-4 h-4 mr-1" />
                            View on Amazon
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {message.role === 'user' && (
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-semibold text-gray-600">You</span>
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-4 justify-start">
              <div className="w-8 h-8 rounded-full bg-coral-100 flex items-center justify-center">
                <Loader2 className="w-4 h-4 text-coral-600 animate-spin" />
              </div>
              <div className="bg-gray-100 rounded-2xl px-4 py-3">
                <p className="text-sm text-gray-600">Researching...</p>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Prompt Starters - Styled Header */}
        <div className="border-t border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100">
          <button
            onClick={() => setPromptsExpanded(!promptsExpanded)}
            className="w-full p-6 flex items-center justify-between hover:bg-gray-200/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <h4 className="font-semibold text-gray-900">Prompt Starters</h4>
              <span className="text-xs text-gray-500">({prompts.length} prompts • click to {promptsExpanded ? 'collapse' : 'expand'})</span>
            </div>
            {promptsExpanded ? (
              <ChevronDown className="w-5 h-5 text-gray-600" />
            ) : (
              <ChevronRight className="w-5 h-5 text-gray-600" />
            )}
          </button>

          {promptsExpanded && (
            <div className="px-6 pb-6 space-y-3">
              {/* Add New Prompt */}
              <div className="border-b border-gray-300 pb-3">
                {showAddPrompt ? (
                  <div className="space-y-2">
                    <select
                      value={newPrompt.category}
                      onChange={(e) => setNewPrompt({ ...newPrompt, category: e.target.value as any })}
                      className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg"
                    >
                      <option value="Search">Search Library</option>
                      <option value="Analyze">Analyze Link</option>
                      <option value="Database">Database Actions</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Label (e.g., 'Trust for beginners')"
                      value={newPrompt.label}
                      onChange={(e) => setNewPrompt({ ...newPrompt, label: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg"
                    />
                    <input
                      type="text"
                      placeholder="Prompt text"
                      value={newPrompt.prompt}
                      onChange={(e) => setNewPrompt({ ...newPrompt, prompt: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg"
                    />
                    <div className="flex gap-2">
                      <Button size="sm" onClick={handleAddPrompt}>
                        <Save className="w-3 h-3 mr-1" />
                        Save
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => {
                        setShowAddPrompt(false);
                        setNewPrompt({ category: 'Search', label: '', prompt: '' });
                      }}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Button size="sm" onClick={() => setShowAddPrompt(true)}>
                    <Plus className="w-3 h-3 mr-1" />
                    Add New Prompt
                  </Button>
                )}
              </div>

              {/* Search */}
              <div>
                <p className="text-xs font-medium text-gray-600 mb-2">Search Library</p>
                <div className="flex flex-wrap gap-2">
                  {searchPrompts.map((prompt) => (
                    <div key={prompt.id} className="group relative">
                      <button
                        onClick={() => handleQuickPrompt(prompt.prompt)}
                        className="px-3 py-1.5 text-xs bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
                      >
                        {prompt.label}
                      </button>
                      <button
                        onClick={() => handleDeletePrompt(prompt.id, prompt.label)}
                        className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                      >
                        <X className="w-2.5 h-2.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Analyze */}
              <div>
                <p className="text-xs font-medium text-gray-600 mb-2">Analyze Link</p>
                <div className="flex flex-wrap gap-2">
                  {analyzePrompts.map((prompt) => (
                    <div key={prompt.id} className="group relative">
                      <button
                        onClick={() => handleQuickPrompt(prompt.prompt)}
                        className="px-3 py-1.5 text-xs bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors"
                      >
                        {prompt.label}
                      </button>
                      <button
                        onClick={() => handleDeletePrompt(prompt.id, prompt.label)}
                        className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                      >
                        <X className="w-2.5 h-2.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Database */}
              <div>
                <p className="text-xs font-medium text-gray-600 mb-2">Database Actions</p>
                <div className="flex flex-wrap gap-2">
                  {databasePrompts.map((prompt) => (
                    <div key={prompt.id} className="group relative">
                      <button
                        onClick={() => handleQuickPrompt(prompt.prompt)}
                        className="px-3 py-1.5 text-xs bg-coral-50 text-coral-700 rounded-lg hover:bg-coral-100 transition-colors"
                      >
                        {prompt.label}
                      </button>
                      <button
                        onClick={() => handleDeletePrompt(prompt.id, prompt.label)}
                        className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                      >
                        <X className="w-2.5 h-2.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input Form - Taller */}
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
