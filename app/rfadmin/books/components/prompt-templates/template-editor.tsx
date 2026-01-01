// File: app/rfadmin/books/components/prompt-templates/template-editor.tsx
// Created: 2026-01-01
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Book Prompt Template Editor with AI Assistant
// CHANGES: Initial creation - emulates questions prompt-editor pattern

'use client';

import { useState, useEffect, useRef } from 'react';
import { Save, Download, Copy, Check, X, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TemplateSelector } from './template-selector';
import { AIAssistantPanel } from './ai-assistant-panel';

interface TemplateEditorProps {
  foundation: string;
  vibeLevel: 'chill' | 'bold' | 'wild';
  onComplete: (prompt: string) => void;
}

interface BookPromptTemplate {
  id: string;
  name: string;
  description: string | null;
  system_prompt: string;
  foundation: string;
  vibe_level: string;
  is_public: boolean;
  created_at: string;
}

export function TemplateEditor({ foundation, vibeLevel, onComplete }: TemplateEditorProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<BookPromptTemplate | null>(null);
  const [systemPrompt, setSystemPrompt] = useState<string>('');
  const [showAssistant, setShowAssistant] = useState(false);
  const [showCopied, setShowCopied] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [saveTemplateName, setSaveTemplateName] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [suggestedPrompt, setSuggestedPrompt] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleTemplateChange = (template: BookPromptTemplate | null) => {
    setSelectedTemplate(template);
    if (template) {
      setSystemPrompt(template.system_prompt);
      setSuggestedPrompt(null);
    }
  };

  const handleCopyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(systemPrompt);
      setShowCopied(true);
      setTimeout(() => setShowCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleExportTxt = () => {
    const content = `=== RelationFlips Book Search Prompt ===

Foundation: ${foundation}
Vibe: ${vibeLevel}

=====================================

SYSTEM PROMPT:

${systemPrompt}

=====================================

Generated: ${new Date().toLocaleString()}
`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `book-prompt-${foundation}-${vibeLevel}-${Date.now()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSaveTemplate = async () => {
    if (!saveTemplateName.trim() || !systemPrompt.trim()) return;

    setIsSaving(true);
    try {
      const response = await fetch('/api/admin/book-prompts/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: saveTemplateName.trim(),
          system_prompt: systemPrompt,
          foundation: foundation,
          vibe_level: vibeLevel,
          is_public: true
        })
      });

      if (!response.ok) throw new Error('Failed to save template');

      setShowSaveModal(false);
      setSaveTemplateName('');
      alert('Template saved successfully!');
    } catch (error) {
      console.error('Failed to save template:', error);
      alert('Failed to save template. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleApplySuggestion = () => {
    if (suggestedPrompt) {
      setSystemPrompt(suggestedPrompt);
      setSuggestedPrompt(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Book Search Prompt Builder</h3>
            <p className="text-sm text-gray-600 mt-1">
              {showAssistant 
                ? 'Work with AI to craft your perfect book search prompt' 
                : 'Edit your search prompt or get AI help'}
            </p>
          </div>
          {showAssistant ? (
            <Button
              variant="solid"
              color="coral"
              onClick={() => setShowAssistant(false)}
              className="bg-coral-500 hover:bg-coral-600"
            >
              Hide AI Help
            </Button>
          ) : (
            <Button
              variant="outline"
              onClick={() => setShowAssistant(true)}
            >
              Get AI Help
            </Button>
          )}
        </div>

        {/* Parameter Summary */}
        <div className="grid grid-cols-2 gap-3 p-4 bg-gray-50 rounded-lg">
          <div>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Foundation</span>
            <p className="text-sm font-semibold text-gray-900 capitalize mt-1">{foundation.replace(/_/g, ' ')}</p>
          </div>
          <div>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Vibe</span>
            <p className="text-sm font-semibold text-gray-900 capitalize mt-1">{vibeLevel}</p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className={`grid ${showAssistant ? 'grid-cols-2' : 'grid-cols-1'} gap-6`}>
        
        {/* LEFT: Prompt Editor */}
        <div className={`${showAssistant ? 'bg-white border-2 border-gray-300 rounded-xl overflow-hidden flex flex-col h-[700px]' : 'space-y-4'}`}>
          {/* Template Selector */}
          <div className={showAssistant ? 'p-4 border-b bg-gray-50' : ''}>
            <TemplateSelector
              foundation={foundation}
              vibeLevel={vibeLevel}
              onTemplateChange={handleTemplateChange}
            />
          </div>

          {/* System Prompt Textarea */}
          <div className={showAssistant ? 'flex-1 flex flex-col p-4 overflow-hidden' : ''}>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Book Search Prompt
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
              placeholder="Your book search prompt will appear here..."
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

          {/* Use Prompt Button */}
          <div className={`flex justify-end ${showAssistant ? 'p-4 border-t bg-gray-50' : 'pt-4'}`}>
            <Button
              onClick={() => onComplete(systemPrompt)}
              disabled={!systemPrompt.trim()}
              size="lg"
              className="bg-coral-500 hover:bg-coral-600"
            >
              Use This Prompt
            </Button>
          </div>
        </div>

        {/* RIGHT: AI Assistant Chat */}
        {showAssistant && (
          <AIAssistantPanel
            currentPrompt={systemPrompt}
            context={{
              foundation,
              vibeLevel,
              type: 'book_search'
            }}
            onSuggestedPrompt={setSuggestedPrompt}
          />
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
    </div>
  );
}
