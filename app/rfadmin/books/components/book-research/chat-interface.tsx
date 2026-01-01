// File: app/rfadmin/books/components/book-research/chat-interface.tsx
// Created: 2026-01-01
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Book Research Chat Interface Component
// CHANGES: Initial extraction from build-ai-tab.tsx

'use client';

import React, { useRef, useEffect } from 'react';
import { Loader2, ChevronDown, ChevronRight } from 'lucide-react';
import { BookCard } from './book-card';
import { BookResearchResult } from '@/app/rfadmin/books/types';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  thinking?: string;
  bookData?: BookResearchResult;
}

interface ChatInterfaceProps {
  messages: Message[];
  isLoading: boolean;
  expandedThinking: number[];
  onToggleThinking: (index: number) => void;
  onAddToLibrary: (bookData: BookResearchResult) => void;
  onUpdateExisting: (bookData: BookResearchResult) => void;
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

export function ChatInterface({
  messages,
  isLoading,
  expandedThinking,
  onToggleThinking,
  onAddToLibrary,
  onUpdateExisting
}: ChatInterfaceProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (messages.length > 1) {
      scrollToBottom();
    }
  }, [messages]);

  return (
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
                  onClick={() => onToggleThinking(index)}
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
              <BookCard
                bookData={message.bookData}
                onAddToLibrary={onAddToLibrary}
                onUpdateExisting={onUpdateExisting}
              />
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
  );
}
