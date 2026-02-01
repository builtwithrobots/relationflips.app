// File: app/rfadmin/question-mgmt/components/browse/question-table.tsx
// Created: 2024-12-23
// Version: 1.5.0
// Last Version: 1.4.0
// RelationFlips™ - Question Table Component
// CHANGES v1.5.0: Added content_status field for Live/Inactive filtering

'use client';

import { useState, useRef } from 'react';
import { Edit2, Trash2, GripVertical } from 'lucide-react';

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
  is_sandbox_curated?: boolean;
  content_status?: string;
  why_it_matters?: string;
}

interface QuestionTableProps {
  questions: Question[];
  selectedIds: Set<string>;
  columnWidths: {
    checkbox: number;
    edit: number;
    question: number;
    why_it_matters: number;
    type: number;
    foundation: number;
    vibe: number;
    chars: number;
    stages: number;
    created: number;
    actions: number;
  };
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: () => void;
  onEdit: (question: Question) => void;
  onDelete: (questionId: string) => void;
  onColumnResize: (column: keyof QuestionTableProps['columnWidths'], delta: number) => void;
}

export function QuestionTable({
  questions,
  selectedIds,
  columnWidths,
  onToggleSelect,
  onToggleSelectAll,
  onEdit,
  onDelete,
  onColumnResize
}: QuestionTableProps) {
  const allSelected = questions.length > 0 && questions.every(q => selectedIds.has(q.id));
  const someSelected = questions.some(q => selectedIds.has(q.id)) && !allSelected;
  
  const [resizing, setResizing] = useState<string | null>(null);
  const startXRef = useRef(0);

  const formatStages = (stages: string[] | null): string => {
    if (!stages || stages.length === 0) return 'universal';
    if (stages.includes('universal')) return 'universal';
    if (stages.length === 1) {
      return stages[0].charAt(0).toUpperCase() + stages[0].slice(1).replace('-', ' ');
    }
    return `${stages[0]} +${stages.length - 1}`;
  };

  const handleMouseDown = (column: string, e: React.MouseEvent) => {
    e.preventDefault();
    setResizing(column);
    startXRef.current = e.clientX;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const delta = moveEvent.clientX - startXRef.current;
      startXRef.current = moveEvent.clientX;
      onColumnResize(column as keyof QuestionTableProps['columnWidths'], delta);
    };

    const handleMouseUp = () => {
      setResizing(null);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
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
      <div className="overflow-x-auto max-h-[calc(100vh-300px)] overflow-y-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50 sticky top-0 z-10">
            <tr>
              {/* Checkbox */}
              <th
                scope="col"
                className="relative px-6 py-3 bg-gray-50"
                style={{ width: `${columnWidths.checkbox}px` }}
              >
                <input
                  type="checkbox"
                  checked={allSelected}
                  ref={input => {
                    if (input) input.indeterminate = someSelected;
                  }}
                  onChange={onToggleSelectAll}
                  className="h-4 w-4 rounded border-gray-300 text-coral-600 focus:ring-coral-500"
                />
                <div
                  className="absolute top-0 right-0 h-full w-1 cursor-col-resize hover:bg-coral-300 group"
                  onMouseDown={(e) => handleMouseDown('checkbox', e)}
                >
                  <GripVertical className="w-3 h-3 text-gray-400 group-hover:text-coral-500 absolute top-1/2 -translate-y-1/2 -translate-x-1/2" />
                </div>
              </th>

              {/* Edit */}
              <th
                scope="col"
                className="relative px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider bg-gray-50"
                style={{ width: `${columnWidths.edit}px` }}
              >
                Edit
                <div
                  className="absolute top-0 right-0 h-full w-1 cursor-col-resize hover:bg-coral-300 group"
                  onMouseDown={(e) => handleMouseDown('edit', e)}
                >
                  <GripVertical className="w-3 h-3 text-gray-400 group-hover:text-coral-500 absolute top-1/2 -translate-y-1/2 -translate-x-1/2" />
                </div>
              </th>

              {/* Question */}
              <th
                scope="col"
                className="relative px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider bg-gray-50"
                style={{ width: `${columnWidths.question}px` }}
              >
                Question
                <div
                  className="absolute top-0 right-0 h-full w-1 cursor-col-resize hover:bg-coral-300 group"
                  onMouseDown={(e) => handleMouseDown('question', e)}
                >
                  <GripVertical className="w-3 h-3 text-gray-400 group-hover:text-coral-500 absolute top-1/2 -translate-y-1/2 -translate-x-1/2" />
                </div>
              </th>

              {/* Why It Matters */}
              <th
                scope="col"
                className="relative px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider bg-gray-50"
                style={{ width: `${columnWidths.why_it_matters}px` }}
              >
                Why It Matters
                <div
                  className="absolute top-0 right-0 h-full w-1 cursor-col-resize hover:bg-coral-300 group"
                  onMouseDown={(e) => handleMouseDown('why_it_matters', e)}
                >
                  <GripVertical className="w-3 h-3 text-gray-400 group-hover:text-coral-500 absolute top-1/2 -translate-y-1/2 -translate-x-1/2" />
                </div>
              </th>

              {/* Type */}
              <th 
                scope="col" 
                className="relative px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider bg-gray-50"
                style={{ width: `${columnWidths.type}px` }}
              >
                Type
                <div
                  className="absolute top-0 right-0 h-full w-1 cursor-col-resize hover:bg-coral-300 group"
                  onMouseDown={(e) => handleMouseDown('type', e)}
                >
                  <GripVertical className="w-3 h-3 text-gray-400 group-hover:text-coral-500 absolute top-1/2 -translate-y-1/2 -translate-x-1/2" />
                </div>
              </th>

              {/* Foundation */}
              <th 
                scope="col" 
                className="relative px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider bg-gray-50"
                style={{ width: `${columnWidths.foundation}px` }}
              >
                Foundation
                <div
                  className="absolute top-0 right-0 h-full w-1 cursor-col-resize hover:bg-coral-300 group"
                  onMouseDown={(e) => handleMouseDown('foundation', e)}
                >
                  <GripVertical className="w-3 h-3 text-gray-400 group-hover:text-coral-500 absolute top-1/2 -translate-y-1/2 -translate-x-1/2" />
                </div>
              </th>

              {/* Vibe */}
              <th 
                scope="col" 
                className="relative px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider bg-gray-50"
                style={{ width: `${columnWidths.vibe}px` }}
              >
                Vibe
                <div
                  className="absolute top-0 right-0 h-full w-1 cursor-col-resize hover:bg-coral-300 group"
                  onMouseDown={(e) => handleMouseDown('vibe', e)}
                >
                  <GripVertical className="w-3 h-3 text-gray-400 group-hover:text-coral-500 absolute top-1/2 -translate-y-1/2 -translate-x-1/2" />
                </div>
              </th>

              {/* Character Count */}
              <th 
                scope="col" 
                className="relative px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider bg-gray-50"
                style={{ width: `${columnWidths.chars}px` }}
              >
                Chars
                <div
                  className="absolute top-0 right-0 h-full w-1 cursor-col-resize hover:bg-coral-300 group"
                  onMouseDown={(e) => handleMouseDown('chars', e)}
                >
                  <GripVertical className="w-3 h-3 text-gray-400 group-hover:text-coral-500 absolute top-1/2 -translate-y-1/2 -translate-x-1/2" />
                </div>
              </th>

              {/* Relationship Stages */}
              <th 
                scope="col" 
                className="relative px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider bg-gray-50"
                style={{ width: `${columnWidths.stages}px` }}
              >
                Stages
                <div
                  className="absolute top-0 right-0 h-full w-1 cursor-col-resize hover:bg-coral-300 group"
                  onMouseDown={(e) => handleMouseDown('stages', e)}
                >
                  <GripVertical className="w-3 h-3 text-gray-400 group-hover:text-coral-500 absolute top-1/2 -translate-y-1/2 -translate-x-1/2" />
                </div>
              </th>

              {/* Created Date */}
              <th 
                scope="col" 
                className="relative px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider bg-gray-50"
                style={{ width: `${columnWidths.created}px` }}
              >
                Created
                <div
                  className="absolute top-0 right-0 h-full w-1 cursor-col-resize hover:bg-coral-300 group"
                  onMouseDown={(e) => handleMouseDown('created', e)}
                >
                  <GripVertical className="w-3 h-3 text-gray-400 group-hover:text-coral-500 absolute top-1/2 -translate-y-1/2 -translate-x-1/2" />
                </div>
              </th>

              {/* Actions */}
              <th 
                scope="col" 
                className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider bg-gray-50"
                style={{ width: `${columnWidths.actions}px` }}
              >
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
                <td className="px-6 py-4" style={{ width: `${columnWidths.checkbox}px` }}>
                  <input
                    type="checkbox"
                    checked={selectedIds.has(question.id)}
                    onChange={() => onToggleSelect(question.id)}
                    className="h-4 w-4 rounded border-gray-300 text-coral-600 focus:ring-coral-500"
                  />
                </td>

                {/* Edit */}
                <td className="px-6 py-4" style={{ width: `${columnWidths.edit}px` }}>
                  <button
                    onClick={() => onEdit(question)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Edit question"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                </td>

                {/* Question */}
                <td
                  className="px-6 py-4 text-sm text-gray-900"
                  style={{
                    width: `${columnWidths.question}px`,
                    maxWidth: `${columnWidths.question}px`
                  }}
                  title={question.question_text}
                >
                  <div className="flex items-center gap-2">
                    <span className="truncate">{question.question_text}</span>
                    {question.is_sandbox_curated && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-purple-100 text-purple-700 whitespace-nowrap flex-shrink-0">
                        BETA
                      </span>
                    )}
                  </div>
                </td>

                {/* Why It Matters */}
                <td
                  className="px-6 py-4 text-sm text-gray-600"
                  style={{
                    width: `${columnWidths.why_it_matters}px`,
                    maxWidth: `${columnWidths.why_it_matters}px`
                  }}
                  title={question.why_it_matters || ''}
                >
                  <span className="truncate block">{question.why_it_matters || '-'}</span>
                </td>

                {/* Type */}
                <td className="px-6 py-4" style={{ width: `${columnWidths.type}px` }}>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    question.directed === 'true' 
                      ? 'bg-purple-100 text-purple-700' 
                      : 'bg-blue-100 text-blue-700'
                  }`}>
                    {question.directed === 'true' ? '🎯 Directed' : '👥 Universal'}
                  </span>
                </td>

                {/* Foundation */}
                <td 
                  className="px-6 py-4 text-sm text-gray-600 capitalize"
                  style={{ width: `${columnWidths.foundation}px` }}
                >
                  {question.foundation.replace('_', ' ')}
                </td>

                {/* Vibe */}
                <td className="px-6 py-4" style={{ width: `${columnWidths.vibe}px` }}>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${
                    question.vibe === 'chill' ? 'bg-green-100 text-green-700' :
                    question.vibe === 'bold' ? 'bg-orange-100 text-orange-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {question.vibe}
                  </span>
                </td>

                {/* Character Count */}
                <td className="px-6 py-4" style={{ width: `${columnWidths.chars}px` }}>
                  <span className={`text-sm font-medium ${
                    question.character_count <= 100 ? 'text-green-600' :
                    question.character_count <= 150 ? 'text-amber-600' :
                    'text-red-600'
                  }`}>
                    {question.character_count}
                  </span>
                </td>

                {/* Relationship Stages */}
                <td 
                  className="px-6 py-4 text-sm text-gray-600"
                  style={{ width: `${columnWidths.stages}px` }}
                >
                  {formatStages(question.relationship_stage)}
                </td>

                {/* Created Date */}
                <td 
                  className="px-6 py-4 text-sm text-gray-500"
                  style={{ width: `${columnWidths.created}px` }}
                >
                  {new Date(question.created_at).toLocaleDateString()}
                </td>

                {/* Actions */}
                <td
                  className="px-6 py-4 text-right"
                  style={{ width: `${columnWidths.actions}px` }}
                >
                  <button
                    onClick={() => onDelete(question.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete question"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
