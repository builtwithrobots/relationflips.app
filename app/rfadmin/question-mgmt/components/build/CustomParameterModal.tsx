// File: app/rfadmin/question-mgmt/components/build/CustomParameterModal.tsx
// Created: 2024-12-26
// Version: 2.1.1
// Last Version: 2.1.0
// RelationFlips™ - Custom Parameter Creation Modal
// CHANGES: Fixed API payload structure for prompt-assistant endpoint

'use client';

import { useState } from 'react';
import { X, Sparkles, Heart, Users, AlertCircle, Lightbulb, Wand2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

// ============================================================================
// TYPES
// ============================================================================

interface CustomParameterModalProps {
  isOpen: boolean;
  onClose: () => void;
  parameterType: 'foundation' | 'life_stage' | 'target_audience';
  onSubmit: (value: string, description: string) => void;
}

// ============================================================================
// HELPER TEXT
// ============================================================================

const HELPER_TEXT = {
  foundation: {
    title: 'Create Custom Foundation',
    icon: Sparkles,
    iconColor: 'bg-coral-500',
    nameLabel: 'Foundation Name',
    namePlaceholder: 'e.g., Spiritual Growth, Adventure, Creativity',
    descriptionLabel: 'What does this foundation explore?',
    descriptionPlaceholder: 'Describe what questions about this foundation should explore. Be specific to help AI generate relevant questions.',
    examples: [
      'Spiritual Growth → Exploring faith, values, meaning, and transcendence',
      'Adventure → Shared experiences, spontaneity, and trying new things together',
      'Creativity → Artistic expression, innovation, and collaborative creation'
    ]
  },
  life_stage: {
    title: 'Create Custom Life Stage',
    icon: Heart,
    iconColor: 'bg-pink-500',
    nameLabel: 'Life Stage Name',
    namePlaceholder: 'e.g., New Parents',
    descriptionLabel: 'What defines this life stage?',
    descriptionPlaceholder: 'Describe the unique challenges, transitions, or experiences of this life stage.',
    examples: [
      'New Parents → Navigating parenthood together, balancing responsibilities and partnership'
    ]
  },
  target_audience: {
    title: 'Create Custom Target Audience',
    icon: Users,
    iconColor: 'bg-teal-500',
    nameLabel: 'Audience Name',
    namePlaceholder: 'e.g., Long Distance',
    descriptionLabel: 'What are this audience\'s unique dynamics?',
    descriptionPlaceholder: 'Describe the specific relationship context and dynamics for this audience.',
    examples: [
      'Long Distance → Managing separation, communication across distance, maintaining connection'
    ]
  }
};

// ============================================================================
// COMPONENT
// ============================================================================

export function CustomParameterModal({
  isOpen,
  onClose,
  parameterType,
  onSubmit
}: CustomParameterModalProps) {
  const [value, setValue] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState('');

  const helper = HELPER_TEXT[parameterType];
  const IconComponent = helper.icon;

  // Get AI help for description
  const handleGetAIHelp = async () => {
    if (!value.trim()) {
      setError('Please enter a parameter name first');
      return;
    }

    setAiLoading(true);
    setError('');

    try {
      const userMessage = `I'm creating a custom ${parameterType.replace('_', ' ')} parameter called "${value}" for a relationship question generator.

${description ? `I've started describing it: "${description}"` : ''}

Please help me write a clear, specific description (2-3 sentences, under 200 characters) that explains:
- What topics this ${parameterType.replace('_', ' ')} explores
- What relationship dynamics or experiences it addresses
- What makes it unique or important

Keep it concise and actionable for AI question generation.`;

      const response = await fetch('/api/admin/prompt-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userMessage: userMessage,
          currentPrompt: '',
          parameters: {
            foundation: parameterType === 'foundation' ? value : 'trust',
            vibe: 'chill',
            life_stage: parameterType === 'life_stage' ? value : 'universal',
            target_audience: parameterType === 'target_audience' ? value : 'social',
            player_number: 'both',
            count: 10
          },
          conversationHistory: []
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'AI assistance failed');
      }

      const data = await response.json();
      
      // Extract just the description from the response
      // The AI will provide a helpful description we can use directly
      setAiSuggestion(data.response || '');
      
    } catch (error: any) {
      console.error('[AI Help] Error:', error);
      setError(error.message || 'AI help unavailable. Please try again.');
    } finally {
      setAiLoading(false);
    }
  };

  // Apply AI suggestion
  const handleApplySuggestion = () => {
    setDescription(aiSuggestion);
    setAiSuggestion('');
  };

  // Dismiss AI suggestion
  const handleDismissSuggestion = () => {
    setAiSuggestion('');
  };

  const handleSubmit = () => {
    // Validation
    if (!value.trim()) {
      setError('Please enter a name');
      return;
    }

    if (value.length < 2) {
      setError('Name must be at least 2 characters');
      return;
    }

    if (value.length > 22) {
      setError('Name must be 22 characters or less');
      return;
    }

    if (description.length > 500) {
      setError('Description must be 500 characters or less');
      return;
    }

    // Submit
    onSubmit(value.trim(), description.trim());
    
    // Reset form
    setValue('');
    setDescription('');
    setError('');
    setAiSuggestion('');
  };

  const handleCancel = () => {
    setValue('');
    setDescription('');
    setError('');
    setAiSuggestion('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b bg-gradient-to-r from-coral-50 to-peach-50">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full ${helper.iconColor} flex items-center justify-center`}>
              <IconComponent className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">{helper.title}</h3>
              <p className="text-sm text-gray-600">Customize your question generation</p>
            </div>
          </div>
          <button
            onClick={handleCancel}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Name Input */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {helper.nameLabel}
              <span className="text-coral-500 ml-1">*</span>
            </label>
            <input
              type="text"
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                setError('');
              }}
              placeholder={helper.namePlaceholder}
              maxLength={22}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-coral-500 transition-all"
            />
            <p className="text-xs text-gray-500 mt-1">
              {value.length}/22 characters (max length for card display)
            </p>
          </div>

          {/* Description Input */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-semibold text-gray-700">
                {helper.descriptionLabel}
                <span className="text-gray-400 ml-1 font-normal">(Optional but recommended)</span>
              </label>
              <Button
                variant="outline"
                onClick={handleGetAIHelp}
                disabled={aiLoading || !value.trim()}
                className="text-xs"
              >
                {aiLoading ? (
                  <>
                    <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                    Getting AI Help...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-3 h-3 mr-1" />
                    Get AI Help
                  </>
                )}
              </Button>
            </div>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={helper.descriptionPlaceholder}
              rows={4}
              maxLength={500}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-coral-500 transition-all resize-none"
            />
            <p className="text-xs text-gray-500 mt-1">
              {description.length}/500 characters
            </p>
          </div>

          {/* AI Suggestion */}
          {aiSuggestion && (
            <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-4">
              <div className="flex items-start gap-3 mb-3">
                <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-purple-900 mb-2">AI Suggestion:</h4>
                  <p className="text-sm text-purple-800">{aiSuggestion}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="solid"
                  onClick={handleApplySuggestion}
                  className="text-xs bg-purple-600 hover:bg-purple-700"
                >
                  Use This Description
                </Button>
                <Button
                  variant="outline"
                  onClick={handleDismissSuggestion}
                  className="text-xs"
                >
                  Dismiss
                </Button>
              </div>
            </div>
          )}

          {/* Examples Section */}
          <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-2">
              <Lightbulb className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-blue-900 mb-2">
                  {helper.examples.length === 1 ? 'Example:' : 'Examples:'}
                </h4>
                <ul className="space-y-2">
                  {helper.examples.map((example, idx) => (
                    <li key={idx} className="text-sm text-blue-800">
                      • {example}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-800">{error}</p>
              </div>
            </div>
          )}

          {/* Info Box */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <p className="text-xs text-gray-600">
              💡 <strong>Tip:</strong> The more specific your description, the better AI can generate 
              relevant questions. Include what topics, dynamics, or experiences this parameter should explore.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t bg-gray-50">
          <Button
            variant="outline"
            onClick={handleCancel}
          >
            Cancel
          </Button>
          <Button
            variant="solid"
            color="coral"
            onClick={handleSubmit}
            disabled={!value.trim() || value.length < 2}
            className="bg-coral-500 hover:bg-coral-600"
          >
            Preview & Confirm →
          </Button>
        </div>
      </div>
    </div>
  );
}
