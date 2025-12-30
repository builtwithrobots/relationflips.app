// File: app/rfadmin/books/components/build-ai-tab.tsx
// Created: 2024-12-29
// Version: 1.1.0
// Last Version: 1.0.1
// RelationFlips™ - AI Book Research Assistant
// CHANGES v1.1.0: Added welcome message, markdown rendering, collapsible thinking display

'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Loader2, BookOpen, Star, Headphones, ExternalLink, Plus, Sparkles, ChevronDown, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { BookEditorModal } from './book-editor-modal';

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
}

// Simple markdown formatter
function formatMarkdown(text: string): JSX.Element {
  const lines = text.split('\n');
  const elements: JSX.Element[] = [];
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
    // Headers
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

    // Bold and italic
    let formattedLine = line
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>');

    // List items
    if (line.trim().startsWith('- ')) {
      inList = true;
      listItems.push(formattedLine.slice(2));
      return;
    } else if (inList) {
      flushList(index);
      inList = false;
    }

    // Regular paragraph
    if (line.trim()) {
      elements.push(<p key={index} className="mb-2" dangerouslySetInnerHTML={{ __html: formattedLine }} />);
    }
  });

  // Flush any remaining list
  if (inList) flushList(lines.length);

  return <div>{elements}</div>;
}

