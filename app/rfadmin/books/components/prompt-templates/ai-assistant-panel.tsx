// File: app/rfadmin/books/components/prompt-templates/ai-assistant-panel.tsx
// Created: 2026-01-01
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - AI Assistant Chat Panel (Reusable)
// CHANGES: Initial creation

'use client';

import { useState, useRef, useEffect } from 'react';
import { Bot, Send, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface AIAssistantPanelProps {
  currentPrompt: string;
  context: {
    foundation: string;
    vibeLevel: string;
    type: 'book_search' | 'question_gen';
  };
  onSuggestedPrompt: (prompt: string) => void;
}

export function AIAssistantPanel({ currentPrompt, context, onSuggestedPrompt }: AIAssistantPanelProps) {
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Initialize with welcome message
  useEffect(() => {
    if (chatHistory.length === 0) {
      const welcomeMessage: ChatMessage = {
        role: 'assistant',
        content: `Hi! I'm here to help you create the perfect book search prompt for ${context.foundation} at the ${context.vibeLevel} vibe level.\n\nHow can I help? You can ask me to:\n• Create a prompt from scratch\n• Refine the current prompt\n• Adjust the tone or focus\n• Add specific requirements\n• Explain best practices`,
        timestamp: new Date()
      };
      setChatHistory([welcomeMessage]);
    }
  }, []);

  // Auto-scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isThinking]);

  const handleSendMessage = async () => {
    if (!userInput.trim() || isThinking) return;

    const newUserMessage: ChatMessage = {
      role: 'user',
      content: userInput.trim(),
      timestamp: new Date()
    };

    setChatHistory(prev => [...prev, newUserMessage]);
    setUserInput('');
    setIsThinking(true);

    try {
      const response = await fetch('/api/admin/book-prompt-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userMessage: newUserMessage.content,
          currentPrompt,
          context,
          conversationHistory: chatHistory.map(msg => ({
            role: msg.role,
            content: msg.content
          }))
        })
      });

      if (!response.ok) {
        throw new Error('Failed to get AI assistance');
      }

      const data = await response.json();

      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: data.response,
        timestamp: new Date()
      };

      setChatHistory(prev => [...prev, assistantMessage]);

      // If Claude provided a prompt, save it as suggestion
      if (data.extractedPrompt) {
        onSuggestedPrompt(data.extractedPrompt);
      }

    } catch (error) {
      console.error('Assistant error:', error);
      const errorMessage: ChatMessage = {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date()
      };
      setChatHistory(prev => [...prev, errorMessage]);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="bg-white border-2 border-gray-300 rounded-xl overflow-hidden flex flex-col h-[700px]">
      {/* Chat Header */}
      <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-coral-50 to-peach-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-coral-500 flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">AI Prompt Assistant</h4>
            <p className="text-xs text-gray-600">Powered by Claude Sonnet 4</p>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {chatHistory.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-lg px-4 py-3 ${
                msg.role === 'user'
                  ? 'bg-coral-500 text-white'
                  : 'bg-white border border-gray-200 text-gray-900'
              }`}
            >
              <p className="text-sm whitespace-pre-wrap leading-relaxed">
                {msg.content}
              </p>
              <p className={`text-xs mt-2 ${
                msg.role === 'user' ? 'text-coral-100' : 'text-gray-400'
              }`}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}

        {isThinking && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-200 rounded-lg px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-coral-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-coral-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-coral-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
                <span className="text-sm text-gray-600">Claude is thinking...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Chat Input */}
      <div className="p-4 border-t bg-white">
        <div className="flex gap-2">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            placeholder="Ask me to create or refine your prompt..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-coral-500 text-sm"
            disabled={isThinking}
          />
          <Button
            onClick={handleSendMessage}
            disabled={!userInput.trim() || isThinking}
            className="bg-coral-500 hover:bg-coral-600"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          💡 Try: "Make this more casual" or "Add focus on attachment theory"
        </p>
      </div>
    </div>
  );
}
