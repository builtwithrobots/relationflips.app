// File: app/rfadmin/question-mgmt/components/editing/question-editor-modal.tsx
// Created: 2024-12-25
// Version: 1.3.0
// Last Version: 1.2.0
// RelationFlips™ - Question Editor Modal with AI Chat Assistant
// CHANGES v1.3.0: Added Status selector (Live/Beta/Inactive) to edit modal

'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Save, RotateCcw, Send } from 'lucide-react';
import { CharacterCountIndicator } from './character-count-indicator';
import { RelationshipStageSelector } from '@/lib/components/relationship-stage-selector';

interface Question {
  id: string;
  question_text: string;
  foundation: string;
  vibe: string;
  relationship_stage: string[] | null;
  character_count: number;
  directed: string | null;
  template_if_directed: string | null;
  content_status?: string;
  is_sandbox_curated?: boolean;
  why_it_matters?: string;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  suggestedQuestion?: string;
  suggestedTemplate?: string;
  suggestedFoundation?: string;
  suggestedVibe?: string;
}

interface QuestionEditorModalProps {
  question: Question;
  onClose: () => void;
  onSave: (updates: Partial<Question>) => Promise<void>;
}

const FOUNDATIONS = [
  'trust', 'safety', 'boundaries', 'communication', 'respect',
  'intimacy', 'playfulness', 'vision', 'honesty', 'humor',
  'emotional_intelligence', 'integrity'
];

const VIBE_OPTIONS = ['chill', 'bold', 'wild'];

