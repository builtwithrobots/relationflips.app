// File: app/rfadmin/books/components/shared/prompt-starters-manager.tsx
// Created: 2026-01-01
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Prompt Starters Management Component
// CHANGES: Initial extraction from build-ai-tab.tsx

'use client';

import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronRight, Plus, X, Save } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface PromptStarter {
  id: string;
  category: 'Search' | 'Analyze' | 'Database';
  label: string;
  prompt: string;
  sort_order: number;
}

interface PromptStartersManagerProps {
  onSelectPrompt: (prompt: string) => void;
}

export function PromptStartersManager({ onSelectPrompt }: PromptStartersManagerProps) {
  const [promptsExpanded, setPromptsExpanded] = useState(false);
  const [prompts, setPrompts] = useState<PromptStarter[]>([]);
  const [showAddPrompt, setShowAddPrompt] = useState(false);
  const [newPrompt, setNewPrompt] = useState({ category: 'Search' as const, label: '', prompt: '' });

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

  const searchPrompts = prompts.filter(p => p.category === 'Search');
  const analyzePrompts = prompts.filter(p => p.category === 'Analyze');
  const databasePrompts = prompts.filter(p => p.category === 'Database');

  return (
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
                    onClick={() => onSelectPrompt(prompt.prompt)}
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
                    onClick={() => onSelectPrompt(prompt.prompt)}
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
                    onClick={() => onSelectPrompt(prompt.prompt)}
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
  );
}
