// File: app/rfadmin/question-mgmt/components/browse/bulk-actions-bar.tsx
// Created: 2024-12-23
// Version: 1.1.0
// Last Version: 1.0.0
// RelationFlips™ - Bulk Actions Bar Component
// CHANGES v1.1.0: Added "Edit Selected" button for batch editing

'use client';

import { Trash2, Edit2 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface BulkActionsBarProps {
  selectedCount: number;
  onDelete: () => void;
  onBatchEdit: () => void;
}

export function BulkActionsBar({ selectedCount, onDelete, onBatchEdit }: BulkActionsBarProps) {
  if (selectedCount === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="bg-coral-50 border border-coral-200 rounded-lg p-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 bg-coral-100 rounded-full">
              <span className="text-sm font-semibold text-coral-700">
                {selectedCount}
              </span>
            </div>
            <p className="text-sm font-medium text-gray-900">
              {selectedCount} question{selectedCount !== 1 ? 's' : ''} selected
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onBatchEdit}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-coral-500 rounded-lg hover:bg-coral-600 transition-colors"
            >
              <Edit2 className="w-4 h-4" />
              Edit Selected
            </button>
            <button
              onClick={onDelete}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Delete Selected
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
