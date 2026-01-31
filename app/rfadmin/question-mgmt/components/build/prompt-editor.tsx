// File: app/rfadmin/question-mgmt/components/build/prompt-editor.tsx
// Created: 2025-11-20
// Version: 3.3.0
// Last Version: 3.2.1
// RelationFlips™ - AI Question Generation Prompt Editor with AI Assistant
// CHANGES v3.3.0: Added "Set as Default" button with star icon + allow deletion of all templates (including default with warning)
// CHANGES v3.2.1: Disable delete button for default templates + show "(Default)" label in dropdown
// CHANGES v3.2.0: Added delete template functionality with trash icon and confirmation modal
// CHANGES v3.1.0: Fixed Save button - now uses admin API route instead of direct DB insert with anon key

'use client';

import { useState, useEffect, useRef } from 'react';
import {
  Save,
  Download,
  Copy,
  Check,
  Bot,
  Send,
  Sparkles,
  ChevronRight,
  X,
  AlertCircle,
  Lightbulb,
  Trash2,
  Star
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// ============================================================================
// TYPES
// ============================================================================

interface PromptEditorProps {
  parameters: {
    foundation: string;
    vibe: 'chill' | 'bold' | 'wild';
    life_stage: string;
    target_audience: string;
    player_number: string;
    count: number;
  };
  onComplete: (prompt: string) => void;
}

interface PromptTemplate {
  id: string;
  name: string;
  description: string | null;
  system_prompt: string;
  life_stage: string | null;
  is_public: boolean;
  is_default: boolean;
  created_at: string;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export function PromptEditor({ parameters, onComplete }: PromptEditorProps) {
  // Prompt state
  const [templates, setTemplates] = useState<PromptTemplate[]>([]);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('');
  const [systemPrompt, setSystemPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  // AI Assistant state
  const [showAssistant, setShowAssistant] = useState(false);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [suggestedPrompt, setSuggestedPrompt] = useState<string | null>(null);
  
  // UI state
  const [showCopied, setShowCopied] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [saveTemplateName, setSaveTemplateName] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [templateToDelete, setTemplateToDelete] = useState<string>('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Refs
  const chatEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // ============================================================================
  // EFFECTS
  // ============================================================================

  useEffect(() => {
    loadTemplates();
  }, []);

  // Auto-scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isThinking]);

  // ============================================================================
  // TEMPLATE MANAGEMENT
  // ============================================================================

  const loadTemplates = async () => {
    setIsLoading(true);
    try {
      const { data: prompts, error } = await supabase
        .from('prompt_templates')
        .select('*')
        .eq('is_public', true)
        .order('created_at', { ascending: false });

      if (error) throw error;

      setTemplates(prompts || []);
      
      // Auto-select first available template
      if (prompts && prompts.length > 0) {
        setSelectedTemplateId(prompts[0].id);
        setSystemPrompt(prompts[0].system_prompt);
      }
    } catch (error) {
      console.error('Failed to load templates:', error);
      setTemplates([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTemplateChange = (templateId: string) => {
    setSelectedTemplateId(templateId);
    const template = templates.find(t => t.id === templateId);
    if (template) {
      setSystemPrompt(template.system_prompt);
      // Clear suggested prompt when switching templates
      setSuggestedPrompt(null);
    }
  };

  const handleSaveTemplate = async () => {
    if (!saveTemplateName.trim() || !systemPrompt.trim()) return;

    setIsSaving(true);
    try {
      // Default user prompt template
      const defaultUserPrompt = `Generate {count} {vibe} questions for the {foundation} foundation.

Target audience: {target_audience}
Life stage: {life_stage}
Player number: {player_number}

Create engaging, psychology-backed questions that match the {vibe} vibe intensity.`;

      // Use admin API route instead of direct database insert
      const response = await fetch('/api/admin/questions/prompts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: saveTemplateName.trim(),
          system_prompt: systemPrompt,
          user_prompt_template: defaultUserPrompt,
          life_stage: parameters.life_stage,
          is_public: true,
          is_default: false
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to save template');
      }

      await loadTemplates();
      setShowSaveModal(false);
      setSaveTemplateName('');
      alert('Template saved successfully!');
    } catch (error: any) {
      console.error('Failed to save template:', error);
      alert(`Failed to save template: ${error.message}`);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteTemplate = async () => {
    if (!templateToDelete) return;

    setIsDeleting(true);
    try {
      const response = await fetch(`/api/admin/questions/prompts?id=${templateToDelete}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to delete template');
      }

      const result = await response.json();

      // Reload templates and select first one if current was deleted
      await loadTemplates();
      setShowDeleteModal(false);
      setTemplateToDelete('');
      alert(result.message || 'Template deleted successfully!');
    } catch (error: any) {
      console.error('Failed to delete template:', error);
      alert(`Failed to delete template: ${error.message}`);
    } finally {
      setIsDeleting(false);
    }
  };

  const confirmDeleteTemplate = (templateId: string) => {
    setTemplateToDelete(templateId);
    setShowDeleteModal(true);
  };

  const handleSetAsDefault = async (templateId: string) => {
    if (!templateId) return;

    try {
      const response = await fetch('/api/admin/questions/prompts', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: templateId,
          is_default: true
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to set template as default');
      }

      // Reload templates to reflect the change
      await loadTemplates();
      alert('Template set as default successfully!');
    } catch (error: any) {
      console.error('Failed to set template as default:', error);
      alert(`Failed to set template as default: ${error.message}`);
    }
  };

  // ============================================================================
  // EXPORT FUNCTIONS
  // ============================================================================

  const formatPromptExport = () => {
    return `=== RelationFlips Question Generation Prompt ===

GENERATION PARAMETERS:
- Foundation: ${parameters.foundation}
- Vibe: ${parameters.vibe}
- Life Stage: ${parameters.life_stage}
- Target Audience: ${parameters.target_audience}
- Player Number: ${parameters.player_number}
- Question Count: ${parameters.count}

=====================================

SYSTEM PROMPT:

${systemPrompt}

=====================================

Generated: ${new Date().toLocaleString()}
`;
  };

  const handleCopyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(formatPromptExport());
      setShowCopied(true);
      setTimeout(() => setShowCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleExportTxt = () => {
    const content = formatPromptExport();
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `relationflips-prompt-${parameters.foundation}-${parameters.vibe}-${Date.now()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // ============================================================================
  // AI ASSISTANT FUNCTIONS
  // ============================================================================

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
      const response = await fetch('/api/admin/prompt-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userMessage: newUserMessage.content,
          currentPrompt: systemPrompt,
          parameters,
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
        setSuggestedPrompt(data.extractedPrompt);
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

  const handleApplySuggestion = () => {
    if (suggestedPrompt) {
      setSystemPrompt(suggestedPrompt);
      setSuggestedPrompt(null);
      
      // Add confirmation message to chat
      const confirmMessage: ChatMessage = {
        role: 'assistant',
        content: '✓ Applied! Your prompt has been updated. Feel free to ask me to refine it further.',
        timestamp: new Date()
      };
      setChatHistory(prev => [...prev, confirmMessage]);
    }
  };

  const handleStartAssistant = () => {
    setShowAssistant(true);
    
    // Add welcome message if chat is empty
    if (chatHistory.length === 0) {
      const welcomeMessage: ChatMessage = {
        role: 'assistant',
        content: `Hi! I'm here to help you create the perfect prompt for generating ${parameters.foundation} questions at the ${parameters.vibe} vibe level for ${parameters.life_stage} relationships.\n\nHow can I help? You can ask me to:\n• Create a prompt from scratch\n• Refine the current prompt\n• Adjust the tone or focus\n• Add specific requirements\n• Explain best practices`,
        timestamp: new Date()
      };
      setChatHistory([welcomeMessage]);
    }
  };

  // ============================================================================
  // RENDER
  // ============================================================================

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-coral-500 mx-auto mb-4"></div>
          <p className="text-sm text-gray-600">Loading templates...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with AI Assistant Toggle */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Step 2: Prompt Editor</h3>
            <p className="text-sm text-gray-600 mt-1">
              {showAssistant 
                ? 'Work with AI to craft your perfect prompt' 
                : 'Edit your system prompt or get AI help'}
            </p>
          </div>
          {showAssistant ? (
            <Button
              variant="solid"
              color="coral"
              onClick={() => setShowAssistant(false)}
              className="bg-coral-500 hover:bg-coral-600"
            >
              <Bot className="w-4 h-4 mr-2" />
              Hide AI Help
            </Button>
          ) : (
            <Button
              variant="outline"
              onClick={handleStartAssistant}
            >
              <Bot className="w-4 h-4 mr-2" />
              Get AI Help
            </Button>
          )}
        </div>

        {/* Parameter Summary */}
        <div className="grid grid-cols-3 gap-3 p-4 bg-gray-50 rounded-lg">
          <div>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Foundation</span>
            <p className="text-sm font-semibold text-gray-900 capitalize mt-1">{parameters.foundation}</p>
          </div>
          <div>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Vibe</span>
            <p className="text-sm font-semibold text-gray-900 capitalize mt-1">{parameters.vibe}</p>
          </div>
          <div>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Life Stage</span>
            <p className="text-sm font-semibold text-gray-900 capitalize mt-1">{parameters.life_stage}</p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className={`grid ${showAssistant ? 'grid-cols-2' : 'grid-cols-1'} gap-6`}>
        
        {/* LEFT: Prompt Editor */}
        <div className={`${showAssistant ? 'bg-white border-2 border-gray-300 rounded-xl overflow-hidden flex flex-col h-[700px]' : 'space-y-4'}`}>
          {/* Template Selector */}
          {templates.length > 0 && (
            <div className={showAssistant ? 'p-4 border-b bg-gray-50' : ''}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Load Template
              </label>
              <div className="flex gap-2">
                <select
                  value={selectedTemplateId}
                  onChange={(e) => handleTemplateChange(e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-coral-500"
                >
                  {templates.map(template => (
                    <option key={template.id} value={template.id}>
                      {template.name}{template.is_default ? ' (Default)' : ''}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => handleSetAsDefault(selectedTemplateId)}
                  disabled={!selectedTemplateId || templates.find(t => t.id === selectedTemplateId)?.is_default}
                  className={`px-3 py-2 border rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                    templates.find(t => t.id === selectedTemplateId)?.is_default
                      ? 'border-yellow-400 bg-yellow-50 text-yellow-600'
                      : 'border-gray-300 hover:bg-yellow-50 text-gray-600 hover:text-yellow-600'
                  }`}
                  title={templates.find(t => t.id === selectedTemplateId)?.is_default ? "Already set as default" : "Set as default template"}
                >
                  <Star className={`w-4 h-4 ${templates.find(t => t.id === selectedTemplateId)?.is_default ? 'fill-yellow-400' : ''}`} />
                </button>
                <button
                  onClick={() => confirmDeleteTemplate(selectedTemplateId)}
                  disabled={!selectedTemplateId}
                  className="px-3 py-2 border border-red-300 rounded-lg hover:bg-red-50 text-red-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  title="Delete template"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* System Prompt Textarea */}
          <div className={showAssistant ? 'flex-1 flex flex-col p-4 overflow-hidden' : ''}>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">
                System Prompt
                <span className="ml-2 text-xs text-gray-500">
                  ({systemPrompt.length} characters)
                </span>
              </label>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopyToClipboard}
                  disabled={!systemPrompt.trim()}
                >
                  {showCopied ? (
                    <>
                      <Check className="w-4 h-4 mr-1 text-green-600" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-1" />
                      Copy
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleExportTxt}
                  disabled={!systemPrompt.trim()}
                >
                  <Download className="w-4 h-4 mr-1" />
                  Export
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowSaveModal(true)}
                  disabled={!systemPrompt.trim()}
                >
                  <Save className="w-4 h-4 mr-1" />
                  Save
                </Button>
              </div>
            </div>
            <textarea
              ref={textareaRef}
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              rows={showAssistant ? 20 : 16}
              className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-coral-500 font-mono text-sm resize-none ${showAssistant ? 'flex-1' : ''}`}
              placeholder="Your system prompt will appear here..."
            />
          </div>

          {/* Suggested Prompt Banner */}
          {suggestedPrompt && (
            <div className={`bg-blue-50 border-2 border-blue-300 rounded-lg animate-pulse ${showAssistant ? 'mx-4' : 'p-4'}`}>
              <div className="flex items-start justify-between gap-4 p-4">
                <div className="flex items-start gap-3 flex-1">
                  <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-blue-900 mb-1">
                      Claude created an updated prompt for you!
                    </p>
                    <p className="text-xs text-blue-700">
                      Click "Apply Changes" to use it, or keep chatting to refine further.
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={handleApplySuggestion}
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <Check className="w-4 h-4 mr-1" />
                    Apply Changes
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setSuggestedPrompt(null)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Continue Button */}
          <div className={`flex justify-end ${showAssistant ? 'p-4 border-t bg-gray-50' : 'pt-4'}`}>
            <Button
              onClick={() => onComplete(systemPrompt)}
              disabled={!systemPrompt.trim()}
              size="lg"
              className="bg-coral-500 hover:bg-coral-600"
            >
              Continue & Generate
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>

        {/* RIGHT: AI Assistant Chat */}
        {showAssistant && (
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
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowAssistant(false)}
              >
                <X className="w-4 h-4" />
              </Button>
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
                💡 Try: "Make this more casual" or "Add focus on gratitude"
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Save Template Modal */}
      {showSaveModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Save as Template</h3>
            <input
              type="text"
              value={saveTemplateName}
              onChange={(e) => setSaveTemplateName(e.target.value)}
              placeholder="Enter template name..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 mb-4"
              autoFocus
            />
            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setShowSaveModal(false);
                  setSaveTemplateName('');
                }}
                disabled={isSaving}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSaveTemplate}
                disabled={!saveTemplateName.trim() || isSaving}
                className="bg-coral-500 hover:bg-coral-600"
              >
                {isSaving ? 'Saving...' : 'Save Template'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Template Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <div className="flex items-start gap-3 mb-4">
              <div className="flex-shrink-0 w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Delete Template</h3>
                <p className="text-sm text-gray-600">
                  Are you sure you want to delete "<strong>{templates.find(t => t.id === templateToDelete)?.name}</strong>"?
                  {templates.find(t => t.id === templateToDelete)?.is_default && (
                    <span className="block mt-2 text-red-600 font-semibold">
                      ⚠️ This is your default template! You'll need to set a new default after deletion.
                    </span>
                  )}
                </p>
                <p className="text-sm text-gray-500 mt-2">This action cannot be undone.</p>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setShowDeleteModal(false);
                  setTemplateToDelete('');
                }}
                disabled={isDeleting}
              >
                Cancel
              </Button>
              <Button
                onClick={handleDeleteTemplate}
                disabled={isDeleting}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                {isDeleting ? 'Deleting...' : 'Delete Template'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
