// File: app/rfadmin/question-mgmt/components/build/results-preview.tsx
// Created: 2024-12-25
// Version: 1.0.1
// Last Version: 1.0.0
// RelationFlips™ - Question Generation Results
// CHANGES: Fixed Button import to match existing components/ui/Button.tsx

'use client';

import { useState, useEffect } from 'react';
import { Loader2, CheckCircle, RefreshCw, Download } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface ResultsPreviewProps {
  parameters: {
    foundation: string;
    vibe: 'chill' | 'bold' | 'wild';
    life_stage: string;
    target_audience: string;
    player_number: string;
    count: number;
  };
  systemPrompt: string;
  onComplete: (result: any) => void;
  onReset: () => void;
}

interface GeneratedQuestion {
  question_text: string;
  template_if_directed: string | null;
  directed: string | null;
  foundation: string;
  vibe: string;
  character_count: number;
  why_it_matters: string;
  book_recommendation: string;
  life_stage: string;
}

export function ResultsPreview({ parameters, systemPrompt, onComplete, onReset }: ResultsPreviewProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [questions, setQuestions] = useState<GeneratedQuestion[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [error, setError] = useState<string | null>(null);
  const [metadata, setMetadata] = useState<any>(null);

  useEffect(() => {
    generateQuestions();
  }, []);

  const generateQuestions = async () => {
    setIsGenerating(true);
    setError(null);

    try {
      const response = await fetch('/api/admin/questions/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...parameters,
          custom_system_prompt: systemPrompt
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Generation failed');
      }

      const data = await response.json();
      setQuestions(data.questions);
      setMetadata(data.metadata);
      setSelectedIds(new Set(data.questions.map((_: any, i: number) => i)));
      onComplete(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveSelected = async () => {
    // Implement save logic here
    alert(`Would save ${selectedIds.size} questions to database`);
  };

  const toggleQuestion = (index: number) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(index)) {
      newSelected.delete(index);
    } else {
      newSelected.add(index);
    }
    setSelectedIds(newSelected);
  };

  if (isGenerating) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
        <Loader2 className="w-12 h-12 animate-spin text-coral-500 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Generating {parameters.count} Questions...
        </h3>
        <p className="text-sm text-gray-600">
          Claude Sonnet 4 is creating psychology-backed questions
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-xl border border-red-200 p-12 text-center">
        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">❌</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Generation Failed
        </h3>
        <p className="text-sm text-red-600 mb-4">{error}</p>
        <div className="flex gap-3 justify-center">
          <Button onClick={generateQuestions} variant="outline">
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry
          </Button>
          <Button onClick={onReset} variant="outline">
            Start Over
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Success Header */}
      <div className="bg-white rounded-xl border border-green-200 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Generated {questions.length} Questions
              </h3>
              <p className="text-sm text-gray-600">
                {selectedIds.size} selected • Cost: ${metadata?.cost_usd?.toFixed(4) || '0.00'}
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button onClick={generateQuestions} variant="outline" size="sm">
              <RefreshCw className="w-4 h-4 mr-2" />
              Regenerate
            </Button>
            <Button onClick={onReset} variant="outline" size="sm">
              Start Over
            </Button>
          </div>
        </div>
      </div>

      {/* Questions Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="w-12 px-6 py-3">
                  <input
                    type="checkbox"
                    checked={selectedIds.size === questions.length}
                    onChange={() => {
                      if (selectedIds.size === questions.length) {
                        setSelectedIds(new Set());
                      } else {
                        setSelectedIds(new Set(questions.map((_, i) => i)));
                      }
                    }}
                    className="h-4 w-4 rounded border-gray-300"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Question
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Chars
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {questions.map((q, index) => (
                <tr
                  key={index}
                  className={selectedIds.has(index) ? 'bg-coral-50' : 'hover:bg-gray-50'}
                >
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedIds.has(index)}
                      onChange={() => toggleQuestion(index)}
                      className="h-4 w-4 rounded border-gray-300"
                    />
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {q.question_text || q.template_if_directed}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      q.directed === 'true' 
                        ? 'bg-purple-100 text-purple-700' 
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {q.directed === 'true' ? 'Directed' : 'Universal'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-sm font-medium ${
                      q.character_count <= 100 ? 'text-green-600' :
                      q.character_count <= 150 ? 'text-amber-600' :
                      'text-red-600'
                    }`}>
                      {q.character_count}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center bg-white rounded-xl border border-gray-200 p-6">
        <p className="text-sm text-gray-600">
          {selectedIds.size} of {questions.length} questions selected
        </p>
        <div className="flex gap-3">
          <Button
            onClick={handleSaveSelected}
            disabled={selectedIds.size === 0}
            variant="solid"
            color="coral"
            className="bg-coral-500 hover:bg-coral-600"
          >
            <Download className="w-4 h-4 mr-2" />
            Save {selectedIds.size} to Database
          </Button>
        </div>
      </div>
    </div>
  );
}
