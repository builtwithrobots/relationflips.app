// File: app/rfadmin/question-mgmt/components/build/results-preview-components/QuestionsTable.tsx
// Created: 2024-12-29
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Resizable Questions Table
// PURPOSE: Extracted from results-preview.tsx for better maintainability

'use client';

import { useState, useEffect } from 'react';
import { Pencil } from 'lucide-react';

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

interface QuestionsTableProps {
  questions: GeneratedQuestion[];
  selectedIds: Set<number>;
  onToggle: (index: number) => void;
  onToggleAll: () => void;
  onEdit: (index: number) => void;
}

interface ColumnWidths {
  [key: string]: number;
}

export function QuestionsTable({
  questions,
  selectedIds,
  onToggle,
  onToggleAll,
  onEdit
}: QuestionsTableProps) {
  const [columnWidths, setColumnWidths] = useState<ColumnWidths>({
    checkbox: 50,
    edit: 60,
    question_text: 200,
    template: 200,
    why_it_matters: 250,
    book_recommendation: 180,
    amazon_link: 120,
    directed: 80,
    player_number: 90,
    foundation: 110,
    vibe: 70,
    character_count: 60,
    target_audience: 90,
    life_stage: 100
  });

  const [resizingColumn, setResizingColumn] = useState<string | null>(null);
  const [startX, setStartX] = useState(0);
  const [startWidth, setStartWidth] = useState(0);

  const handleMouseDown = (e: React.MouseEvent, columnKey: string) => {
    e.preventDefault();
    setResizingColumn(columnKey);
    setStartX(e.clientX);
    setStartWidth(columnWidths[columnKey]);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!resizingColumn) return;
      
      const diff = e.clientX - startX;
      const newWidth = Math.max(50, startWidth + diff);
      
      setColumnWidths(prev => ({
        ...prev,
        [resizingColumn]: newWidth
      }));
    };

    const handleMouseUp = () => {
      setResizingColumn(null);
    };

    if (resizingColumn) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [resizingColumn, startX, startWidth]);

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto overflow-y-auto" style={{ maxHeight: '600px' }}>
        <table className="border-collapse" style={{ width: 'max-content' }}>
          <thead className="bg-gray-50 sticky top-0 z-10">
            <tr>
              {/* Checkbox Column */}
              <th 
                className="px-3 py-3 text-left sticky left-0 bg-gray-50 z-20 border-r border-gray-200"
                style={{ width: `${columnWidths.checkbox}px` }}
              >
                <input 
                  type="checkbox" 
                  checked={selectedIds.size === questions.length} 
                  onChange={onToggleAll} 
                  className="rounded" 
                />
              </th>

              {/* Edit Column */}
              <th 
                className="px-3 py-3 text-left sticky bg-gray-50 z-20 border-r border-gray-200 font-semibold text-gray-600 uppercase tracking-wide text-xs"
                style={{ width: `${columnWidths.edit}px`, left: `${columnWidths.checkbox}px` }}
              >
                Edit
              </th>

              {/* Resizable Columns */}
              {[
                { key: 'question_text', label: 'Question Text' },
                { key: 'template', label: 'Template' },
                { key: 'why_it_matters', label: 'Why It Matters' },
                { key: 'book_recommendation', label: 'Book Rec' },
                { key: 'amazon_link', label: 'Amazon' },
                { key: 'directed', label: 'Directed' },
                { key: 'player_number', label: 'Player' },
                { key: 'foundation', label: 'Foundation' },
                { key: 'vibe', label: 'Vibe' },
                { key: 'character_count', label: 'Chars' },
                { key: 'target_audience', label: 'Target' },
                { key: 'life_stage', label: 'Life Stage' }
              ].map(col => (
                <th 
                  key={col.key}
                  className="px-3 py-3 text-left font-semibold text-gray-600 uppercase tracking-wide text-xs border-r border-gray-200 relative"
                  style={{ width: `${columnWidths[col.key]}px` }}
                >
                  {col.label}
                  <div
                    className="absolute top-0 right-0 w-1 h-full cursor-col-resize hover:bg-coral-400 bg-gray-300"
                    onMouseDown={(e) => handleMouseDown(e, col.key)}
                    style={{ 
                      opacity: resizingColumn === col.key ? 1 : 0.3,
                      transition: 'opacity 0.2s'
                    }}
                  />
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white">
            {questions.map((q, index) => (
              <tr 
                key={index} 
                className={`border-b border-gray-200 ${
                  selectedIds.has(index) ? 'bg-coral-50' : 'hover:bg-gray-50'
                } transition-colors`}
              >
                {/* Checkbox */}
                <td 
                  className="px-3 py-2 sticky left-0 z-10 border-r border-gray-200" 
                  style={{ 
                    width: `${columnWidths.checkbox}px`,
                    backgroundColor: selectedIds.has(index) ? '#fff5f3' : 'white' 
                  }}
                >
                  <input 
                    type="checkbox" 
                    checked={selectedIds.has(index)} 
                    onChange={() => onToggle(index)} 
                    className="rounded" 
                  />
                </td>

                {/* Edit Button */}
                <td 
                  className="px-3 py-2 sticky z-10 border-r border-gray-200" 
                  style={{ 
                    width: `${columnWidths.edit}px`,
                    left: `${columnWidths.checkbox}px`,
                    backgroundColor: selectedIds.has(index) ? '#fff5f3' : 'white' 
                  }}
                >
                  <button
                    onClick={() => onEdit(index)}
                    className="p-1.5 rounded hover:bg-coral-100 text-gray-500 hover:text-coral-600 transition-colors"
                    title="Edit question"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                </td>
                
                {/* Question Text */}
                <td 
                  className="px-3 py-2 text-sm text-gray-800 border-r border-gray-200 truncate"
                  style={{ 
                    width: `${columnWidths.question_text}px`, 
                    maxWidth: `${columnWidths.question_text}px` 
                  }}
                  title={q.question_text || ''}
                >
                  {q.question_text || <span className="text-gray-400 italic">(empty)</span>}
                </td>
                
                {/* Template */}
                <td 
                  className="px-3 py-2 text-sm text-gray-800 border-r border-gray-200 truncate"
                  style={{ 
                    width: `${columnWidths.template}px`, 
                    maxWidth: `${columnWidths.template}px` 
                  }}
                  title={q.template_if_directed || ''}
                >
                  {q.template_if_directed || '—'}
                </td>
                
                {/* Why It Matters */}
                <td 
                  className="px-3 py-2 text-sm text-gray-700 border-r border-gray-200 truncate"
                  style={{ 
                    width: `${columnWidths.why_it_matters}px`, 
                    maxWidth: `${columnWidths.why_it_matters}px` 
                  }}
                  title={q.why_it_matters || ''}
                >
                  {q.why_it_matters || '—'}
                </td>
                
                {/* Book Recommendation */}
                <td 
                  className="px-3 py-2 text-sm text-gray-800 border-r border-gray-200 truncate"
                  style={{ 
                    width: `${columnWidths.book_recommendation}px`, 
                    maxWidth: `${columnWidths.book_recommendation}px` 
                  }}
                  title={q.book_recommendation || ''}
                >
                  {q.book_recommendation || '—'}
                </td>
                
                {/* Amazon Link */}
                <td 
                  className="px-3 py-2 border-r border-gray-200 truncate"
                  style={{ 
                    width: `${columnWidths.amazon_link}px`, 
                    maxWidth: `${columnWidths.amazon_link}px` 
                  }}
                >
                  {q.amazon_link ? (
                    <a 
                      href={q.amazon_link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 underline text-xs"
                    >
                      Link
                    </a>
                  ) : '—'}
                </td>
                
                {/* Directed */}
                <td 
                  className="px-3 py-2 text-sm text-gray-700 border-r border-gray-200 truncate"
                  style={{ width: `${columnWidths.directed}px` }}
                >
                  {q.directed || '—'}
                </td>
                
                {/* Player Number */}
                <td 
                  className="px-3 py-2 text-sm text-gray-700 border-r border-gray-200 truncate"
                  style={{ width: `${columnWidths.player_number}px` }}
                >
                  {q.player_number || '—'}
                </td>
                
                {/* Foundation */}
                <td 
                  className="px-3 py-2 text-sm text-gray-700 border-r border-gray-200 capitalize truncate"
                  style={{ width: `${columnWidths.foundation}px` }}
                >
                  {q.foundation || '—'}
                </td>
                
                {/* Vibe */}
                <td 
                  className="px-3 py-2 text-sm text-gray-700 border-r border-gray-200 capitalize truncate"
                  style={{ width: `${columnWidths.vibe}px` }}
                >
                  {q.vibe || '—'}
                </td>
                
                {/* Character Count */}
                <td 
                  className="px-3 py-2 text-sm border-r border-gray-200"
                  style={{ width: `${columnWidths.character_count}px` }}
                >
                  <span className={q.character_count > 150 ? 'text-red-600 font-bold' : 'text-gray-700'}>
                    {q.character_count || 0}
                  </span>
                </td>
                
                {/* Target Audience */}
                <td 
                  className="px-3 py-2 text-sm text-gray-700 border-r border-gray-200 capitalize truncate"
                  style={{ width: `${columnWidths.target_audience}px` }}
                >
                  {q.target_audience || '—'}
                </td>
                
                {/* Life Stage */}
                <td 
                  className="px-3 py-2 text-sm text-gray-700 capitalize truncate"
                  style={{ width: `${columnWidths.life_stage}px` }}
                >
                  {q.life_stage || '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
