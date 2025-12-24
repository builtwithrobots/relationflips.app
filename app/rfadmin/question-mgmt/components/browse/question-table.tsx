// File: app/rfadmin/question-mgmt/components/browse/question-table.tsx
// Created: 2024-12-23
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Question Table Component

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
  life_stage: string | null;
  question_type: string;
  created_at: string;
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

              {/* Characters */}
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Chars
              </th>

              {/* Life Stage */}
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Stage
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

                {/* Question Text */}
                <td className="px-6 py-4">
                  <div className="max-w-md">
                    <p className="text-sm text-gray-900 line-clamp-2">
                      {question.question_text}
                    </p>
                    {question.combo_key && (
                      <p className="text-xs text-gray-500 mt-1 font-mono">
                        {question.combo_key}
                      </p>
                    )}
                  </div>
                </td>

                {/* Type */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    question.directed === 'true'
                      ? 'bg-purple-100 text-purple-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {question.question_type}
                  </span>
                </td>

                {/* Foundation */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-gray-900 capitalize">
                    {question.foundation.replace('_', ' ')}
                  </span>
                </td>

                {/* Vibe */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    question.vibe === 'chill'
                      ? 'bg-green-100 text-green-800'
                      : question.vibe === 'bold'
                      ? 'bg-orange-100 text-orange-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {question.vibe}
                  </span>
                </td>

                {/* Character Count */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`text-sm font-medium ${
                    question.character_count > 150
                      ? 'text-red-600'
                      : question.character_count > 100
                      ? 'text-amber-600'
                      : 'text-green-600'
                  }`}>
                    {question.character_count}
                  </span>
                </td>

                {/* Life Stage */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-gray-500 capitalize">
                    {question.life_stage?.replace('_', ' ') || '-'}
                  </span>
                </td>

                {/* Actions */}
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onEdit(question)}
                      className="text-coral-600 hover:text-coral-900 transition-colors"
                      title="Edit question"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete(question.id)}
                      className="text-red-600 hover:text-red-900 transition-colors"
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
