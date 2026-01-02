// File: app/rfadmin/books/components/book-research/session-history-modal.tsx
// Created: 2026-01-02
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Session History Modal
// CHANGES v1.0.0: Initial creation - browse and manage past research conversations

'use client';

import React, { useState } from 'react';
import { X, Trash2, MessageSquare, Calendar, Tag } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface Session {
  id: string;
  session_name: string;
  messages: any[];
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

interface SessionHistoryModalProps {
  sessions: Session[];
  currentSessionId: string | null;
  onSelectSession: (sessionId: string) => void;
  onDeleteSession: (sessionId: string) => void;
  onClose: () => void;
}

export function SessionHistoryModal({
  sessions,
  currentSessionId,
  onSelectSession,
  onDeleteSession,
  onClose
}: SessionHistoryModalProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (sessionId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (!confirm('Delete this conversation? This cannot be undone.')) return;
    
    setDeletingId(sessionId);
    await onDeleteSession(sessionId);
    setDeletingId(null);
  };

  const handleSelectSession = (sessionId: string) => {
    onSelectSession(sessionId);
    onClose();
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  const capitalizeFoundation = (foundation: string): string => {
    return foundation
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Conversation History</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sessions List */}
        <div className="flex-1 overflow-y-auto p-6">
          {sessions.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <MessageSquare className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p>No conversation history yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {sessions.map((session) => {
                const isActive = session.id === currentSessionId;
                const foundations = session.metadata?.foundations_researched || [];
                const vibes = session.metadata?.vibes_targeted || [];
                
                return (
                  <div
                    key={session.id}
                    onClick={() => handleSelectSession(session.id)}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      isActive
                        ? 'border-coral-500 bg-coral-50'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        {/* Session Name */}
                        <h3 className={`font-medium mb-2 ${isActive ? 'text-coral-700' : 'text-gray-900'}`}>
                          {session.session_name}
                          {isActive && (
                            <span className="ml-2 text-xs bg-coral-100 text-coral-700 px-2 py-0.5 rounded">
                              Active
                            </span>
                          )}
                        </h3>

                        {/* Metadata */}
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-2">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {formatDate(session.last_message_at)}
                          </div>
                          <div className="flex items-center gap-1">
                            <MessageSquare className="w-3.5 h-3.5" />
                            {session.metadata?.message_count || 0} messages
                          </div>
                        </div>

                        {/* Foundations & Vibes */}
                        {(foundations.length > 0 || vibes.length > 0) && (
                          <div className="flex flex-wrap gap-1">
                            {foundations.slice(0, 3).map(f => (
                              <span
                                key={f}
                                className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs"
                              >
                                <Tag className="w-2.5 h-2.5" />
                                {capitalizeFoundation(f)}
                              </span>
                            ))}
                            {foundations.length > 3 && (
                              <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">
                                +{foundations.length - 3} more
                              </span>
                            )}
                            {vibes.map(v => (
                              <span
                                key={v}
                                className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded text-xs capitalize"
                              >
                                {v}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Delete Button */}
                      <button
                        onClick={(e) => handleDelete(session.id, e)}
                        disabled={deletingId === session.id || sessions.length === 1}
                        className="flex-shrink-0 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        title={sessions.length === 1 ? 'Cannot delete last conversation' : 'Delete conversation'}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <p className="text-sm text-gray-600 text-center">
            Click a conversation to load it, or delete sessions you no longer need.
          </p>
        </div>
      </div>
    </div>
  );
}