export function QuestionEditorModal({ question, onClose, onSave }: QuestionEditorModalProps) {
  // Question type toggle
  const [isDirected, setIsDirected] = useState(question.directed === 'true');

  // Status state - compute from content_status and is_sandbox_curated
  const getInitialStatus = (): 'live' | 'beta' | 'inactive' => {
    if (question.is_sandbox_curated) return 'beta';
    if (question.content_status === 'published') return 'live';
    return 'inactive';
  };
  const [editedStatus, setEditedStatus] = useState<'live' | 'beta' | 'inactive'>(getInitialStatus());

  // Form state
  const [editedQuestionText, setEditedQuestionText] = useState(question.question_text || '');
  const [editedTemplate, setEditedTemplate] = useState(question.template_if_directed || '');
  const [editedFoundation, setEditedFoundation] = useState(question.foundation);
  const [editedVibe, setEditedVibe] = useState(question.vibe);
  const [editedRelationshipStages, setEditedRelationshipStages] = useState<string[]>(
    question.relationship_stage || ['universal']
  );
  const [editedWhyItMatters, setEditedWhyItMatters] = useState(question.why_it_matters || '');
  
  // Chat state
  const [userInput, setUserInput] = useState('');
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isAIProcessing, setIsAIProcessing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  // Check if there are changes
  const hasChanges =
    (isDirected && editedTemplate !== question.template_if_directed) ||
    (!isDirected && editedQuestionText !== question.question_text) ||
    editedFoundation !== question.foundation ||
    editedVibe !== question.vibe ||
    JSON.stringify(editedRelationshipStages) !== JSON.stringify(question.relationship_stage || ['universal']) ||
    isDirected !== (question.directed === 'true') ||
    editedStatus !== getInitialStatus() ||
    editedWhyItMatters !== (question.why_it_matters || '');

  // Get current question text for display
  const currentText = isDirected ? editedTemplate : editedQuestionText;

  const handleSendMessage = async () => {
    if (!userInput.trim() || isAIProcessing) return;

    const userMessage: ChatMessage = {
      role: 'user',
      content: userInput.trim(),
      timestamp: new Date()
    };

    setChatHistory(prev => [...prev, userMessage]);
    setUserInput('');
    setIsAIProcessing(true);

    try {
      const response = await fetch('/api/admin/questions/improve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentQuestion: currentText,
          isDirected,
          foundation: editedFoundation,
          vibe: editedVibe,
          relationshipStages: editedRelationshipStages,
          conversationHistory: chatHistory,
          userMessage: userInput.trim()
        })
      });

      if (!response.ok) throw new Error('AI request failed');

      const data = await response.json();

      // Auto-apply suggestions
      if (data.suggestedQuestion) {
        if (isDirected) {
          setEditedTemplate(data.suggestedQuestion);
        } else {
          setEditedQuestionText(data.suggestedQuestion);
        }
      }
      if (data.suggestedFoundation) setEditedFoundation(data.suggestedFoundation);
      if (data.suggestedVibe) setEditedVibe(data.suggestedVibe);

      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: data.response,
        timestamp: new Date(),
        suggestedQuestion: data.suggestedQuestion,
        suggestedTemplate: data.suggestedTemplate,
        suggestedFoundation: data.suggestedFoundation,
        suggestedVibe: data.suggestedVibe
      };

      setChatHistory(prev => [...prev, assistantMessage]);
    } catch (err) {
      const errorMessage: ChatMessage = {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date()
      };
      setChatHistory(prev => [...prev, errorMessage]);
    } finally {
      setIsAIProcessing(false);
    }
  };

  const handleReset = () => {
    setEditedQuestionText(question.question_text || '');
    setEditedTemplate(question.template_if_directed || '');
    setEditedFoundation(question.foundation);
    setEditedVibe(question.vibe);
    setEditedRelationshipStages(question.relationship_stage || ['universal']);
    setIsDirected(question.directed === 'true');
    setEditedStatus(getInitialStatus());
    setEditedWhyItMatters(question.why_it_matters || '');
    setChatHistory([]);
    setUserInput('');
  };

  const handleSave = async () => {
    // Validation
    if (editedRelationshipStages.length === 0) {
      alert('Please select at least one relationship stage');
      return;
    }

    setIsSaving(true);
    try {
      const updates: Partial<Question> = {
        foundation: editedFoundation,
        vibe: editedVibe,
        relationship_stage: editedRelationshipStages,
        directed: isDirected ? 'true' : null,
        why_it_matters: editedWhyItMatters,
      };

      // Map status to database fields
      if (editedStatus === 'live') {
        updates.content_status = 'published';
        updates.is_sandbox_curated = false;
      } else if (editedStatus === 'beta') {
        updates.content_status = 'published'; // Beta questions are typically published
        updates.is_sandbox_curated = true;
      } else if (editedStatus === 'inactive') {
        updates.content_status = 'draft';
        updates.is_sandbox_curated = false;
      }

      if (isDirected) {
        updates.template_if_directed = editedTemplate;
        updates.question_text = ''; // Clear universal text
        updates.character_count = editedTemplate.replace(/\[HOST\]/g, '').replace(/\[GUEST\]/g, '').length;
      } else {
        updates.question_text = editedQuestionText;
        updates.template_if_directed = null; // Clear directed template
        updates.character_count = editedQuestionText.length;
      }

      await onSave(updates);
      onClose();
    } catch (error) {
      console.error('Save failed:', error);
      alert('Failed to save changes');
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleType = () => {
    const newIsDirected = !isDirected;
    setIsDirected(newIsDirected);
    
    // If switching to directed and template is empty, suggest format
    if (newIsDirected && !editedTemplate) {
      setEditedTemplate('[HOST], ' + editedQuestionText);
    }
    // If switching to universal and question text is empty, strip tokens
    if (!newIsDirected && !editedQuestionText && editedTemplate) {
      setEditedQuestionText(editedTemplate.replace(/\[HOST\]/g, '').replace(/\[GUEST\]/g, '').trim());
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-white rounded-xl shadow-2xl w-full max-w-7xl h-[90vh] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-coral-50 to-purple-50">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Edit Question</h2>
              <p className="text-sm text-gray-600 mt-1">
                Refine with AI assistance
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Split Content */}
          <div className="flex flex-1 overflow-hidden">
            {/* LEFT: Question Editor */}
            <div className="w-1/2 border-r border-gray-200 overflow-y-auto p-6">
              <div className="space-y-6">
                {/* Question Type Toggle */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Question Type
                  </label>
                  <div className="flex gap-2">
                    <button
                      onClick={handleToggleType}
                      type="button"
                      className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all ${
                        !isDirected
                          ? 'bg-blue-500 text-white shadow-md'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      👥 Universal
                    </button>
                    <button
                      onClick={handleToggleType}
                      type="button"
                      className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all ${
                        isDirected
                          ? 'bg-purple-500 text-white shadow-md'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      🎯 Directed
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    {isDirected
                      ? 'Directed questions use [HOST] and [GUEST] tokens for personalization'
                      : 'Universal questions work for everyone without personalization'
                    }
                  </p>
                </div>

                {/* Status Toggle */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status
                  </label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditedStatus('live')}
                      type="button"
                      className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all ${
                        editedStatus === 'live'
                          ? 'bg-green-500 text-white shadow-md'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      Live
                    </button>
                    <button
                      onClick={() => setEditedStatus('beta')}
                      type="button"
                      className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all ${
                        editedStatus === 'beta'
                          ? 'bg-purple-500 text-white shadow-md'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      Beta
                    </button>
                    <button
                      onClick={() => setEditedStatus('inactive')}
                      type="button"
                      className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all ${
                        editedStatus === 'inactive'
                          ? 'bg-gray-600 text-white shadow-md'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      Inactive
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    {editedStatus === 'live' && 'Published and available in production FlipSession'}
                    {editedStatus === 'beta' && 'Sandbox-curated subset (shown to beta-status sessions)'}
                    {editedStatus === 'inactive' && 'Not published - saved as draft'}
                  </p>
                </div>

                {/* Question Text / Template */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {isDirected ? 'Template (use [HOST] and [GUEST])' : 'Question Text'}
                  </label>
                  <textarea
                    value={isDirected ? editedTemplate : editedQuestionText}
                    onChange={(e) => isDirected ? setEditedTemplate(e.target.value) : setEditedQuestionText(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 resize-none"
                    rows={4}
                    placeholder={isDirected ? '[HOST], what made you first trust [GUEST]?' : 'What values guide your important decisions?'}
                  />
                  <CharacterCountIndicator 
                    text={currentText}
                    isDirected={isDirected}
                  />
                </div>

                {/* Foundation & Vibe */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Foundation
                    </label>
                    <select
                      value={editedFoundation}
                      onChange={(e) => setEditedFoundation(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 capitalize"
                    >
                      {FOUNDATIONS.map(f => (
                        <option key={f} value={f}>
                          {f.replace('_', ' ')}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Vibe
                    </label>
                    <select
                      value={editedVibe}
                      onChange={(e) => setEditedVibe(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 capitalize"
                    >
                      {VIBE_OPTIONS.map(v => (
                        <option key={v} value={v}>{v}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* RELATIONSHIP STAGES - NEW COMPONENT */}
                <RelationshipStageSelector
                  selectedStages={editedRelationshipStages}
                  onChange={setEditedRelationshipStages}
                  label="Relationship Stages *"
                  helpText="Select all life stages where this question is relevant"
                />

                {/* Why It Matters */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Why It Matters (30-250 characters)
                  </label>
                  <textarea
                    value={editedWhyItMatters}
                    onChange={(e) => setEditedWhyItMatters(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 resize-none"
                    rows={3}
                    placeholder="Relationship coach insight about what this question reveals..."
                    maxLength={250}
                  />
                  <div className="flex justify-between mt-1">
                    <p className="text-xs text-gray-500">
                      Psychological depth with relationship coach voice
                    </p>
                    <p className={`text-xs ${
                      editedWhyItMatters.length < 30 ? 'text-red-500' :
                      editedWhyItMatters.length > 250 ? 'text-red-500' :
                      'text-gray-500'
                    }`}>
                      {editedWhyItMatters.length}/250
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: AI Chat */}
            <div className="w-1/2 flex flex-col bg-gradient-to-br from-purple-50 to-blue-50">
              {/* Chat Header */}
              <div className="px-6 py-4 border-b border-purple-200">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-600" />
                  <h3 className="font-semibold text-gray-900">AI Assistant</h3>
                </div>
                <p className="text-xs text-gray-600 mt-1">
                  Ask for improvements, suggestions, or rewrites
                </p>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {chatHistory.length === 0 && (
                  <div className="text-center text-gray-500 text-sm py-8">
                    <Sparkles className="w-8 h-8 mx-auto mb-2 text-purple-300" />
                    <p>Start a conversation to get AI suggestions</p>
                    <p className="text-xs mt-2">
                      Try: "Make this more engaging" or "Shorten to under 100 chars"
                    </p>
                  </div>
                )}

                {chatHistory.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg px-4 py-3 ${
                        msg.role === 'user'
                          ? 'bg-purple-600 text-white'
                          : 'bg-white text-gray-900 border border-purple-200'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                      {msg.suggestedQuestion && (
                        <div className="mt-2 pt-2 border-t border-purple-200">
                          <p className="text-xs font-medium text-purple-600 mb-1">
                            ✨ Applied to editor
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {isAIProcessing && (
                  <div className="flex justify-start">
                    <div className="bg-white text-gray-900 border border-purple-200 rounded-lg px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-purple-600 border-t-transparent"></div>
                        <span className="text-sm">Thinking...</span>
                      </div>
                    </div>
                  </div>
                )}

                <div ref={chatEndRef} />
              </div>

              {/* Chat Input */}
              <div className="p-4 border-t border-purple-200 bg-white">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
                    placeholder="Ask for improvements..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                    disabled={isAIProcessing}
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!userInput.trim() || isAIProcessing}
                    className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between bg-gray-50">
            <button
              onClick={handleReset}
              disabled={!hasChanges && chatHistory.length === 0}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <RotateCcw className="w-4 h-4" />
              Reset All
            </button>

            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!hasChanges || isSaving}
                className="flex items-center gap-2 px-4 py-2 bg-coral-500 hover:bg-coral-600 text-white rounded-lg text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save className="w-4 h-4" />
                {isSaving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
