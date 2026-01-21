// File: app/rfadmin/question-mgmt/components/upload/stage-approval-modal.tsx
// Created: 2026-01-21
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Invalid Stage Approval Modal

'use client';

import { StageMapping } from './types';
import { Button } from '@/components/ui/Button';
import { AlertTriangle } from 'lucide-react';

interface StageApprovalModalProps {
  invalidStages: string[];
  onApprove: (mapping: StageMapping[]) => void;
  onCancel: () => void;
}

export function StageApprovalModal({ invalidStages, onApprove, onCancel }: StageApprovalModalProps) {
  return (
    <div className="bg-white rounded-xl border border-red-200 p-6">
      <div className="flex items-start gap-4 mb-6">
        <div className="flex-shrink-0">
          <AlertTriangle className="w-6 h-6 text-red-600" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Unknown Relationship Stages Detected
          </h3>
          <p className="text-sm text-gray-600">
            The following stages were not found in the database:
          </p>
          <ul className="mt-2 space-y-1">
            {invalidStages.map((stage, idx) => (
              <li key={idx} className="text-sm font-mono text-red-700">
                • "{stage}"
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* TODO: Implement mapping UI */}
      <p className="text-sm text-gray-600 mb-4">Stage mapping UI will be implemented here...</p>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={onCancel}>
          Cancel Upload
        </Button>
        <Button onClick={() => onApprove([])} className="bg-coral-500 hover:bg-coral-600">
          Continue Anyway
        </Button>
      </div>
    </div>
  );
}
