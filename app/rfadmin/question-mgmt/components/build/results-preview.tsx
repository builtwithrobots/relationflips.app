// File: app/rfadmin/question-mgmt/components/build/results-preview.tsx
// Created: 2025-11-20
// Version: 3.0.0
// Last Version: 2.5.2
// RelationFlips™ - AI Generation Results Preview (Refactored)
// CHANGES: Refactored into modular components for better maintainability (850 lines → 200 lines)

'use client';

import { useState, useEffect } from 'react';
import { RefreshCw, AlertCircle } from 'lucide-react';
import { LoadingScreen } from './results-preview-components/LoadingScreen';
import { ResultsHeader } from './results-preview-components/ResultsHeader';
import { QuestionsTable } from './results-preview-components/QuestionsTable';
import { QuestionEditModal } from './results-preview-components/QuestionEditModal';

interface ResultsPreviewProps {
  parameters: {
    foundation: string;
    vibe: 'chill' | 'bold' | 'wild';
    life_stage: string;
    target_audience: string;
    player_number: string;
    count: number;
    custom_foundation_description?: string;
    custom_life_stage_description?: string;
    custom_target_audience_description?: string;
  };
  systemPrompt: string;
  onComplete: (result: any) => void;
  onReset: () => void;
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

export function ResultsPreview({ parameters, systemPrompt, onComplete, onReset }: ResultsPreviewProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isAccepting, setIsAccepting] = useState(false);
  const [questions, setQuestions] = useState<GeneratedQuestion[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [generationId, setGenerationId] = useState<string>('');
  const [metadata, setMetadata] = useState<any>(null);
  const [error, setError] = useState<string>('');
  
  // Edit Modal State
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editFormData, setEditFormData] = useState<GeneratedQuestion | null>(null);

  useEffect(() => {
    generateQuestions();
  }, []);

  const generateQuestions = async () => {
    setIsGenerating(true);
    setError('');

    try {
      // NOTE: parameters object already contains custom descriptions if set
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
        throw new Error(errorData.error || 'Generation failed');
      }

      const data = await response.json();
      setQuestions(data.questions);
      setGenerationId(data.generation_id);
      setMetadata(data.metadata);
      
      // Select all by default
      setSelectedIds(new Set(data.questions.map((_: any, i: number) => i)));
      
      onComplete(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsGenerating(false);
    }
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

  const toggleSelectAll = () => {
    if (selectedIds.size === questions.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(questions.map((_, i) => i)));
    }
  };

  const acceptSelected = async () => {
    if (selectedIds.size === 0) {
      alert('Please select at least one question to accept');
      return;
    }

    setIsAccepting(true);

    try {
      const selectedQuestions = questions.filter((_, i) => selectedIds.has(i));

      const response = await fetch('/api/admin/questions/accept-batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questions: selectedQuestions,
          generation_log_id: generationId
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to accept questions');
      }

      alert(`Successfully accepted ${selectedIds.size} questions!`);
      onReset();
    } catch (err: any) {
      alert(`Error: ${err.message}`);
    } finally {
      setIsAccepting(false);
    }
  };

  // Edit Modal Functions
  const openEditModal = (index: number) => {
    setEditingIndex(index);
    setEditFormData({ ...questions[index] });
  };

  const closeEditModal = () => {
    setEditingIndex(null);
    setEditFormData(null);
  };

  const handleEditChange = (field: keyof GeneratedQuestion, value: string) => {
    if (!editFormData) return;
    
    const updatedData = { ...editFormData, [field]: value };
    
    // Update character count if question text changes
    if (field === 'question_text') {
      updatedData.character_count = value.length;
    }
    
    setEditFormData(updatedData);
  };

  const saveEdit = (updatedQuestion: GeneratedQuestion) => {
    if (editingIndex === null) return;
    
    const updatedQuestions = [...questions];
    updatedQuestions[editingIndex] = updatedQuestion;
    setQuestions(updatedQuestions);
    
    closeEditModal();
  };

  // CSV Export Function
  const exportToCSV = () => {
    const headers = [
      'question_text', 'template_if_directed', 'directed', 'player_number',
      'foundation', 'vibe', 'character_count', 'why_it_matters',
      'book_recommendation', 'amazon_link', 'created', 'target_audience', 'life_stage'
    ];

    const escapeCSV = (value: string): string => {
      if (value.includes(',') || value.includes('"') || value.includes('\n')) {
        return `"${value.replace(/"/g, '""')}"`;
      }
      return value;
    };

    const csvRows = questions.map(q => {
      return [
        escapeCSV(q.question_text || ''),
        escapeCSV(q.template_if_directed || ''),
        q.directed || '', q.player_number || '', q.foundation || '',
        q.vibe || '', q.character_count.toString(),
        escapeCSV(q.why_it_matters || ''),
        escapeCSV(q.book_recommendation || ''),
        q.amazon_link || '', q.created || '',
        q.target_audience || '', q.life_stage || ''
      ].join(',');
    });

    const csvContent = [headers.join(','), ...csvRows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `relationflips_questions_${Date.now()}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Loading State
  if (isGenerating) {
    return <LoadingScreen questionCount={parameters.count} />;
  }

  // Error State
  if (error) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-red-900">Generation Error</p>
            <p className="text-sm text-red-700 mt-1">{error}</p>
          </div>
        </div>
        <div className="flex justify-end mt-6">
          <button
            onClick={generateQuestions}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Results Display
  return (
    <div className="space-y-6">
      <ResultsHeader
        selectedCount={selectedIds.size}
        totalCount={questions.length}
        metadata={metadata}
        isAccepting={isAccepting}
        onExport={exportToCSV}
        onRegenerate={generateQuestions}
        onAccept={acceptSelected}
      />

      <QuestionsTable
        questions={questions}
        selectedIds={selectedIds}
        onToggle={toggleQuestion}
        onToggleAll={toggleSelectAll}
        onEdit={openEditModal}
      />

      <QuestionEditModal
        isOpen={editingIndex !== null}
        question={editFormData}
        onClose={closeEditModal}
        onSave={saveEdit}
        onChange={handleEditChange}
      />

      {/* Raw JSON Debug */}
      <details className="bg-gray-50 rounded-lg p-4">
        <summary className="text-sm font-medium text-gray-700 cursor-pointer">
          View Raw JSON
        </summary>
        <pre className="mt-2 text-xs overflow-auto">
          {JSON.stringify(questions, null, 2)}
        </pre>
      </details>
    </div>
  );
}
