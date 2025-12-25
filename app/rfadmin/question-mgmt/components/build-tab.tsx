// File: app/rfadmin/question-mgmt/components/build-tab.tsx
// Created: 2025-11-20
// Version: 1.0.5
// Last Version: 1.0.4
// RelationFlips™ - AI Question Generation Wizard
// CHANGES: Fixed Button import to match existing components/ui/Button.tsx

'use client';

import { useState } from 'react';
import { ParameterSelector } from './build/parameter-selector';
import { PromptEditor } from './build/prompt-editor';
import { ResultsPreview } from './build/results-preview';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';

type WizardStep = 'parameters' | 'prompt' | 'results';

interface GenerationParams {
  foundation: string;
  vibe: 'chill' | 'bold' | 'wild';
  life_stage: string;
  target_audience: string;
  player_number: string;
  count: number;
}

interface GeneratedQuestion {
  question_text: string;
  template_if_directed: string | null;
  directed: string | null;
  player_number: string;
  foundation: string;
  vibe: string;
  character_count: number;
  why_it_matters: string;
  book_recommendation: string;
  amazon_link: string;
  created: string;
  target_audience: string;
  life_stage: string;
}

interface GenerationResult {
  generation_id: string;
  questions: GeneratedQuestion[];
  metadata: {
    tokens_used: { input: number; output: number };
    cost_usd: number;
    response_time_ms: number;
    formulas_used: number;
    model: string;
  };
}

export function BuildTab() {
  const [currentStep, setCurrentStep] = useState<WizardStep>('parameters');
  const [parameters, setParameters] = useState<GenerationParams | null>(null);
  const [systemPrompt, setSystemPrompt] = useState<string>('');
  const [generationResult, setGenerationResult] = useState<GenerationResult | null>(null);

  const handleParametersComplete = (params: GenerationParams) => {
    setParameters(params);
    setCurrentStep('prompt');
  };

  const handlePromptComplete = (prompt: string) => {
    setSystemPrompt(prompt);
    setCurrentStep('results');
  };

  const handleGenerationComplete = (result: GenerationResult) => {
    setGenerationResult(result);
  };

  const handleBack = () => {
    if (currentStep === 'prompt') {
      setCurrentStep('parameters');
    } else if (currentStep === 'results') {
      setCurrentStep('prompt');
    }
  };

  const handleReset = () => {
    setCurrentStep('parameters');
    setParameters(null);
    setSystemPrompt('');
    setGenerationResult(null);
  };

  return (
    <div className="space-y-6">
      {/* Progress Indicator */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            AI Question Generator
          </h2>
          {currentStep !== 'parameters' && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleBack}
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Back
            </Button>
          )}
        </div>

        <div className="flex items-center gap-4">
          {/* Step 1 */}
          <div className="flex items-center gap-2">
            <div 
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                currentStep === 'parameters' 
                  ? 'text-white' 
                  : 'bg-gray-300 text-gray-600'
              }`}
              style={currentStep === 'parameters' ? { backgroundColor: '#ff6f61' } : {}}
            >
              1
            </div>
            <span className={`text-sm font-medium transition-colors ${
              currentStep === 'parameters' ? 'text-gray-900 font-semibold' : 'text-gray-500'
            }`}>
              Parameters
            </span>
          </div>

          <div className="flex-1 h-px bg-gray-300" />

          {/* Step 2 */}
          <div className="flex items-center gap-2">
            <div 
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                currentStep === 'prompt'
                  ? 'text-white'
                  : 'bg-gray-300 text-gray-600'
              }`}
              style={currentStep === 'prompt' ? { backgroundColor: '#ff6f61' } : {}}
            >
              2
            </div>
            <span className={`text-sm font-medium transition-colors ${
              currentStep === 'prompt' ? 'text-gray-900 font-semibold' : 'text-gray-500'
            }`}>
              Prompt
            </span>
          </div>

          <div className="flex-1 h-px bg-gray-300" />

          {/* Step 3 */}
          <div className="flex items-center gap-2">
            <div 
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                currentStep === 'results'
                  ? 'text-white'
                  : 'bg-gray-300 text-gray-600'
              }`}
              style={currentStep === 'results' ? { backgroundColor: '#ff6f61' } : {}}
            >
              3
            </div>
            <span className={`text-sm font-medium transition-colors ${
              currentStep === 'results' ? 'text-gray-900 font-semibold' : 'text-gray-500'
            }`}>
              Results
            </span>
          </div>
        </div>
      </div>

      {/* Step Content */}
      {currentStep === 'parameters' && (
        <ParameterSelector onComplete={handleParametersComplete} />
      )}

      {currentStep === 'prompt' && parameters && (
        <PromptEditor
          parameters={parameters}
          onComplete={handlePromptComplete}
        />
      )}

      {currentStep === 'results' && parameters && (
        <ResultsPreview
          parameters={parameters}
          systemPrompt={systemPrompt}
          onComplete={handleGenerationComplete}
          onReset={handleReset}
        />
      )}
    </div>
  );
}
