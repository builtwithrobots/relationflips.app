// File: app/rfadmin/question-mgmt/components/browse/batch-edit-modal.tsx
// Created: 2026-02-15
// Version: 1.0.0
// RelationFlips™ - Batch Edit Modal
// PURPOSE: Apply bulk field changes to multiple selected questions

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save, CheckSquare } from 'lucide-react';
import { RelationshipStageSelector } from '@/lib/components/relationship-stage-selector';

interface BatchEditModalProps {
  selectedCount: number;
  onClose: () => void;
  onApply: (updates: Record<string, any>) => Promise<void>;
}

const FOUNDATIONS = [
  'trust', 'safety', 'boundaries', 'communication', 'respect',
  'intimacy', 'playfulness', 'vision', 'honesty', 'humor',
  'emotional_intelligence', 'integrity'
];

const VIBE_OPTIONS = ['chill', 'bold', 'wild'];

type EditableField = 'condition' | 'foundation' | 'vibe' | 'stages';

export function BatchEditModal({ selectedCount, onClose, onApply }: BatchEditModalProps) {
  // Which fields are enabled for editing
  const [enabledFields, setEnabledFields] = useState<Set<EditableField>>(new Set());

  // Field values
  const [condition, setCondition] = useState<'live' | 'beta' | 'inactive'>('live');
  const [foundation, setFoundation] = useState('trust');
  const [vibe, setVibe] = useState('chill');
  const [relationshipStages, setRelationshipStages] = useState<string[]>(['universal']);

  const [isSaving, setIsSaving] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const toggleField = (field: EditableField) => {
    const next = new Set(enabledFields);
    if (next.has(field)) {
      next.delete(field);
    } else {
      next.add(field);
    }
    setEnabledFields(next);
  };

  const buildUpdates = (): Record<string, any> => {
    const updates: Record<string, any> = {};

    if (enabledFields.has('condition')) {
      if (condition === 'live') {
        updates.content_status = 'published';
        updates.is_sandbox_curated = false;
      } else if (condition === 'beta') {
        updates.content_status = 'published';
        updates.is_sandbox_curated = true;
      } else if (condition === 'inactive') {
        updates.content_status = 'draft';
        updates.is_sandbox_curated = false;
      }
    }

    if (enabledFields.has('foundation')) {
      updates.foundation = foundation;
    }

    if (enabledFields.has('vibe')) {
      updates.vibe = vibe;
    }

    if (enabledFields.has('stages')) {
      updates.relationship_stage = relationshipStages;
    }

    return updates;
  };

  const getSummaryLines = (): string[] => {
    const lines: string[] = [];
    if (enabledFields.has('condition')) {
      const label = condition === 'live' ? 'Live' : condition === 'beta' ? 'Beta' : 'Inactive';
      lines.push(`Set Condition to "${label}"`);
    }
    if (enabledFields.has('foundation')) {
      lines.push(`Set Foundation to "${foundation.replace('_', ' ')}"`);
    }
    if (enabledFields.has('vibe')) {
      lines.push(`Set Vibe to "${vibe}"`);
    }
    if (enabledFields.has('stages')) {
      lines.push(`Set Relationship Stages (${relationshipStages.length} selected)`);
    }
    return lines;
  };

  const handleApply = async () => {
    const updates = buildUpdates();
    if (Object.keys(updates).length === 0) return;

    setIsSaving(true);
    try {
      await onApply(updates);
      onClose();
    } catch (error) {
      console.error('Batch edit failed:', error);
      alert('Failed to apply batch changes. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const hasEnabledFields = enabledFields.size > 0;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-coral-50 to-blue-50">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Batch Edit</h2>
                <p className="text-sm text-gray-600 mt-1">
                  Apply changes to <span className="font-semibold text-coral-600">{selectedCount}</span> selected question{selectedCount !== 1 ? 's' : ''}
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <p className="text-sm text-gray-500">
              Toggle each field you want to change. Only enabled fields will be updated.
            </p>

            {/* Condition */}
            <FieldSection
              label="Condition"
              description="Set Live, Beta, or Inactive status"
              enabled={enabledFields.has('condition')}
              onToggle={() => toggleField('condition')}
            >
              <div className="flex gap-2">
                <button
                  onClick={() => setCondition('live')}
                  type="button"
                  className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all ${
                    condition === 'live'
                      ? 'bg-green-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Live
                </button>
                <button
                  onClick={() => setCondition('beta')}
                  type="button"
                  className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all ${
                    condition === 'beta'
                      ? 'bg-purple-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Beta
                </button>
                <button
                  onClick={() => setCondition('inactive')}
                  type="button"
                  className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all ${
                    condition === 'inactive'
                      ? 'bg-gray-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Inactive
                </button>
              </div>
            </FieldSection>

            {/* Foundation */}
            <FieldSection
              label="Foundation"
              description="Change the relationship foundation category"
              enabled={enabledFields.has('foundation')}
              onToggle={() => toggleField('foundation')}
            >
              <select
                value={foundation}
                onChange={(e) => setFoundation(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral-500 capitalize"
              >
                {FOUNDATIONS.map(f => (
                  <option key={f} value={f}>
                    {f.replace('_', ' ')}
                  </option>
                ))}
              </select>
            </FieldSection>

            {/* Vibe */}
            <FieldSection
              label="Vibe"
              description="Change the conversation vibe"
              enabled={enabledFields.has('vibe')}
              onToggle={() => toggleField('vibe')}
            >
              <div className="flex gap-2">
                {VIBE_OPTIONS.map(v => (
                  <button
                    key={v}
                    onClick={() => setVibe(v)}
                    type="button"
                    className={`flex-1 px-4 py-3 rounded-lg font-medium capitalize transition-all ${
                      vibe === v
                        ? v === 'chill' ? 'bg-green-500 text-white shadow-md'
                        : v === 'bold' ? 'bg-orange-500 text-white shadow-md'
                        : 'bg-red-500 text-white shadow-md'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </FieldSection>

            {/* Relationship Stages */}
            <FieldSection
              label="Relationship Stages"
              description="Set which life stages these questions apply to"
              enabled={enabledFields.has('stages')}
              onToggle={() => toggleField('stages')}
            >
              <RelationshipStageSelector
                selectedStages={relationshipStages}
                onChange={setRelationshipStages}
                label=""
                helpText="Select all applicable relationship stages"
              />
            </FieldSection>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
            {showConfirm ? (
              <div className="space-y-3">
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <p className="text-sm font-medium text-amber-800 mb-2">
                    Confirm batch edit for {selectedCount} question{selectedCount !== 1 ? 's' : ''}:
                  </p>
                  <ul className="text-sm text-amber-700 space-y-1">
                    {getSummaryLines().map((line, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckSquare className="w-4 h-4 flex-shrink-0" />
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center justify-end gap-3">
                  <button
                    onClick={() => setShowConfirm(false)}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleApply}
                    disabled={isSaving}
                    className="flex items-center gap-2 px-6 py-2 bg-coral-500 hover:bg-coral-600 text-white rounded-lg text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    {isSaving ? 'Applying...' : `Apply to ${selectedCount} Questions`}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">
                  {hasEnabledFields
                    ? `${enabledFields.size} field${enabledFields.size !== 1 ? 's' : ''} selected for batch update`
                    : 'Toggle at least one field to edit'
                  }
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={onClose}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setShowConfirm(true)}
                    disabled={!hasEnabledFields}
                    className="flex items-center gap-2 px-6 py-2 bg-coral-500 hover:bg-coral-600 text-white rounded-lg text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Review Changes
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

/** Collapsible field section with enable/disable toggle */
function FieldSection({
  label,
  description,
  enabled,
  onToggle,
  children,
}: {
  label: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className={`border rounded-lg transition-colors ${enabled ? 'border-coral-300 bg-coral-50/30' : 'border-gray-200 bg-white'}`}>
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between px-4 py-3 text-left"
      >
        <div>
          <p className={`text-sm font-semibold ${enabled ? 'text-coral-700' : 'text-gray-700'}`}>
            {label}
          </p>
          <p className="text-xs text-gray-500">{description}</p>
        </div>
        <div className={`w-10 h-6 rounded-full flex items-center px-1 transition-colors ${enabled ? 'bg-coral-500' : 'bg-gray-300'}`}>
          <div className={`w-4 h-4 bg-white rounded-full shadow transition-transform ${enabled ? 'translate-x-4' : 'translate-x-0'}`} />
        </div>
      </button>

      {enabled && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="px-4 pb-4"
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}
