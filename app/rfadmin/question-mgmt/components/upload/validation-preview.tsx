// File: app/rfadmin/question-mgmt/components/upload/validation-preview.tsx
// Created: 2026-01-21
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Validation Preview Table

'use client';

import { ParsedQuestion, ValidationError } from './types';
import { Button } from '@/components/ui/Button';
import { AlertTriangle, CheckCircle, Upload } from 'lucide-react';

interface ValidationPreviewProps {
  questions: ParsedQuestion[];
  errors: ValidationError[];
  onUpload: () => void;
  onCancel: () => void;
}

export function ValidationPreview({ questions, errors, onUpload, onCancel }: ValidationPreviewProps) {
  const errorCount = errors.filter(e => e.severity === 'error').length;
  const hasErrors = errorCount > 0;

  return (
    <div className="space-y-6">
      {/* Stats Header */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Upload Preview</h3>
            <p className="text-sm text-gray-600 mt-1">
              Review your questions before uploading
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{questions.length}</p>
              <p className="text-xs text-gray-600">Questions</p>
            </div>
            <div className="text-center">
              <p className={`text-2xl font-bold ${hasErrors ? 'text-red-600' : 'text-green-600'}`}>
                {errorCount}
              </p>
              <p className="text-xs text-gray-600">Errors</p>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Table - TODO: Implement full table */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <p className="text-sm text-gray-600">Preview table will be implemented here...</p>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>

        <Button
          onClick={onUpload}
          disabled={hasErrors}
          className="bg-coral-500 hover:bg-coral-600 text-white"
        >
          <Upload className="w-4 h-4 mr-2" />
          Upload {questions.length} Questions
        </Button>
      </div>
    </div>
  );
}
