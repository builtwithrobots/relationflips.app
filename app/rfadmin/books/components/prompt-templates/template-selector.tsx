// File: app/rfadmin/books/components/prompt-templates/template-selector.tsx
// Created: 2026-01-01
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Book Prompt Template Selector
// CHANGES: Initial creation

'use client';

import { useState, useEffect } from 'react';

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

interface TemplateSelectorProps {
  foundation: string;
  vibeLevel: string;
  onTemplateChange: (template: BookPromptTemplate | null) => void;
}

export function TemplateSelector({ foundation, vibeLevel, onTemplateChange }: TemplateSelectorProps) {
  const [templates, setTemplates] = useState<BookPromptTemplate[]>([]);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadTemplates();
  }, [foundation, vibeLevel]);

  const loadTemplates = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/admin/book-prompts/list?foundation=${foundation}&vibe_level=${vibeLevel}`);
      const data = await response.json();
      
      const matchedTemplates = data.templates || [];
      setTemplates(matchedTemplates);
      
      // Auto-select first matching template
      if (matchedTemplates.length > 0) {
        setSelectedTemplateId(matchedTemplates[0].id);
        onTemplateChange(matchedTemplates[0]);
      } else {
        setSelectedTemplateId('');
        onTemplateChange(null);
      }
    } catch (error) {
      console.error('Failed to load templates:', error);
      setTemplates([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (templateId: string) => {
    setSelectedTemplateId(templateId);
    const template = templates.find(t => t.id === templateId);
    onTemplateChange(template || null);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-4">
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-coral-500"></div>
      </div>
    );
  }

  if (templates.length === 0) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-sm text-yellow-800">
          No templates found for {foundation} × {vibeLevel}. Create one using AI assistance or start from scratch.
        </p>
      </div>
    );
  }

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Load Template ({templates.length} available)
      </label>
      <select
        value={selectedTemplateId}
        onChange={(e) => handleChange(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-coral-500"
      >
        {templates.map(template => (
          <option key={template.id} value={template.id}>
            {template.name}
            {template.description && ` - ${template.description}`}
          </option>
        ))}
      </select>
    </div>
  );
}
