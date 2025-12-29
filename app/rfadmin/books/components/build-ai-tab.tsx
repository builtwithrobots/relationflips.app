// File: app/rfadmin/books/components/build-ai-tab.tsx
// Created: 2024-12-29
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - AI Book Research Assistant
// CHANGES: Initial creation - Claude-powered book research with Amazon/Audible lookup

'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Loader2, BookOpen, Star, Headphones, ExternalLink, Plus } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { BookEditorModal } from './book-editor-modal';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  bookData?: BookResearchResult; // AI-extracted book data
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

export function BuildAITab() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [editingBook, setEditingBook] = useState<BookResearchResult | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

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
          conversationHistory: messages.map(m => ({
            role: m.role,
            content: m.content
          }))
        })
      });

      if (!response.ok) {
        throw new Error('Failed to get AI response');
      }

      const data = await response.json();
      
      // Add assistant message
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: data.response,
        bookData: data.bookData // If AI found book data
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
          content: `✅ Successfully added "${bookData.title}" to the library!`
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
              I'll help you research and curate books for your 12 Foundations. Just tell me what you're looking for!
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
          {messages.length === 0 ? (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-sm">
                  Start a conversation to research books...
                </p>
              </div>
            </div>
          ) : (
            messages.map((message, index) => (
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
                  <div
                    className={`rounded-2xl px-4 py-3 ${
                      message.role === 'user'
                        ? 'bg-coral-500 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  </div>

                  {/* Book Data Card (if AI found a book) */}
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
            ))
          )}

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