export function BuildAITab() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `👋 **Hey! I'm your AI Book Research Assistant.**

I'll help you find the perfect books for your 12 Foundations × 3 Vibes learning library. Just tell me what you're looking for and I'll search Amazon and Audible for you.

**What I can do:**
- Find books by topic, author, or ASIN
- Check Amazon ratings and reviews
- Verify Audible availability
- Suggest which Foundation × Vibe combination fits best
- Extract all the metadata you need

**Try asking:**
- "Find a trust-building book for beginners"
- "Research ASIN B001GQ3E7W"
- "Books about attachment theory with 4.5+ stars"
- "Is 'Hold Me Tight' available on Audible?"

Ready when you are! 🚀`
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [editingBook, setEditingBook] = useState<BookResearchResult | null>(null);
  const [expandedThinking, setExpandedThinking] = useState<number[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const toggleThinking = (index: number) => {
    setExpandedThinking(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue.trim();
    setInputValue('');
    
    // Add user message
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/admin/book-research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userMessage,
          conversationHistory: messages
            .filter(m => m.role !== 'assistant' || !m.content.includes('👋'))
            .map(m => ({
              role: m.role,
              content: m.content
            }))
        })
      });

      if (!response.ok) {
        throw new Error('Failed to get AI response');
      }

      const data = await response.json();
      
      // Add assistant message with thinking
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: data.response,
        thinking: data.thinking,
        bookData: data.bookData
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

  const handleSaveBook = async (bookData: any) => {
    try {
      const response = await fetch('/api/admin/books/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookData)
      });

      if (response.ok) {
        setEditingBook(null);
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: `✅ **Successfully added "${bookData.title}" to the library!**\n\nReady to research another book?`
        }]);
      } else {
        throw new Error('Failed to save book');
      }
    } catch (error) {
      console.error('Save error:', error);
      alert('Failed to save book. Please try again.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Instructions Card */}
      <div className="bg-gradient-to-r from-coral-50 to-peach-50 rounded-xl border border-coral-200 p-6">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-white rounded-lg">
            <Sparkles className="w-6 h-6 text-coral-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-2">
              AI Book Research Assistant
            </h3>
            <p className="text-sm text-gray-700 mb-4">
              I'll research books on Amazon and Audible, check ratings, verify audiobook availability, and help you build your Foundation × Vibe learning library.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-600">
              <div className="flex items-start gap-2">
                <span className="text-coral-600 font-bold">→</span>
                <span>"Find a trust-building book for beginners"</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-coral-600 font-bold">→</span>
                <span>"Research ASIN B001GQ3E7W"</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-coral-600 font-bold">→</span>
                <span>"Books about attachment theory with 4.5+ stars"</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-coral-600 font-bold">→</span>
                <span>"Is 'Hold Me Tight' available on Audible?"</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Interface */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        {/* Chat Messages */}
        <div className="h-[600px] overflow-y-auto p-6 space-y-6">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex gap-4 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {message.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-coral-100 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-4 h-4 text-coral-600" />
                </div>
              )}
              
              <div className={`max-w-3xl ${message.role === 'user' ? 'order-first' : ''}`}>
                {/* Thinking Process (collapsible) */}
                {message.thinking && (
                  <div className="mb-2">
                    <button
                      onClick={() => toggleThinking(index)}
                      className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700 transition-colors"
                    >
                      {expandedThinking.includes(index) ? (
                        <ChevronDown className="w-3 h-3" />
                      ) : (
                        <ChevronRight className="w-3 h-3" />
                      )}
                      <span className="italic">Research process...</span>
                    </button>
                    {expandedThinking.includes(index) && (
                      <div className="mt-1 ml-4 text-xs text-gray-600 italic bg-gray-50 rounded px-2 py-1">
                        {message.thinking}
                      </div>
                    )}
                  </div>
                )}

                {/* Main Message */}
                <div
                  className={`rounded-2xl px-4 py-3 ${
                    message.role === 'user'
                      ? 'bg-coral-500 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  <div className="text-sm">
                    {message.role === 'user' ? (
                      <p className="whitespace-pre-wrap">{message.content}</p>
                    ) : (
                      formatMarkdown(message.content)
                    )}
                  </div>
                </div>

                {/* Book Data Card */}
                {message.bookData && (
                  <div className="mt-3 bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                    <div className="flex gap-4">
                      {/* Cover Image */}
                      {message.bookData.coverImageUrl && (
                        <img
                          src={message.bookData.coverImageUrl}
                          alt={message.bookData.title}
                          className="w-24 h-32 object-cover rounded shadow-sm"
                        />
                      )}

                      {/* Book Details */}
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 mb-1">
                          {message.bookData.title}
                        </h4>
                        <p className="text-sm text-gray-600 mb-2">
                          by {message.bookData.author}
                        </p>

                        {/* Rating & Reviews */}
                        {message.bookData.rating && (
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                              <span className="text-sm font-medium text-gray-900">
                                {message.bookData.rating}
                              </span>
                            </div>
                            {message.bookData.reviewCount && (
                              <span className="text-xs text-gray-500">
                                ({message.bookData.reviewCount.toLocaleString()} reviews)
                              </span>
                            )}
                          </div>
                        )}

                        {/* Audible Badge */}
                        {message.bookData.audibleAvailable && (
                          <div className="flex items-center gap-1 mb-3">
                            <Headphones className="w-4 h-4 text-blue-600" />
                            <span className="text-xs font-medium text-blue-600">
                              Audible Available
                            </span>
                          </div>
                        )}

                        {/* Summary */}
                        {message.bookData.summary && (
                          <p className="text-sm text-gray-700 mb-3 line-clamp-3">
                            {message.bookData.summary}
                          </p>
                        )}

                        {/* Actions */}
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => handleAddToLibrary(message.bookData!)}
                          >
                            <Plus className="w-4 h-4 mr-1" />
                            Add to Library
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => window.open(`https://www.amazon.com/dp/${message.bookData!.asin}`, '_blank')}
                          >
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

        {/* Input Form */}
        <div className="border-t border-gray-200 p-4">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="What book are you looking for?"
              disabled={isLoading}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
            />
            <Button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </Button>
          </form>
        </div>
      </div>

      {/* Book Editor Modal */}
      {editingBook && (
        <BookEditorModal
          initialData={editingBook}
          onClose={() => setEditingBook(null)}
          onSave={handleSaveBook}
        />
      )}
    </div>
  );
}
