// File: app/rfadmin/question-mgmt/components/build/results-preview-components/QuestionEditModal.tsx
// Created: 2024-12-29
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Question Edit Modal
// PURPOSE: Extracted from results-preview.tsx for better maintainability

'use client';

import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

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

interface QuestionEditModalProps {
  isOpen: boolean;
  question: GeneratedQuestion | null;
  onClose: () => void;
  onSave: (question: GeneratedQuestion) => void;
  onChange: (field: keyof GeneratedQuestion, value: string) => void;
}

const FOUNDATIONS = [
  { value: 'trust', label: 'Trust', color: '#10b981' },
  { value: 'communication', label: 'Communication', color: '#ff6f61' },
  { value: 'intimacy', label: 'Intimacy', color: '#ec4899' },
  { value: 'safety', label: 'Safety', color: '#8b5cf6' },
  { value: 'boundaries', label: 'Boundaries', color: '#f59e0b' },
  { value: 'respect', label: 'Respect', color: '#3b82f6' },
  { value: 'playfulness', label: 'Playfulness', color: '#f97316' },
  { value: 'vision', label: 'Vision', color: '#06b6d4' },
  { value: 'honesty', label: 'Honesty', color: '#84cc16' },
  { value: 'humor', label: 'Humor', color: '#eab308' },
  { value: 'emotional_intelligence', label: 'Emotional Intelligence', color: '#a855f7' },
  { value: 'integrity', label: 'Integrity', color: '#14b8a6' }
];

const VIBE_OPTIONS = [
  { value: 'chill', label: 'Chill' },
  { value: 'bold', label: 'Bold' },
  { value: 'wild', label: 'Wild' }
];

export function QuestionEditModal({
  isOpen,
  question,
  onClose,
  onSave,
  onChange
}: QuestionEditModalProps) {
  if (!isOpen || !question) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Edit Question</h3>
              <p className="text-sm text-gray-600 mt-1">Make changes to refine the question</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 space-y-6">
            {/* Question Text */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Question Text
                <span className="ml-2 text-xs font-normal text-gray-500">
                  ({question.question_text.length} characters)
                </span>
              </label>
              <textarea
                value={question.question_text}
                onChange={(e) => onChange('question_text', e.target.value)}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent text-sm"
                placeholder="Enter question text..."
              />
              {question.question_text.length > 150 && (
                <p className="text-xs text-red-600 mt-1">
                  ⚠️ Over 150 character limit (mobile optimized)
                </p>
              )}
            </div>

            {/* Foundation & Vibe Row */}
            <div className="grid grid-cols-2 gap-4">
              {/* Foundation Dropdown */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Foundation
                </label>
                <select
                  value={question.foundation}
                  onChange={(e) => onChange('foundation', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent text-sm capitalize"
                >
                  {FOUNDATIONS.map(f => (
                    <option key={f.value} value={f.value}>
                      {f.label}
                    </option>
                  ))}
                </select>
                <div className="mt-2 flex items-center gap-2">
                  <div 
                    className="w-4 h-4 rounded"
                    style={{ 
                      backgroundColor: FOUNDATIONS.find(f => f.value === question.foundation)?.color 
                    }}
                  />
                  <span className="text-xs text-gray-600 capitalize">
                    {FOUNDATIONS.find(f => f.value === question.foundation)?.label}
                  </span>
                </div>
              </div>

              {/* Vibe Dropdown */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Vibe Level
                </label>
                <select
                  value={question.vibe}
                  onChange={(e) => onChange('vibe', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent text-sm capitalize"
                >
                  {VIBE_OPTIONS.map(v => (
                    <option key={v.value} value={v.value}>
                      {v.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Why It Matters */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Why It Matters
              </label>
              <textarea
                value={question.why_it_matters}
                onChange={(e) => onChange('why_it_matters', e.target.value)}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent text-sm"
                placeholder="Explain the psychological significance..."
              />
            </div>

            {/* Book Recommendation */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Book Recommendation
              </label>
              <textarea
                value={question.book_recommendation}
                onChange={(e) => onChange('book_recommendation', e.target.value)}
                rows={2}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 focus:border-transparent text-sm"
                placeholder="Recommended book title and author..."
              />
            </div>
          </div>

          {/* Modal Footer */}
          <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4 flex items-center justify-end gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => onSave(question)}
              className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-colors"
              style={{ backgroundColor: '#ff6f61' }}
            >
              Save Changes
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
