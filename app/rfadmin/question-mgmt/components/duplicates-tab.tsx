// File: app/rfadmin/question-mgmt/components/duplicates-tab.tsx
// Created: 2024-12-23
// Version: 1.0.1
// Last Version: 1.0.0
// RelationFlips™ - Duplicates Detection Tab
// CHANGES: Added onDuplicateCountChange prop interface, made functional

'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { Loader2, AlertTriangle, Trash2, CheckCircle } from 'lucide-react';

interface DuplicateSet {
  strategy: 'combo_key' | 'exact_text' | 'fuzzy';
  key: string;
  questions: Array<{
    id: string;
    question_text: string;
    foundation: string;
    vibe: string;
    combo_key: string | null;
    created_at: string;
  }>;
}

interface DuplicatesTabProps {
  onDuplicateCountChange?: (count: number) => void;
}

export function DuplicatesTab({ onDuplicateCountChange }: DuplicatesTabProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [duplicates, setDuplicates] = useState<DuplicateSet[]>([]);
  const [selectedStrategy, setSelectedStrategy] = useState<'all' | 'combo_key' | 'exact_text' | 'fuzzy'>('all');

  useEffect(() => {
    scanForDuplicates();
  }, []);

  useEffect(() => {
    if (onDuplicateCountChange) {
      onDuplicateCountChange(duplicates.length);
    }
  }, [duplicates, onDuplicateCountChange]);

  const scanForDuplicates = async () => {
    setIsScanning(true);
    try {
      const response = await fetch('/api/admin/questions/duplicates');
      const data = await response.json();
      setDuplicates(data.duplicates || []);
    } catch (error) {
      console.error('Failed to scan for duplicates:', error);
    } finally {
      setIsScanning(false);
    }
  };

  const handleDeleteQuestion = async (questionId: string) => {
    if (!confirm('Are you sure you want to delete this question?')) return;

    try {
      const response = await fetch('/api/admin/questions/delete', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questionId })
      });

      if (response.ok) {
        scanForDuplicates();
      }
    } catch (error) {
      console.error('Failed to delete question:', error);
    }
  };

  const filteredDuplicates = selectedStrategy === 'all' 
    ? duplicates 
    : duplicates.filter(d => d.strategy === selectedStrategy);

  if (isScanning) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <Loader2 className="w-12 h-12 text-coral-500 animate-spin mb-4" />
        <p className="text-gray-600">Scanning for duplicates...</p>
      </div>
    );
  }

  if (duplicates.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          No Duplicates Found
        </h3>
        <p className="text-gray-600 mb-4">
          Your question database is clean - no duplicate questions detected.
        </p>
        <Button onClick={scanForDuplicates} variant="outline">
          Scan Again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Duplicate Questions ({duplicates.length})
          </h3>
          <p className="text-sm text-gray-600">
            Review and resolve duplicate questions
          </p>
        </div>
        <Button onClick={scanForDuplicates} variant="outline">
          Rescan
        </Button>
      </div>

      {/* Strategy Filter */}
      <div className="flex gap-2">
        {(['all', 'combo_key', 'exact_text'] as const).map((strategy) => (
          <button
            key={strategy}
            onClick={() => setSelectedStrategy(strategy)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedStrategy === strategy
                ? 'bg-coral-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {strategy === 'all' ? 'All' : strategy.replace('_', ' ')}
            {strategy !== 'all' && (
              <span className="ml-1 text-xs opacity-75">
                ({duplicates.filter(d => d.strategy === strategy).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Duplicates List */}
      <div className="space-y-4">
        {filteredDuplicates.map((dupSet, idx) => (
          <div key={idx} className="bg-white rounded-lg border border-red-200 p-4">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              <h4 className="font-semibold text-gray-900">
                {dupSet.strategy === 'combo_key' ? 'Combo Key Match' : 'Exact Text Match'}
              </h4>
              <span className="text-xs text-gray-500">
                ({dupSet.questions.length} duplicates)
              </span>
            </div>

            <div className="space-y-3">
              {dupSet.questions.map((q) => (
                <div key={q.id} className="bg-gray-50 rounded-lg p-3 flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900 mb-1">{q.question_text}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <span className="px-2 py-0.5 bg-white rounded">
                        {q.foundation}
                      </span>
                      <span className="px-2 py-0.5 bg-white rounded">
                        {q.vibe}
                      </span>
                      <span className="text-gray-500">
                        {new Date(q.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDeleteQuestion(q.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
