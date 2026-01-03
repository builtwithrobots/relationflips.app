// File: app/rfadmin/question-mgmt/components/browse/question-table.tsx
// Created: 2024-12-23
// Version: 1.1.0
// Last Version: 1.0.1
// RelationFlips™ - Question Table Component
// CHANGES v1.1.0: Changed life_stage (string) to relationship_stage (array) to match database migration

'use client';

import { Edit2, Trash2 } from 'lucide-react';

interface Question {
  id: string;
  question_text: string;
  foundation: string;
  vibe: string;
  directed: string | null;
  character_count: number;
  combo_key: string | null;
  relationship_stage: string[] | null;
  question_type: string;
  created_at: string;
  template_if_directed: string | null;
}

interface QuestionTableProps {
  questions: Question[];
  selectedIds: Set<string>;
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: () => void;
  onEdit: (question: Question) => void;
  onDelete: (questionId: string) => void;
}

export function QuestionTable({
  questions,
  selectedIds,
  onToggleSelect,
  onToggleSelectAll,
  onEdit,
  onDelete
}: QuestionTableProps) {
  const allSelected = questions.length > 0 && questions.every(q => selectedIds.has(q.id));
  const someSelected = questions.some(q => selectedIds.has(q.id)) && !allSelected;

  const formatStages = (stages: string[] | null): string => {
    if (!stages || stages.length === 0) return 'universal';
    if (stages.includes('universal')) return 'universal';
    // Show first stage, or "Multiple" if more than one
    if (stages.length === 1) {
      return stages[0].charAt(0).toUpperCase() + stages[0].slice(1).replace('-', ' ');
    }
    return `${stages[0]} +${stages.length - 1}`;
  };

  if (questions.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
        <p className="text-gray-500">No questions found matching your filters.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {/* Checkbox */}
              <th scope="col" className="w-12 px-6 py-3">
                <input
                  type="checkbox"
                  checked={allSelected}
                  ref={input => {
                    if (input) input.indeterminate = someSelected;
                  }}
                  onChange={onToggleSelectAll}
                  className="h-4 w-4 rounded border-gray-300 text-coral-600 focus:ring-coral-500"
                />
              </th>

              {/* Question */}
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Question
              </th>

              {/* Type */}
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Type
              </th>

              {/* Foundation */}
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Foundation
              </th>

              {/* Vibe */}
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Vibe
              </th>

              {/* Character Count */}
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Chars
              </th>

              {/* Relationship Stages */}
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Stages
              </th>

              {/* Created Date */}
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Created
              </th>

              {/* Actions */}
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-gray-200">
            {questions.map((question) => (
              <tr
                key={question.id}
                className={`hover:bg-gray-50 transition-colors ${
                  selectedIds.has(question.id) ? 'bg-coral-50' : ''
                }`}
              >
                {/* Checkbox */}
                <td className="px-6 py-4">
                  <input
                    type="checkbox"
                    checked={selectedIds.has(question.id)}
                    onChange={() => onToggleSelect(question.id)}
                    className="h-4 w-4 rounded border-gray-300 text-coral-600 focus:ring-coral-500"
                  />
                </td>

                {/* Question */}
                <td className="px-6 py-4 text-sm text-gray-900 max-w-md truncate">
                  {question.question_text}
                </td>

                {/* Type */}
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    question.directed === 'true' 
                      ? 'bg-purple-100 text-purple-700' 
                      : 'bg-blue-100 text-blue-700'
                  }`}>
                    {question.directed === 'true' ? '🎯 Directed' : '👥 Universal'}
                  </span>
                </td>

                {/* Foundation */}
                <td className="px-6 py-4 text-sm text-gray-600 capitalize">
                  {question.foundation.replace('_', ' ')}
                </td>

                {/* Vibe */}
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${
                    question.vibe === 'chill' ? 'bg-green-100 text-green-700' :
                    question.vibe === 'bold' ? 'bg-orange-100 text-orange-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {question.vibe}
                  </span>
                </td>

                {/* Character Count */}
                <td className="px-6 py-4">
                  <span className={`text-sm font-medium ${
                    question.character_count <= 100 ? 'text-green-600' :
                    question.character_count <= 150 ? 'text-amber-600' :
                    'text-red-600'
                  }`}>
                    {question.character_count}
                  </span>
                </td>

                {/* Relationship Stages */}
                <td className="px-6 py-4 text-sm text-gray-600">
                  {formatStages(question.relationship_stage)}
                </td>

                {/* Created Date */}
                <td className="px-6 py-4 text-sm text-gray-500">
                  {new Date(question.created_at).toLocaleDateString()}
                </td>

                {/* Actions */}
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => onEdit(question)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Edit question"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete(question.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete question"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
