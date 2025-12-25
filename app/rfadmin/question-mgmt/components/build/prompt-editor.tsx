// File: app/rfadmin/question-mgmt/components/build/prompt-editor.tsx
// Created: 2024-12-25
// Version: 1.0.1
// Last Version: 1.0.0
// RelationFlips™ - System Prompt Editor
// CHANGES: Fixed Button import to match existing components/ui/Button.tsx

'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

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

const DEFAULT_PROMPT = `You are an expert relationship question writer for RelationFlips™.

Generate questions that:
- Sound like a friend at 2AM, NOT a therapist
- Invite storytelling and elaboration
- Are ≤150 characters (mobile-optimized)
- Use [HOST] and [GUEST] tokens for directed questions
- 70% universal, 30% directed questions

Output valid JSON array of objects only.`;

export function PromptEditor({ parameters, onComplete }: PromptEditorProps) {
  const [systemPrompt, setSystemPrompt] = useState(DEFAULT_PROMPT);

  const handleContinue = () => {
    onComplete(systemPrompt);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Step 2: Review System Prompt
        </h3>
        <p className="text-sm text-gray-600">
          Edit the AI instructions or use the default prompt
        </p>
      </div>

      {/* Parameter Summary */}
      <div className="grid grid-cols-3 gap-3 p-4 bg-gray-50 rounded-lg">
        <div>
          <span className="text-xs font-medium text-gray-500 uppercase">Foundation</span>
          <p className="text-sm font-semibold text-gray-900 capitalize mt-1">{parameters.foundation}</p>
        </div>
        <div>
          <span className="text-xs font-medium text-gray-500 uppercase">Vibe</span>
          <p className="text-sm font-semibold text-gray-900 capitalize mt-1">{parameters.vibe}</p>
        </div>
        <div>
          <span className="text-xs font-medium text-gray-500 uppercase">Count</span>
          <p className="text-sm font-semibold text-gray-900 capitalize mt-1">{parameters.count}</p>
        </div>
      </div>

      {/* Prompt Editor */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          System Prompt ({systemPrompt.length} characters)
        </label>
        <textarea
          value={systemPrompt}
          onChange={(e) => setSystemPrompt(e.target.value)}
          rows={15}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 font-mono text-sm"
        />
      </div>

      <div className="flex justify-between pt-4">
        <Button
          onClick={() => setSystemPrompt(DEFAULT_PROMPT)}
          variant="outline"
        >
          Reset to Default
        </Button>
        <Button
          onClick={handleContinue}
          variant="solid"
          color="coral"
          className="bg-coral-500 hover:bg-coral-600"
        >
          Generate Questions
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
